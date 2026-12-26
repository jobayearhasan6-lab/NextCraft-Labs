const SITE_DATA_KEY = "site_data";
const POLL_VOTES_KEY = "poll_votes";
const LEADS_KEY = "leads";
const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function getCorsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowedRaw = (env.ALLOWED_ORIGINS || "").trim();
  let allowOrigin = "*";

  if (allowedRaw) {
    const allowedList = allowedRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (origin && allowedList.includes(origin)) {
      allowOrigin = origin;
    } else if (allowedList.length > 0) {
      allowOrigin = allowedList[0];
    }
  }

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Vary": "Origin"
  };
}

function jsonResponse(data, status, request, env) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...getCorsHeaders(request, env)
    }
  });
}

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sha256Hex(text) {
  const encoded = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return toHex(digest);
}

function timingSafeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function signAdminToken(secret) {
  const exp = String(Date.now() + TOKEN_TTL_MS);
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuffer = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(exp));
  return `${exp}.${toHex(sigBuffer)}`;
}

async function verifyAdminToken(request, env) {
  if (!env.ADMIN_PASSWORD) {
    return {
      ok: false,
      status: 500,
      error: "ADMIN_PASSWORD সেট করা হয়নি। Cloudflare Dashboard > Settings > Variables and Secrets-এ ADMIN_PASSWORD যোগ করুন।"
    };
  }

  const authHeader = request.headers.get("Authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!token || !token.includes(".")) {
    return { ok: false, status: 401, error: "অননুমোদিত অ্যাক্সেস। অনুগ্রহ করে আবার লগইন করুন।" };
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return { ok: false, status: 401, error: "অবৈধ অ্যাডমিন টোকেন।" };
  }

  const [exp, sig] = parts;
  const expNum = Number(exp);
  if (!Number.isFinite(expNum) || Date.now() > expNum) {
    return { ok: false, status: 401, error: "সেশন শেষ হয়ে গেছে। অনুগ্রহ করে আবার লগইন করুন।" };
  }

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(env.ADMIN_PASSWORD),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const expectedSigBuffer = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(exp));
  const expectedSig = toHex(expectedSigBuffer);

  if (!timingSafeEqual(sig, expectedSig)) {
    return { ok: false, status: 401, error: "অবৈধ অ্যাডমিন টোকেন।" };
  }

  return { ok: true };
}

async function readJsonBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

async function kvGetJson(kv, key, fallback) {
  try {
    const value = await kv.get(key, "json");
    return value !== null && value !== undefined ? value : fallback;
  } catch {
    return fallback;
  }
}

function cleanText(val, maxLen = 400) {
  return String(val ?? "").trim().slice(0, maxLen);
}

async function handleApi(request, env, url) {
  const { pathname } = url;
  const method = request.method;
  const kvConnected = Boolean(env.NEXTCRAFT_KV);

  // 1. Public: Get Site Data & Live Poll Votes
  if (pathname === "/api/data" && method === "GET") {
    let siteData = null;
    let pollVotes = {};

    if (kvConnected) {
      const [rawSite, rawVotes] = await Promise.all([
        kvGetJson(env.NEXTCRAFT_KV, SITE_DATA_KEY, null),
        kvGetJson(env.NEXTCRAFT_KV, POLL_VOTES_KEY, {})
      ]);
      siteData = rawSite && typeof rawSite === "object" ? rawSite : null;
      pollVotes = rawVotes && typeof rawVotes === "object" && !Array.isArray(rawVotes) ? rawVotes : {};
    }

    return jsonResponse(
      { ok: true, kvConnected, hasCustomData: Boolean(siteData), data: siteData, pollVotes },
      200,
      request,
      env
    );
  }

  // 2. Public: Cast Poll Vote
  if (pathname === "/api/vote" && method === "POST") {
    const body = await readJsonBody(request);
    const optionId = cleanText(body?.optionId, 60);
    if (!optionId) {
      return jsonResponse({ ok: false, error: "সঠিক পোল অপশন পাওয়া যায়নি।" }, 400, request, env);
    }

    if (!kvConnected) {
      return jsonResponse({ ok: true, savedToKv: false, pollVotes: {} }, 200, request, env);
    }

    const currentVotes = await kvGetJson(env.NEXTCRAFT_KV, POLL_VOTES_KEY, {});
    const safeVotes = currentVotes && typeof currentVotes === "object" && !Array.isArray(currentVotes) ? currentVotes : {};
    safeVotes[optionId] = (Number(safeVotes[optionId]) || 0) + 1;
    await env.NEXTCRAFT_KV.put(POLL_VOTES_KEY, JSON.stringify(safeVotes));

    return jsonResponse({ ok: true, savedToKv: true, pollVotes: safeVotes }, 200, request, env);
  }

  // 3. Public: Submit Beta Tester or Service/Contact Lead
  if (pathname === "/api/leads" && method === "POST") {
    const body = await readJsonBody(request);
    const type = cleanText(body?.type, 20);
    const name = cleanText(body?.name, 100);
    const contact = cleanText(body?.contact, 120);
    const topic = cleanText(body?.topic, 140);
    const message = cleanText(body?.message, 1000);

    if (!["beta", "service", "contact"].includes(type)) {
      return jsonResponse({ ok: false, error: "অবৈধ ফর্মের ধরন।" }, 400, request, env);
    }
    if (!name || !contact) {
      return jsonResponse({ ok: false, error: "অনুগ্রহ করে আপনার নাম এবং যোগাযোগের তথ্য দিন।" }, 400, request, env);
    }

    const newLead = {
      id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      type,
      name,
      contact,
      topic,
      message,
      createdAt: new Date().toISOString()
    };

    if (kvConnected) {
      const existing = await kvGetJson(env.NEXTCRAFT_KV, LEADS_KEY, []);
      const list = Array.isArray(existing) ? existing : [];
      list.unshift(newLead);
      await env.NEXTCRAFT_KV.put(LEADS_KEY, JSON.stringify(list.slice(0, 200)));
    }

    return jsonResponse({ ok: true, savedToKv: kvConnected, lead: newLead }, 201, request, env);
  }

  // 4. Admin: Login
  if (pathname === "/api/admin/login" && method === "POST") {
    if (!env.ADMIN_PASSWORD) {
      return jsonResponse(
        {
          ok: false,
          error: "ADMIN_PASSWORD সেট করা হয়নি। Cloudflare Dashboard > Settings > Variables and Secrets-এ ADMIN_PASSWORD যোগ করুন।"
        },
        500,
        request,
        env
      );
    }

    const body = await readJsonBody(request);
    const password = String(body?.password || "");
    const [inputHash, secretHash] = await Promise.all([
      sha256Hex(password),
      sha256Hex(env.ADMIN_PASSWORD)
    ]);

    if (!timingSafeEqual(inputHash, secretHash)) {
      return jsonResponse({ ok: false, error: "পাসওয়ার্ড ভুল হয়েছে। আবার চেষ্টা করুন।" }, 401, request, env);
    }

    const token = await signAdminToken(env.ADMIN_PASSWORD);
    return jsonResponse({ ok: true, token, kvConnected }, 200, request, env);
  }

  // 5. Admin: Verify Session Token
  if (pathname === "/api/admin/verify" && method === "GET") {
    const auth = await verifyAdminToken(request, env);
    if (!auth.ok) {
      return jsonResponse({ ok: false, error: auth.error }, auth.status, request, env);
    }
    return jsonResponse({ ok: true, kvConnected }, 200, request, env);
  }

  // 6. Admin: Save Site Data
  if (pathname === "/api/admin/data" && method === "PUT") {
    const auth = await verifyAdminToken(request, env);
    if (!auth.ok) {
      return jsonResponse({ ok: false, error: auth.error }, auth.status, request, env);
    }
    if (!kvConnected) {
      return jsonResponse(
        {
          ok: false,
          error: "NEXTCRAFT_KV যুক্ত করা নেই। Cloudflare Dashboard > Settings > Bindings-এ NEXTCRAFT_KV নামে একটি KV Namespace যুক্ত করুন।"
        },
        500,
        request,
        env
      );
    }

    const body = await readJsonBody(request);
    if (!body?.data || typeof body.data !== "object" || Array.isArray(body.data)) {
      return jsonResponse({ ok: false, error: "সঠিক ডেটা পাওয়া যায়নি।" }, 400, request, env);
    }

    await env.NEXTCRAFT_KV.put(SITE_DATA_KEY, JSON.stringify(body.data));
    if (body.resetPollVotes === true) {
      await env.NEXTCRAFT_KV.delete(POLL_VOTES_KEY);
    }

    return jsonResponse({ ok: true, message: "সব পরিবর্তন সফলভাবে সেভ হয়েছে।" }, 200, request, env);
  }

  // 7. Admin: Get Leads Inbox
  if (pathname === "/api/admin/leads" && method === "GET") {
    const auth = await verifyAdminToken(request, env);
    if (!auth.ok) {
      return jsonResponse({ ok: false, error: auth.error }, auth.status, request, env);
    }

    let leads = [];
    if (kvConnected) {
      const stored = await kvGetJson(env.NEXTCRAFT_KV, LEADS_KEY, []);
      leads = Array.isArray(stored) ? stored : [];
    }

    return jsonResponse({ ok: true, kvConnected, leads }, 200, request, env);
  }

  // 8. Admin: Delete Lead(s)
  if (pathname === "/api/admin/leads" && method === "DELETE") {
    const auth = await verifyAdminToken(request, env);
    if (!auth.ok) {
      return jsonResponse({ ok: false, error: auth.error }, auth.status, request, env);
    }
    if (!kvConnected) {
      return jsonResponse({ ok: false, error: "NEXTCRAFT_KV যুক্ত করা নেই।" }, 500, request, env);
    }

    const body = await readJsonBody(request);
    if (body?.clearAll === true) {
      await env.NEXTCRAFT_KV.put(LEADS_KEY, JSON.stringify([]));
      return jsonResponse({ ok: true, leads: [] }, 200, request, env);
    }

    const id = cleanText(body?.id, 100);
    const existing = await kvGetJson(env.NEXTCRAFT_KV, LEADS_KEY, []);
    const filtered = Array.isArray(existing) ? existing.filter((item) => item.id !== id) : [];
    await env.NEXTCRAFT_KV.put(LEADS_KEY, JSON.stringify(filtered));

    return jsonResponse({ ok: true, leads: filtered }, 200, request, env);
  }

  return jsonResponse({ ok: false, error: "API রুট পাওয়া যায়নি।" }, 404, request, env);
}

export default {
  async fetch(request, env, ctx) {
    try {
      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204, headers: getCorsHeaders(request, env) });
      }

      const url = new URL(request.url);

      if (url.pathname.startsWith("/api/")) {
        return await handleApi(request, env, url);
      }

      if (!env.ASSETS) {
        return new Response(
          "<!doctype html><html lang='bn'><head><meta charset='utf-8'><title>NextCraft Labs Setup</title></head><body style='font-family:sans-serif;padding:24px;'><h1>NextCraft Labs Setup</h1><p>Static assets binding (ASSETS) পাওয়া যায়নি। wrangler.jsonc ফাইলটি যাচাই করুন।</p></body></html>",
          { status: 500, headers: { "Content-Type": "text/html; charset=utf-8" } }
        );
      }

      let assetResponse = await env.ASSETS.fetch(request);

      // SPA fallback for HTML routes
      if (assetResponse.status === 404 && (request.headers.get("Accept") || "").includes("text/html")) {
        const indexUrl = new URL("/index.html", url.origin);
        assetResponse = await env.ASSETS.fetch(new Request(indexUrl, request));
      }

      return assetResponse;
    } catch (err) {
      return jsonResponse(
        { ok: false, error: err?.message || "সার্ভারে অপ্রত্যাশিত ত্রুটি ঘটেছে।" },
        500,
        request,
        env
      );
    }
  }
};
