(() => {
  "use strict";

  const STORAGE_KEYS = {
    LANG: "nextcraft_lang",
    THEME: "nextcraft_theme",
    VOTE: "nextcraft_voted_option",
    LOCAL_VOTES: "nextcraft_local_votes",
    ADMIN_TOKEN: "nextcraft_admin_token"
  };

  const UI_TEXT = {
    bn: {
      navHome: "হোম",
      navProducts: "প্রোডাক্ট হাব",
      navLab: "ল্যাব ও বিটা",
      navServices: "সার্ভিস",
      navContact: "যোগাযোগ",
      bnavHome: "হোম",
      bnavProducts: "প্রোডাক্ট",
      bnavLab: "ল্যাব ও বিটা",
      bnavServices: "সার্ভিস",
      bnavContact: "যোগাযোগ",
      ctaHeader: "প্রজেক্ট শুরু করুন",
      syncing: "সর্বশেষ আপডেট লোড হচ্ছে...",
      exploreTools: "সব প্রোডাক্ট দেখুন",
      startProject: "প্রজেক্ট শুরু করুন",
      featuredTitle: "আমাদের উদ্ভাবনী প্রোডাক্টস",
      featuredSub: "সরাসরি লাইভ ডেমো দেখুন বা নতুন বিটা ফিচার এক্সপ্লোর করুন",
      seeAll: "সব দেখুন",
      latestLogTitle: "সর্বশেষ ল্যাব আপডেট",
      allLogs: "সব লগ",
      pollTitle: "কমিউনিটি পোল",
      liveVote: "লাইভ ভোট",
      hubChip: "প্রোডাক্ট হাব",
      productsHeading: "আমাদের সব অ্যাপ ও AI টুলস",
      productsSub: "ব্যবসা, পড়াশোনা এবং দৈনন্দিন কাজের অটোমেশনের জন্য তৈরি লাইভ সলিউশন",
      searchPlaceholder: "অ্যাপ খুঁজুন...",
      catAll: "সবগুলো",
      catBusiness: "বিজনেস",
      catStudy: "পড়াশোনা",
      catProductivity: "প্রোডাক্টিভিটি",
      openDemo: "লাইভ ডেমো",
      requestBeta: "বিটা অ্যাক্সেস",
      noProducts: "এই ফিল্টারে কোনো প্রোডাক্ট পাওয়া যায়নি।",
      labChip: "কমিউনিটি ও ল্যাব",
      labHeading: "বিল্ড লগ, পোল ও বিটা প্রোগ্রাম",
      labSub: "আমাদের প্রতিদিনের অগ্রগতি দেখুন, পরবর্তী টুলের জন্য ভোট দিন এবং বিটা টেস্টার হিসেবে যুক্ত হোন",
      pollHeading: "পরবর্তী টুল নির্বাচনে ভোট দিন",
      totalVotes: "মোট ভোট",
      votedHint: "আপনার ভোট যুক্ত হয়েছে",
      clickToVote: "ভোট দিতে যেকোনো অপশনে ট্যাপ করুন",
      betaTitle: "Beta Tester হিসেবে যুক্ত হোন",
      earlyAccess: "আর্লি অ্যাক্সেস",
      betaDesc: "নতুন অ্যাপ পাবলিক লঞ্চের আগেই ফ্রি টেস্ট করুন এবং আপনার মতামত দিয়ে প্রোডাক্ট গড়তে সাহায্য করুন।",
      changelogTitle: "ডেইলি বিল্ড লগ (Changelog)",
      srvChip: "এজেন্সি ও সার্ভিস",
      srvHeading: "আপনার ব্যবসা বা আইডিয়ার জন্য কাস্টম অ্যাপ ও ওয়েবসাইট",
      srvSub: "দ্রুত, আধুনিক এবং মোবাইল-ফার্স্ট ওয়েব সলিউশন—Cloudflare এজের গতিতে",
      chooseService: "এই সার্ভিসটি নিন",
      workflowTitle: "আমাদের কাজের ধাপ",
      step1Title: "আইডিয়া ও প্ল্যান",
      step1Desc: "আপনার ব্যবসার প্রয়োজন বুঝে পরিষ্কার ডিজাইন ও ফিচার প্ল্যান তৈরি।",
      step2Title: "প্রোটোটাইপ ও বিল্ড",
      step2Desc: "আধুনিক UI, দ্রুত পারফরম্যান্স ও অ্যাডমিন কন্ট্রোলসহ ডেভেলপমেন্ট।",
      step3Title: "লাইভ লঞ্চ ও সাপোর্ট",
      step3Desc: "ক্লাউডে লাইভ ডিপ্লয়মেন্ট, ব্যবহারের গাইড এবং পরবর্তী সাপোর্ট।",
      orderTitle: "প্রজেক্ট অর্ডার / ইনকোয়ারি ফর্ম",
      fastReply: "দ্রুত রিপ্লাই",
      orderDesc: "ফর্মটি পূরণ করলে আপনার অনুরোধ আমাদের ড্যাশবোর্ডে সেভ হবে এবং সাথে সাথে WhatsApp-এ কথা বলার অপশন পাবেন।",
      contactChip: "যোগাযোগ",
      contactHeading: "আমাদের সাথে সরাসরি কথা বলুন",
      contactSub: "নতুন টুলের আইডিয়া, কোলাবোরেশন বা প্রজেক্টের জন্য যেকোনো সময় মেসেজ দিন",
      directChannels: "সরাসরি যোগাযোগের মাধ্যম",
      sendMsgTitle: "দ্রুত মেসেজ পাঠান",
      labelName: "আপনার নাম",
      labelContactInfo: "WhatsApp নম্বর বা ইমেইল",
      labelPhone: "WhatsApp / ফোন নম্বর",
      labelSelectApp: "কোন অ্যাপটি টেস্ট করতে চান?",
      labelNote: "আপনার আইডিয়া বা মন্তব্য (ঐচ্ছিক)",
      labelServiceType: "কোন সার্ভিসটি প্রয়োজন?",
      labelProjectDetails: "প্রজেক্ট সম্পর্কে সংক্ষেপে লিখুন",
      labelTopic: "বিষয়",
      labelMessage: "বার্তা",
      openWaCheck: "সাবমিট করার পর WhatsApp চ্যাট ওপেন করুন",
      submitBeta: "বিটা অ্যাক্সেস আবেদন করুন",
      submitOrder: "অনুরোধ পাঠান",
      sendMsgBtn: "বার্তা পাঠান",
      sending: "পাঠানো হচ্ছে...",
      betaSuccess: "ধন্যবাদ! আপনার বিটা টেস্টার আবেদন সফলভাবে জমা হয়েছে।",
      orderSuccess: "ধন্যবাদ! আপনার প্রজেক্ট অনুরোধ জমা হয়েছে।",
      contactSuccess: "ধন্যবাদ! আপনার বার্তা সফলভাবে পাঠানো হয়েছে।",
      openWaBtn: "WhatsApp-এ মেসেজ পাঠান",
      errGeneric: "কিছু একটা সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
      statusLive: "LIVE",
      statusBeta: "BETA",
      statusProgress: "IN PROGRESS"
    },
    en: {
      navHome: "Home",
      navProducts: "Product Hub",
      navLab: "Lab & Beta",
      navServices: "Services",
      navContact: "Contact",
      bnavHome: "Home",
      bnavProducts: "Products",
      bnavLab: "Lab & Beta",
      bnavServices: "Services",
      bnavContact: "Contact",
      ctaHeader: "Start Project",
      syncing: "Loading latest updates...",
      exploreTools: "Explore Products",
      startProject: "Start Project",
      featuredTitle: "Featured Products",
      featuredSub: "Try live demos or explore our upcoming AI experiments",
      seeAll: "See all",
      latestLogTitle: "Latest Lab Updates",
      allLogs: "All logs",
      pollTitle: "Community Poll",
      liveVote: "Live Poll",
      hubChip: "Product Hub",
      productsHeading: "All Apps & AI Tools",
      productsSub: "Live web apps built for business automation, students, and daily productivity",
      searchPlaceholder: "Search apps...",
      catAll: "All",
      catBusiness: "Business",
      catStudy: "Study",
      catProductivity: "Productivity",
      openDemo: "Live Demo",
      requestBeta: "Join Beta",
      noProducts: "No products matched your filter.",
      labChip: "Community & Lab",
      labHeading: "Build Log, Poll & Beta Program",
      labSub: "Follow our daily build progress, vote on the next tool, and join early beta testing",
      pollHeading: "Vote for the Next Tool",
      totalVotes: "Total votes",
      votedHint: "Your vote has been recorded",
      clickToVote: "Tap any option to cast your vote",
      betaTitle: "Become a Beta Tester",
      earlyAccess: "Early Access",
      betaDesc: "Test upcoming tools before public release and help shape features with your feedback.",
      changelogTitle: "Daily Build Log (Changelog)",
      srvChip: "Agency & Services",
      srvHeading: "Custom Apps & Websites for Your Business",
      srvSub: "Fast, mobile-first web apps and QR systems deployed on Cloudflare Edge",
      chooseService: "Request Service",
      workflowTitle: "How We Work",
      step1Title: "Idea & Blueprint",
      step1Desc: "Clear feature roadmap and UI architecture tailored to your goals.",
      step2Title: "Prototype & Build",
      step2Desc: "Clean mobile-first interface, fast performance, and admin controls.",
      step3Title: "Launch & Support",
      step3Desc: "Edge deployment on Cloudflare with walkthrough and ongoing support.",
      orderTitle: "Project Order / Inquiry Form",
      fastReply: "Fast Reply",
      orderDesc: "Your inquiry is saved to our dashboard with an instant WhatsApp chat link.",
      contactChip: "Contact",
      contactHeading: "Talk Directly With Us",
      contactSub: "Reach out anytime for custom projects, collaborations, or tool ideas",
      directChannels: "Direct Channels",
      sendMsgTitle: "Send a Quick Message",
      labelName: "Your Name",
      labelContactInfo: "WhatsApp Number or Email",
      labelPhone: "WhatsApp / Phone Number",
      labelSelectApp: "Which app would you like to test?",
      labelNote: "Your Idea or Feedback (Optional)",
      labelServiceType: "Which service do you need?",
      labelProjectDetails: "Describe your project briefly",
      labelTopic: "Subject",
      labelMessage: "Message",
      openWaCheck: "Open WhatsApp chat after submitting",
      submitBeta: "Apply for Beta Access",
      submitOrder: "Submit Inquiry",
      sendMsgBtn: "Send Message",
      sending: "Sending...",
      betaSuccess: "Thanks! Your Beta Tester request has been submitted.",
      orderSuccess: "Thanks! Your project inquiry has been saved.",
      contactSuccess: "Thanks! Your message has been sent.",
      openWaBtn: "Send on WhatsApp",
      errGeneric: "Something went wrong. Please try again.",
      statusLive: "LIVE",
      statusBeta: "BETA",
      statusProgress: "IN PROGRESS"
    }
  };

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.LANG) === "en" ? "en" : "bn",
    theme: localStorage.getItem(STORAGE_KEYS.THEME) === "light" ? "light" : "dark",
    activeTab: "home",
    category: "all",
    search: "",
    kvConnected: false,
    data: cloneObj(window.NEXTCRAFT_DEFAULTS),
    kvVotes: {},
    votedOption: localStorage.getItem(STORAGE_KEYS.VOTE) || "",
    adminToken: localStorage.getItem(STORAGE_KEYS.ADMIN_TOKEN) || "",
    adminTab: "products",
    leads: [],
    inboxFilter: "all",
    logoTapCount: 0,
    logoTapTimer: null
  };

  function cloneObj(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function $(id) {
    return document.getElementById(id);
  }

  function t(key) {
    return (UI_TEXT[state.lang] && UI_TEXT[state.lang][key]) || UI_TEXT.bn[key] || key;
  }

  function bi(obj, fallback = "") {
    if (!obj) return fallback;
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.bn || obj.en || fallback;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    const clean = String(url || "").trim();
    if (!clean) return "";
    if (/^(https?:\/\/|\/|mailto:)/i.test(clean)) return clean;
    return "";
  }

  function cleanDigits(str) {
    return String(str || "").replace(/[^\d]/g, "");
  }

  function showToast(msg, duration = 2800) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add("hidden"), duration);
  }

  function mergeSiteData(remote) {
    const def = cloneObj(window.NEXTCRAFT_DEFAULTS);
    if (!remote || typeof remote !== "object") return def;
    return {
      settings: {
        ...def.settings,
        ...(remote.settings || {}),
        badge: { ...def.settings.badge, ...(remote.settings?.badge || {}) },
        heroTag: { ...def.settings.heroTag, ...(remote.settings?.heroTag || {}) },
        heroTitle: { ...def.settings.heroTitle, ...(remote.settings?.heroTitle || {}) },
        heroDesc: { ...def.settings.heroDesc, ...(remote.settings?.heroDesc || {}) },
        location: { ...def.settings.location, ...(remote.settings?.location || {}) },
        stats: Array.isArray(remote.settings?.stats) && remote.settings.stats.length ? remote.settings.stats : def.settings.stats
      },
      products: Array.isArray(remote.products) ? remote.products : def.products,
      changelog: Array.isArray(remote.changelog) ? remote.changelog : def.changelog,
      poll: remote.poll && Array.isArray(remote.poll.options) ? remote.poll : def.poll,
      services: Array.isArray(remote.services) ? remote.services : def.services
    };
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", state.theme === "light" ? "#f1f5fb" : "#070b16");
    }
    $("themeIconSun").classList.toggle("hidden", state.theme === "dark");
    $("themeIconMoon").classList.toggle("hidden", state.theme === "light");
    localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
  }

  function applyLanguageChrome() {
    document.documentElement.lang = state.lang;
    $("langToggleLabel").textContent = state.lang === "bn" ? "BN | EN" : "EN | BN";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    const searchInput = $("productSearchInput");
    if (searchInput) searchInput.placeholder = t("searchPlaceholder");
    localStorage.setItem(STORAGE_KEYS.LANG, state.lang);
  }

  function switchTab(tabName) {
    const valid = ["home", "products", "lab", "services", "contact"];
    if (!valid.includes(tabName)) return;
    state.activeTab = tabName;

    document.querySelectorAll(".tab-view").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${tabName}`);
    });
    document.querySelectorAll(".desktop-nav .nav-link, .bottom-nav .bnav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getCategoryIcon(cat) {
    if (cat === "business") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 18v3"></path></svg>`;
    }
    if (cat === "study") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 15"></polyline></svg>`;
  }

  function getCategoryLabel(cat) {
    if (cat === "business") return t("catBusiness");
    if (cat === "study") return t("catStudy");
    return t("catProductivity");
  }

  function getStatusMeta(status) {
    if (status === "live") return { cls: "chip-green", text: t("statusLive") };
    if (status === "beta") return { cls: "chip-purple", text: t("statusBeta") };
    return { cls: "chip-amber", text: t("statusProgress") };
  }

  function renderProductCard(p) {
    const st = getStatusMeta(p.status);
    const imgUrl = safeUrl(p.imageUrl);
    const demoUrl = safeUrl(p.demoUrl);
    const features = (p.features && (p.features[state.lang] || p.features.bn || p.features.en)) || [];

    const mediaHtml = imgUrl
      ? `<div class="product-media"><img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(p.name)}" loading="lazy" /></div>`
      : `<div class="product-media"><div class="product-media-art">${getCategoryIcon(p.category)}<span>${escapeHtml(getCategoryLabel(p.category))}</span></div></div>`;

    const actionHtml = demoUrl
      ? `<a href="${escapeHtml(demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          <span>${escapeHtml(t("openDemo"))}</span>
          <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        </a>`
      : `<button type="button" class="btn btn-glass btn-sm" data-beta-app="${escapeHtml(p.name)}">${escapeHtml(t("requestBeta"))}</button>`;

    return `
      <article class="glass-card product-card">
        ${mediaHtml}
        <div class="product-top">
          <h3 class="product-name">${escapeHtml(p.name)}</h3>
          <span class="chip ${st.cls}">${escapeHtml(st.text)}</span>
        </div>
        <p class="product-tagline">${escapeHtml(bi(p.tagline))}</p>
        <p class="product-desc">${escapeHtml(bi(p.desc))}</p>
        <div class="feature-tags">
          ${features.slice(0, 3).map((f) => `<span class="feature-tag">${escapeHtml(f)}</span>`).join("")}
        </div>
        <div class="product-foot">
          <span class="cat-label">${escapeHtml(getCategoryLabel(p.category))}</span>
          ${actionHtml}
        </div>
      </article>
    `;
  }

  function renderHeaderAndHome() {
    const s = state.data.settings;
    $("brandNameText").textContent = s.brandName || "NextCraft Labs";
    $("footerBrandName").textContent = s.brandName || "NextCraft Labs";
    $("headerBadgeText").textContent = bi(s.badge, "BUILDING IN PUBLIC");
    $("heroTagText").textContent = bi(s.heroTag);
    $("heroTitleText").textContent = bi(s.heroTitle);
    $("heroDescText").textContent = bi(s.heroDesc);
    $("footerLocation").textContent = bi(s.location);
    $("footerYear").textContent = String(new Date().getFullYear());

    const logoSrc = safeUrl(s.logoUrl) || "/logo.png";
    const logoImg = $("brandLogoImg");
    if (logoImg && logoImg.getAttribute("src") !== logoSrc) {
      logoImg.setAttribute("src", logoSrc);
    }

    $("homeStatsGrid").innerHTML = (s.stats || []).map((st) => `
      <div class="stat-card">
        <span class="stat-val">${escapeHtml(state.lang === "en" ? (st.valueEn || st.value) : st.value)}</span>
        <span class="stat-label">${escapeHtml(bi(st.label))}</span>
      </div>
    `).join("");

    const featured = (state.data.products || []).filter((p) => p.featured);
    const list = featured.length ? featured.slice(0, 3) : (state.data.products || []).slice(0, 3);
    $("homeFeaturedGrid").innerHTML = list.length
      ? list.map(renderProductCard).join("")
      : `<div class="empty-state">${escapeHtml(t("noProducts"))}</div>`;

    const logs = (state.data.changelog || []).slice(0, 2);
    $("homeLatestLogs").innerHTML = logs.map((l) => `
      <div class="mini-log-item">
        <div class="log-meta">
          <span class="log-ver">${escapeHtml(l.version)}</span>
          <span>•</span>
          <span>${escapeHtml(l.date)}</span>
          <span class="chip chip-cyan">${escapeHtml(l.tag)}</span>
        </div>
        <h4 class="log-title">${escapeHtml(bi(l.title))}</h4>
        <p class="log-desc">${escapeHtml(bi(l.desc))}</p>
      </div>
    `).join("");
  }

  function renderProductsHub() {
    const q = state.search.trim().toLowerCase();
    const filtered = (state.data.products || []).filter((p) => {
      const catOk = state.category === "all" || p.category === state.category;
      if (!catOk) return false;
      if (!q) return true;
      const blob = `${p.name} ${bi(p.tagline)} ${bi(p.desc)}`.toLowerCase();
      return blob.includes(q);
    });

    $("productsGrid").innerHTML = filtered.length
      ? filtered.map(renderProductCard).join("")
      : `<div class="empty-state">${escapeHtml(t("noProducts"))}</div>`;
  }

  function getLocalFallbackVotes() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.LOCAL_VOTES) || "{}") || {};
    } catch {
      return {};
    }
  }

  function renderPollInto(containerId) {
    const container = $(containerId);
    if (!container) return;
    const poll = state.data.poll;
    if (!poll || !Array.isArray(poll.options) || !poll.options.length) {
      container.innerHTML = `<div class="empty-state">No active poll.</div>`;
      return;
    }

    const localVotes = state.kvConnected ? {} : getLocalFallbackVotes();
    const counts = poll.options.map((opt) => {
      const base = Number(opt.votes) || 0;
      const kvExtra = Number(state.kvVotes[opt.id]) || 0;
      const localExtra = Number(localVotes[opt.id]) || 0;
      return base + kvExtra + localExtra;
    });
    const total = counts.reduce((sum, n) => sum + n, 0);

    container.innerHTML = `
      <p class="poll-question">${escapeHtml(bi(poll.question))}</p>
      <div class="poll-list">
        ${poll.options.map((opt, idx) => {
          const v = counts[idx];
          const pct = total > 0 ? Math.round((v / total) * 100) : 0;
          const isVoted = state.votedOption === opt.id;
          return `
            <button type="button" class="poll-opt-btn ${isVoted ? "voted" : ""}" data-vote-id="${escapeHtml(opt.id)}">
              <span class="poll-bar-fill" style="width:${pct}%"></span>
              <span class="poll-opt-content">
                <span>${idx + 1}. ${escapeHtml(bi(opt.label))}</span>
                <span class="poll-pct">${pct}% (${v})</span>
              </span>
            </button>
          `;
        }).join("")}
      </div>
      <div class="poll-foot">
        <span>${escapeHtml(state.votedOption ? t("votedHint") : t("clickToVote"))}</span>
        <span>${escapeHtml(t("totalVotes"))}: ${total}</span>
      </div>
    `;
  }

  function renderLabSection() {
    renderPollInto("homePollBox");
    renderPollInto("labPollBox");

    const logs = state.data.changelog || [];
    $("changelogTimeline").innerHTML = logs.length
      ? logs.map((l) => `
          <div class="timeline-item">
            <div class="log-meta">
              <span class="log-ver">${escapeHtml(l.version)}</span>
              <span>•</span>
              <span>${escapeHtml(l.date)}</span>
              <span class="chip chip-purple">${escapeHtml(l.tag)}</span>
            </div>
            <h4 class="log-title">${escapeHtml(bi(l.title))}</h4>
            <p class="log-desc">${escapeHtml(bi(l.desc))}</p>
          </div>
        `).join("")
      : `<div class="empty-state">No build logs yet.</div>`;

    const betaSelect = $("betaProductSelect");
    const prevVal = betaSelect.value;
    const products = state.data.products || [];
    betaSelect.innerHTML = products
      .map((p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`)
      .join("") + `<option value="All Upcoming Tools">All Upcoming Tools</option>`;
    if (prevVal) betaSelect.value = prevVal;
  }

  function renderServicesSection() {
    const services = state.data.services || [];
    $("servicesGrid").innerHTML = services.map((srv) => {
      const feats = (srv.features && (srv.features[state.lang] || srv.features.bn || srv.features.en)) || [];
      return `
        <article class="glass-card service-card">
          <div><span class="chip chip-cyan">${escapeHtml(bi(srv.badge))}</span></div>
          <h3 class="service-title">${escapeHtml(bi(srv.title))}</h3>
          <p class="service-desc">${escapeHtml(bi(srv.desc))}</p>
          <ul class="service-list">
            ${feats.map((f) => `
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>${escapeHtml(f)}</span>
              </li>
            `).join("")}
          </ul>
          <button type="button" class="btn btn-glass btn-sm btn-block" data-pick-service="${escapeHtml(bi(srv.title))}">${escapeHtml(t("chooseService"))}</button>
        </article>
      `;
    }).join("");

    const srvSelect = $("srvSelect");
    const prev = srvSelect.value;
    srvSelect.innerHTML = services
      .map((srv) => {
        const label = bi(srv.title);
        return `<option value="${escapeHtml(label)}">${escapeHtml(label)}</option>`;
      })
      .join("") + `<option value="Custom Project">Custom Project</option>`;
    if (prev) srvSelect.value = prev;
  }

  function renderContactSection() {
    const s = state.data.settings;
    const waDigits = cleanDigits(s.whatsappNumber);
    const items = [
      {
        title: "WhatsApp",
        val: waDigits ? `+${waDigits}` : "Not set",
        href: waDigits ? `https://wa.me/${waDigits}` : "#",
        icon: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`
      },
      {
        title: "Email",
        val: s.email || "",
        href: s.email ? `mailto:${s.email}` : "#",
        icon: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`
      },
      {
        title: "Facebook",
        val: s.facebookUrl || "",
        href: safeUrl(s.facebookUrl) || "#",
        icon: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>`
      },
      {
        title: "YouTube",
        val: s.youtubeUrl || "",
        href: safeUrl(s.youtubeUrl) || "#",
        icon: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>`
      },
      {
        title: "GitHub",
        val: s.githubUrl || "",
        href: safeUrl(s.githubUrl) || "#",
        icon: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`
      }
    ];

    $("contactChannelList").innerHTML = items.map((item) => `
      <a class="channel-item" href="${escapeHtml(item.href)}" ${item.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
        <div class="channel-left">
          <span class="channel-icon">${item.icon}</span>
          <div>
            <span class="channel-title">${escapeHtml(item.title)}</span>
            <span class="channel-val">${escapeHtml(item.val)}</span>
          </div>
        </div>
        <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"></path></svg>
      </a>
    `).join("");
  }

  function renderAll() {
    applyLanguageChrome();
    renderHeaderAndHome();
    renderProductsHub();
    renderLabSection();
    renderServicesSection();
    renderContactSection();
  }

  async function loadRemoteData() {
    const banner = $("syncBanner");
    banner.classList.remove("hidden");
    try {
      const res = await fetch("/api/data", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load API");
      const json = await res.json();
      state.kvConnected = Boolean(json.kvConnected);
      state.kvVotes = json.pollVotes && typeof json.pollVotes === "object" ? json.pollVotes : {};
      if (json.data) {
        state.data = mergeSiteData(json.data);
      }
      renderAll();
    } catch {
      // Fallback gracefully to defaults.js
    } finally {
      banner.classList.add("hidden");
    }
  }

  async function castPollVote(optionId) {
    if (!optionId) return;
    if (state.votedOption) {
      showToast(t("votedHint"));
      return;
    }

    state.votedOption = optionId;
    localStorage.setItem(STORAGE_KEYS.VOTE, optionId);

    try {
      const res = await fetch("/api/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ optionId })
      });
      const json = await res.json();
      if (json.ok && json.savedToKv && json.pollVotes) {
        state.kvConnected = true;
        state.kvVotes = json.pollVotes;
      } else {
        const localVotes = getLocalFallbackVotes();
        localVotes[optionId] = (Number(localVotes[optionId]) || 0) + 1;
        localStorage.setItem(STORAGE_KEYS.LOCAL_VOTES, JSON.stringify(localVotes));
      }
      renderPollInto("homePollBox");
      renderPollInto("labPollBox");
      showToast(t("votedHint"));
    } catch {
      const localVotes = getLocalFallbackVotes();
      localVotes[optionId] = (Number(localVotes[optionId]) || 0) + 1;
      localStorage.setItem(STORAGE_KEYS.LOCAL_VOTES, JSON.stringify(localVotes));
      renderPollInto("homePollBox");
      renderPollInto("labPollBox");
      showToast(t("votedHint"));
    }
  }

  function buildWhatsAppUrl(text) {
    const waDigits = cleanDigits(state.data.settings.whatsappNumber);
    if (!waDigits) return "";
    return `https://wa.me/${waDigits}?text=${encodeURIComponent(text)}`;
  }

  async function submitLead({ type, name, contact, topic, message, statusEl, submitBtn, successMsg, waText, openWa }) {
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = t("sending");
    statusEl.className = "form-status hidden";

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, name, contact, topic, message })
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || t("errGeneric"));
      }

      const waUrl = waText ? buildWhatsAppUrl(waText) : "";
      statusEl.innerHTML = `
        <div>${escapeHtml(successMsg)}</div>
        ${waUrl ? `<a class="wa-inline-link" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("openWaBtn"))}</a>` : ""}
      `;
      statusEl.className = "form-status success";
      showToast(successMsg);

      if (openWa && waUrl) {
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }
      return true;
    } catch (err) {
      statusEl.textContent = err.message || t("errGeneric");
      statusEl.className = "form-status error";
      return false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  }

  /* ===================== ADMIN PANEL CMS ===================== */
  function updateAdminKvStatus() {
    const badge = $("adminKvBadge");
    const warn = $("adminKvWarning");
    if (state.kvConnected) {
      badge.textContent = "KV Connected";
      badge.className = "chip chip-green";
      warn.classList.add("hidden");
    } else {
      badge.textContent = "KV Not Connected";
      badge.className = "chip chip-amber";
      warn.classList.remove("hidden");
    }
  }

  async function openAdminModal() {
    $("adminModal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
    $("adminLoginError").classList.add("hidden");

    if (state.adminToken) {
      try {
        const res = await fetch("/api/admin/verify", {
          headers: { Authorization: `Bearer ${state.adminToken}` }
        });
        const json = await res.json();
        if (res.ok && json.ok) {
          state.kvConnected = Boolean(json.kvConnected);
          showAdminDashboard();
          return;
        }
      } catch {
        // fall through to login view
      }
      state.adminToken = "";
      localStorage.removeItem(STORAGE_KEYS.ADMIN_TOKEN);
    }

    $("adminLoginView").classList.remove("hidden");
    $("adminDashboardView").classList.add("hidden");
    updateAdminKvStatus();
    setTimeout(() => $("adminPasswordInput").focus(), 100);
  }

  function closeAdminModal() {
    $("adminModal").classList.add("hidden");
    document.body.style.overflow = "";
    if (window.location.hash === "#admin") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function showAdminDashboard() {
    $("adminLoginView").classList.add("hidden");
    $("adminDashboardView").classList.remove("hidden");
    updateAdminKvStatus();
    renderAdminProducts();
    renderAdminLab();
    renderAdminServices();
    populateAdminSettings();
    loadAdminInbox();
  }

  function switchAdminTab(tabName) {
    state.adminTab = tabName;
    document.querySelectorAll(".admin-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-atab") === tabName);
    });
    document.querySelectorAll(".admin-pane").forEach((pane) => {
      pane.classList.toggle("active", pane.id === `atab-${tabName}`);
    });
  }

  function renderAdminProducts() {
    const list = state.data.products || [];
    $("adminProductList").innerHTML = list.length
      ? list.map((p) => `
          <div class="admin-row">
            <div class="admin-row-head">
              <div>
                <div class="admin-row-title">${escapeHtml(p.name)} ${p.featured ? '<span class="chip chip-cyan">Featured</span>' : ""}</div>
                <div class="admin-row-meta">${escapeHtml(p.category)} • ${escapeHtml(p.status.toUpperCase())} ${p.demoUrl ? "• Demo URL set" : ""}</div>
              </div>
              <div class="admin-row-actions">
                <button type="button" class="btn btn-glass btn-sm" data-edit-prod="${escapeHtml(p.id)}">এডিট</button>
                <button type="button" class="btn btn-danger-outline btn-sm" data-del-prod="${escapeHtml(p.id)}">ডিলিট</button>
              </div>
            </div>
          </div>
        `).join("")
      : `<div class="empty-state">কোনো প্রোডাক্ট নেই।</div>`;
  }

  function openProductEditor(prod) {
    const form = $("adminProductForm");
    form.classList.remove("hidden");
    $("adminProductFormTitle").textContent = prod ? `এডিট: ${prod.name}` : "নতুন প্রোডাক্ট যোগ করুন";
    $("apId").value = prod ? prod.id : "";
    $("apName").value = prod ? prod.name : "";
    $("apCategory").value = prod ? prod.category : "business";
    $("apStatus").value = prod ? prod.status : "live";
    $("apDemoUrl").value = prod ? (prod.demoUrl || "") : "";
    $("apImageUrl").value = prod ? (prod.imageUrl || "") : "";
    $("apTaglineBn").value = prod ? (prod.tagline?.bn || "") : "";
    $("apTaglineEn").value = prod ? (prod.tagline?.en || "") : "";
    $("apDescBn").value = prod ? (prod.desc?.bn || "") : "";
    $("apDescEn").value = prod ? (prod.desc?.en || "") : "";
    $("apFeatBn").value = prod ? ((prod.features?.bn || []).join(", ")) : "";
    $("apFeatEn").value = prod ? ((prod.features?.en || []).join(", ")) : "";
    $("apFeatured").checked = prod ? Boolean(prod.featured) : true;
    form.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function renderAdminLab() {
    const logs = state.data.changelog || [];
    $("adminLogList").innerHTML = logs.length
      ? logs.map((l) => `
          <div class="admin-row">
            <div class="admin-row-head">
              <div>
                <div class="admin-row-title">${escapeHtml(l.version)} — ${escapeHtml(l.title?.bn || l.title?.en || "")}</div>
                <div class="admin-row-meta">${escapeHtml(l.date)} • ${escapeHtml(l.tag)}</div>
              </div>
              <button type="button" class="btn btn-danger-outline btn-sm" data-del-log="${escapeHtml(l.id)}">ডিলিট</button>
            </div>
          </div>
        `).join("")
      : `<div class="empty-state">কোনো বিল্ড লগ নেই।</div>`;

    const poll = state.data.poll || { question: { bn: "", en: "" }, options: [] };
    $("apollQBn").value = poll.question?.bn || "";
    $("apollQEn").value = poll.question?.en || "";
    renderAdminPollOptions(poll.options || []);
  }

  function renderAdminPollOptions(options) {
    $("adminPollOptions").innerHTML = options.map((opt, idx) => `
      <div class="poll-edit-row" data-opt-id="${escapeHtml(opt.id)}">
        <input type="text" class="poll-opt-bn" value="${escapeHtml(opt.label?.bn || "")}" placeholder="অপশন ${idx + 1} (বাংলা)" />
        <input type="text" class="poll-opt-en" value="${escapeHtml(opt.label?.en || "")}" placeholder="Option ${idx + 1} (English)" />
        <button type="button" class="btn btn-danger-outline btn-sm" data-remove-poll-opt="${idx}">×</button>
      </div>
    `).join("");
  }

  function renderAdminServices() {
    const list = state.data.services || [];
    $("adminServiceList").innerHTML = list.length
      ? list.map((srv) => `
          <div class="admin-row">
            <div class="admin-row-head">
              <div>
                <div class="admin-row-title">${escapeHtml(srv.title?.bn || srv.title?.en || "")}</div>
                <div class="admin-row-meta">${escapeHtml(srv.badge?.bn || "")}</div>
              </div>
              <div class="admin-row-actions">
                <button type="button" class="btn btn-glass btn-sm" data-edit-srv="${escapeHtml(srv.id)}">এডিট</button>
                <button type="button" class="btn btn-danger-outline btn-sm" data-del-srv="${escapeHtml(srv.id)}">ডিলিট</button>
              </div>
            </div>
          </div>
        `).join("")
      : `<div class="empty-state">কোনো সার্ভিস নেই।</div>`;
  }

  function openServiceEditor(srv) {
    const form = $("adminServiceForm");
    form.classList.remove("hidden");
    $("adminServiceFormTitle").textContent = srv ? "সার্ভিস এডিট করুন" : "নতুন সার্ভিস যোগ করুন";
    $("asId").value = srv ? srv.id : "";
    $("asBadgeBn").value = srv ? (srv.badge?.bn || "") : "";
    $("asBadgeEn").value = srv ? (srv.badge?.en || "") : "";
    $("asTitleBn").value = srv ? (srv.title?.bn || "") : "";
    $("asTitleEn").value = srv ? (srv.title?.en || "") : "";
    $("asDescBn").value = srv ? (srv.desc?.bn || "") : "";
    $("asDescEn").value = srv ? (srv.desc?.en || "") : "";
    $("asFeatBn").value = srv ? ((srv.features?.bn || []).join(", ")) : "";
    $("asFeatEn").value = srv ? ((srv.features?.en || []).join(", ")) : "";
    form.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function populateAdminSettings() {
    const s = state.data.settings;
    $("setBrandName").value = s.brandName || "";
    $("setLogoUrl").value = s.logoUrl || "/logo.png";
    $("setHeroTagBn").value = s.heroTag?.bn || "";
    $("setHeroTagEn").value = s.heroTag?.en || "";
    $("setHeroTitleBn").value = s.heroTitle?.bn || "";
    $("setHeroTitleEn").value = s.heroTitle?.en || "";
    $("setHeroDescBn").value = s.heroDesc?.bn || "";
    $("setHeroDescEn").value = s.heroDesc?.en || "";
    $("setWhatsapp").value = s.whatsappNumber || "";
    $("setEmail").value = s.email || "";
    $("setFacebook").value = s.facebookUrl || "";
    $("setYoutube").value = s.youtubeUrl || "";
    $("setGithub").value = s.githubUrl || "";
    $("setLocBn").value = s.location?.bn || "";
    $("setLocEn").value = s.location?.en || "";
  }

  async function loadAdminInbox() {
    if (!state.adminToken) return;
    try {
      const res = await fetch("/api/admin/leads", {
        headers: { Authorization: `Bearer ${state.adminToken}` }
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        state.leads = Array.isArray(json.leads) ? json.leads : [];
        $("adminInboxCount").textContent = String(state.leads.length);
        renderAdminInbox();
      }
    } catch {
      $("adminInboxList").innerHTML = `<div class="empty-state">ইনবক্স লোড করা যায়নি।</div>`;
    }
  }

  function renderAdminInbox() {
    const filtered = state.leads.filter((l) => state.inboxFilter === "all" || l.type === state.inboxFilter);
    $("adminInboxList").innerHTML = filtered.length
      ? filtered.map((l) => {
          const digits = cleanDigits(l.contact);
          const waReply = digits.length >= 10
            ? `https://wa.me/${digits.startsWith("01") ? "88" + digits : digits}?text=${encodeURIComponent(`আসসালামু আলাইকুম ${l.name}, NextCraft Labs থেকে যোগাযোগ করছি।`)}`
            : "";
          const dt = l.createdAt ? new Date(l.createdAt).toLocaleString() : "";
          return `
            <div class="admin-row">
              <div class="admin-row-head">
                <div>
                  <div class="admin-row-title">${escapeHtml(l.name)} <span class="chip chip-cyan">${escapeHtml(l.type.toUpperCase())}</span></div>
                  <div class="admin-row-meta">${escapeHtml(l.contact)} • ${escapeHtml(dt)}</div>
                </div>
                <div class="admin-row-actions">
                  ${waReply ? `<a href="${escapeHtml(waReply)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">WhatsApp</a>` : ""}
                  <button type="button" class="btn btn-danger-outline btn-sm" data-del-lead="${escapeHtml(l.id)}">মুছুন</button>
                </div>
              </div>
              ${l.topic ? `<div class="admin-row-meta"><strong>বিষয়:</strong> ${escapeHtml(l.topic)}</div>` : ""}
              ${l.message ? `<div class="log-desc">${escapeHtml(l.message)}</div>` : ""}
            </div>
          `;
        }).join("")
      : `<div class="empty-state">এখনো কোনো ইনবক্স বার্তা নেই।</div>`;
  }

  async function saveAllToKv() {
    const btn = $("adminSaveAllBtn");
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = "সেভ হচ্ছে...";

    try {
      const resetPollVotes = $("resetPollVotesCheck").checked;
      if (resetPollVotes && state.data.poll?.options) {
        state.data.poll.options = state.data.poll.options.map((o) => ({ ...o, votes: 0 }));
      }

      const res = await fetch("/api/admin/data", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${state.adminToken}`
        },
        body: JSON.stringify({ data: state.data, resetPollVotes })
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "সেভ করা যায়নি।");
      }

      if (resetPollVotes) {
        state.kvVotes = {};
        state.votedOption = "";
        localStorage.removeItem(STORAGE_KEYS.VOTE);
        $("resetPollVotesCheck").checked = false;
      }

      renderAll();
      showToast(json.message || "সব পরিবর্তন সফলভাবে সেভ হয়েছে!");
    } catch (err) {
      showToast(err.message || "সেভ করতে ত্রুটি হয়েছে।", 4000);
    } finally {
      btn.disabled = false;
      btn.textContent = orig;
    }
  }

  function bindEvents() {
    // Navigation tabs
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });
    document.querySelectorAll("[data-tab-jump]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab-jump")));
    });

    // Language & Theme toggles
    $("langToggle").addEventListener("click", () => {
      state.lang = state.lang === "bn" ? "en" : "bn";
      renderAll();
    });
    $("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
    });

    // Secret 5-tap admin trigger on Brand Logo
    $("brandTrigger").addEventListener("click", () => {
      state.logoTapCount += 1;
      clearTimeout(state.logoTapTimer);
      if (state.logoTapCount >= 5) {
        state.logoTapCount = 0;
        openAdminModal();
        return;
      }
      if (state.logoTapCount === 1) {
        switchTab("home");
      }
      state.logoTapTimer = setTimeout(() => {
        state.logoTapCount = 0;
      }, 2200);
    });

    // Product Search & Filters
    $("productSearchInput").addEventListener("input", (e) => {
      state.search = e.target.value || "";
      renderProductsHub();
    });
    $("productFilterBar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.category = btn.getAttribute("data-cat");
      $("productFilterBar").querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === btn));
      renderProductsHub();
    });

    // Delegated clicks: Poll votes, Beta preselect, Service pick
    document.body.addEventListener("click", (e) => {
      const voteBtn = e.target.closest("[data-vote-id]");
      if (voteBtn) {
        castPollVote(voteBtn.getAttribute("data-vote-id"));
        return;
      }

      const betaBtn = e.target.closest("[data-beta-app]");
      if (betaBtn) {
        const appName = betaBtn.getAttribute("data-beta-app");
        switchTab("lab");
        const sel = $("betaProductSelect");
        if (sel) sel.value = appName;
        setTimeout(() => $("betaForm").scrollIntoView({ behavior: "smooth", block: "center" }), 120);
        return;
      }

      const srvBtn = e.target.closest("[data-pick-service]");
      if (srvBtn) {
        const srvTitle = srvBtn.getAttribute("data-pick-service");
        const sel = $("srvSelect");
        if (sel) sel.value = srvTitle;
        $("serviceOrderCard").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    // Beta Form
    $("betaForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const ok = await submitLead({
        type: "beta",
        name: $("betaName").value.trim(),
        contact: $("betaContact").value.trim(),
        topic: $("betaProductSelect").value,
        message: $("betaNote").value.trim(),
        statusEl: $("betaStatus"),
        submitBtn: $("betaSubmitBtn"),
        successMsg: t("betaSuccess")
      });
      if (ok) $("betaForm").reset();
    });

    // Service Order Form
    $("serviceForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("srvName").value.trim();
      const contact = $("srvContact").value.trim();
      const topic = $("srvSelect").value;
      const message = $("srvDetails").value.trim();
      const openWa = $("srvOpenWa").checked;
      const waText = `আসসালামু আলাইকুম NextCraft Labs!

নাম: ${name}
যোগাযোগ: ${contact}
সার্ভিস: ${topic}
বিবরণ: ${message}`;
      const ok = await submitLead({
        type: "service",
        name,
        contact,
        topic,
        message,
        statusEl: $("serviceStatus"),
        submitBtn: $("srvSubmitBtn"),
        successMsg: t("orderSuccess"),
        waText,
        openWa
      });
      if (ok) $("serviceForm").reset();
    });

    // Contact Form
    $("contactForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("contactName").value.trim();
      const contact = $("contactInfo").value.trim();
      const topic = $("contactTopic").value.trim();
      const message = $("contactMessage").value.trim();
      const waText = `আসসালামু আলাইকুম NextCraft Labs!
নাম: ${name}
বিষয়: ${topic || "সাধারণ বার্তা"}
বার্তা: ${message}`;
      const ok = await submitLead({
        type: "contact",
        name,
        contact,
        topic,
        message,
        statusEl: $("contactStatus"),
        submitBtn: $("contactSubmitBtn"),
        successMsg: t("contactSuccess"),
        waText,
        openWa: false
      });
      if (ok) $("contactForm").reset();
    });

    /* ----- Admin Events ----- */
    $("closeAdminBtn").addEventListener("click", closeAdminModal);
    $("adminModal").addEventListener("click", (e) => {
      if (e.target === $("adminModal")) closeAdminModal();
    });

    $("adminLoginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = $("adminLoginSubmit");
      const errEl = $("adminLoginError");
      errEl.classList.add("hidden");
      btn.disabled = true;
      btn.textContent = "যাচাই হচ্ছে...";

      try {
        const res = await fetch("/api/admin/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password: $("adminPasswordInput").value })
        });
        const json = await res.json();
        if (!res.ok || !json.ok) {
          throw new Error(json.error || "লগইন ব্যর্থ হয়েছে।");
        }
        state.adminToken = json.token;
        state.kvConnected = Boolean(json.kvConnected);
        localStorage.setItem(STORAGE_KEYS.ADMIN_TOKEN, json.token);
        $("adminPasswordInput").value = "";
        showAdminDashboard();
      } catch (err) {
        errEl.textContent = err.message;
        errEl.classList.remove("hidden");
      } finally {
        btn.disabled = false;
        btn.textContent = "লগইন করুন";
      }
    });

    $("adminLogoutBtn").addEventListener("click", () => {
      state.adminToken = "";
      localStorage.removeItem(STORAGE_KEYS.ADMIN_TOKEN);
      $("adminDashboardView").classList.add("hidden");
      $("adminLoginView").classList.remove("hidden");
      showToast("লগআউট সম্পন্ন হয়েছে।");
    });

    $("adminSaveAllBtn").addEventListener("click", saveAllToKv);
    $("adminReloadBtn").addEventListener("click", async () => {
      await loadRemoteData();
      renderAdminProducts();
      renderAdminLab();
      renderAdminServices();
      populateAdminSettings();
      await loadAdminInbox();
      showToast("ডেটা রিফ্রেশ হয়েছে।");
    });

    document.querySelectorAll(".admin-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchAdminTab(btn.getAttribute("data-atab")));
    });

    // Admin Products CRUD
    $("newProductFormBtn").addEventListener("click", () => openProductEditor(null));
    $("cancelProductFormBtn").addEventListener("click", () => $("adminProductForm").classList.add("hidden"));

    $("adminProductForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const existingId = $("apId").value.trim();
      const name = $("apName").value.trim();
      const featBn = $("apFeatBn").value.split(",").map((s) => s.trim()).filter(Boolean);
      const featEn = $("apFeatEn").value.split(",").map((s) => s.trim()).filter(Boolean);

      const item = {
        id: existingId || `prod_${Date.now()}`,
        name,
        category: $("apCategory").value,
        status: $("apStatus").value,
        tagline: {
          bn: $("apTaglineBn").value.trim(),
          en: $("apTaglineEn").value.trim() || $("apTaglineBn").value.trim()
        },
        desc: {
          bn: $("apDescBn").value.trim(),
          en: $("apDescEn").value.trim() || $("apDescBn").value.trim()
        },
        features: {
          bn: featBn,
          en: featEn.length ? featEn : featBn
        },
        demoUrl: $("apDemoUrl").value.trim(),
        imageUrl: $("apImageUrl").value.trim(),
        featured: $("apFeatured").checked
      };

      const idx = state.data.products.findIndex((p) => p.id === item.id);
      if (idx >= 0) {
        state.data.products[idx] = item;
      } else {
        state.data.products.unshift(item);
      }

      $("adminProductForm").classList.add("hidden");
      renderAdminProducts();
      renderAll();
      showToast("প্রোডাক্ট আপডেট হয়েছে। স্থায়ী করতে উপরে Save (KV) চাপুন।");
    });

    $("adminProductList").addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-edit-prod]");
      if (editBtn) {
        const prod = state.data.products.find((p) => p.id === editBtn.getAttribute("data-edit-prod"));
        if (prod) openProductEditor(prod);
        return;
      }
      const delBtn = e.target.closest("[data-del-prod]");
      if (delBtn) {
        const id = delBtn.getAttribute("data-del-prod");
        state.data.products = state.data.products.filter((p) => p.id !== id);
        renderAdminProducts();
        renderAll();
        showToast("প্রোডাক্ট মুছে ফেলা হয়েছে। Save (KV) চাপুন।");
      }
    });

    // Admin Changelog & Poll
    $("adminLogForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const item = {
        id: `log_${Date.now()}`,
        version: $("alVersion").value.trim(),
        date: $("alDate").value.trim(),
        tag: $("alTag").value.trim(),
        title: {
          bn: $("alTitleBn").value.trim(),
          en: $("alTitleEn").value.trim() || $("alTitleBn").value.trim()
        },
        desc: {
          bn: $("alDescBn").value.trim(),
          en: $("alDescEn").value.trim() || $("alDescBn").value.trim()
        }
      };
      state.data.changelog.unshift(item);
      $("adminLogForm").reset();
      renderAdminLab();
      renderAll();
      showToast("বিল্ড লগ যুক্ত হয়েছে। Save (KV) চাপুন।");
    });

    $("adminLogList").addEventListener("click", (e) => {
      const delBtn = e.target.closest("[data-del-log]");
      if (!delBtn) return;
      const id = delBtn.getAttribute("data-del-log");
      state.data.changelog = state.data.changelog.filter((l) => l.id !== id);
      renderAdminLab();
      renderAll();
      showToast("লগ মুছে ফেলা হয়েছে। Save (KV) চাপুন।");
    });

    $("addPollOptionBtn").addEventListener("click", () => {
      const opts = collectAdminPollOptions();
      opts.push({ id: `opt_${Date.now()}`, label: { bn: "", en: "" }, votes: 0 });
      renderAdminPollOptions(opts);
    });

    $("adminPollOptions").addEventListener("click", (e) => {
      const rm = e.target.closest("[data-remove-poll-opt]");
      if (!rm) return;
      const idx = Number(rm.getAttribute("data-remove-poll-opt"));
      const opts = collectAdminPollOptions();
      opts.splice(idx, 1);
      renderAdminPollOptions(opts);
    });

    $("applyPollBtn").addEventListener("click", () => {
      const opts = collectAdminPollOptions().filter((o) => o.label.bn || o.label.en);
      if (opts.length < 2) {
        showToast("কমপক্ষে ২টি পোল অপশন দিন।");
        return;
      }
      state.data.poll = {
        question: {
          bn: $("apollQBn").value.trim(),
          en: $("apollQEn").value.trim() || $("apollQBn").value.trim()
        },
        options: opts
      };
      renderAll();
      showToast("পোল আপডেট হয়েছে। Save (KV) চাপুন।");
    });

    // Admin Services CRUD
    $("newServiceFormBtn").addEventListener("click", () => openServiceEditor(null));
    $("cancelServiceFormBtn").addEventListener("click", () => $("adminServiceForm").classList.add("hidden"));

    $("adminServiceForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const existingId = $("asId").value.trim();
      const featBn = $("asFeatBn").value.split(",").map((s) => s.trim()).filter(Boolean);
      const featEn = $("asFeatEn").value.split(",").map((s) => s.trim()).filter(Boolean);
      const item = {
        id: existingId || `srv_${Date.now()}`,
        badge: {
          bn: $("asBadgeBn").value.trim() || "সার্ভিস",
          en: $("asBadgeEn").value.trim() || $("asBadgeBn").value.trim() || "Service"
        },
        title: {
          bn: $("asTitleBn").value.trim(),
          en: $("asTitleEn").value.trim() || $("asTitleBn").value.trim()
        },
        desc: {
          bn: $("asDescBn").value.trim(),
          en: $("asDescEn").value.trim() || $("asDescBn").value.trim()
        },
        features: {
          bn: featBn,
          en: featEn.length ? featEn : featBn
        }
      };

      const idx = state.data.services.findIndex((s) => s.id === item.id);
      if (idx >= 0) state.data.services[idx] = item;
      else state.data.services.push(item);

      $("adminServiceForm").classList.add("hidden");
      renderAdminServices();
      renderAll();
      showToast("সার্ভিস আপডেট হয়েছে। Save (KV) চাপুন।");
    });

    $("adminServiceList").addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-edit-srv]");
      if (editBtn) {
        const srv = state.data.services.find((s) => s.id === editBtn.getAttribute("data-edit-srv"));
        if (srv) openServiceEditor(srv);
        return;
      }
      const delBtn = e.target.closest("[data-del-srv]");
      if (delBtn) {
        const id = delBtn.getAttribute("data-del-srv");
        state.data.services = state.data.services.filter((s) => s.id !== id);
        renderAdminServices();
        renderAll();
        showToast("সার্ভিস মুছে ফেলা হয়েছে। Save (KV) চাপুন।");
      }
    });

    // Admin Settings
    $("adminSettingsForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const s = state.data.settings;
      s.brandName = $("setBrandName").value.trim() || "NextCraft Labs";
      s.logoUrl = $("setLogoUrl").value.trim() || "/logo.png";
      s.heroTag = { bn: $("setHeroTagBn").value.trim(), en: $("setHeroTagEn").value.trim() };
      s.heroTitle = { bn: $("setHeroTitleBn").value.trim(), en: $("setHeroTitleEn").value.trim() };
      s.heroDesc = { bn: $("setHeroDescBn").value.trim(), en: $("setHeroDescEn").value.trim() };
      s.whatsappNumber = $("setWhatsapp").value.trim();
      s.email = $("setEmail").value.trim();
      s.facebookUrl = $("setFacebook").value.trim();
      s.youtubeUrl = $("setYoutube").value.trim();
      s.githubUrl = $("setGithub").value.trim();
      s.location = { bn: $("setLocBn").value.trim(), en: $("setLocEn").value.trim() };
      renderAll();
      showToast("সেটিংস অ্যাপ্লাই হয়েছে। স্থায়ী করতে উপরে Save (KV) চাপুন।");
    });

    // Admin Inbox
    $("refreshInboxBtn").addEventListener("click", loadAdminInbox);
    $("inboxFilterBar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ltype]");
      if (!btn) return;
      state.inboxFilter = btn.getAttribute("data-ltype");
      $("inboxFilterBar").querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === btn));
      renderAdminInbox();
    });

    $("adminInboxList").addEventListener("click", async (e) => {
      const delBtn = e.target.closest("[data-del-lead]");
      if (!delBtn) return;
      const id = delBtn.getAttribute("data-del-lead");
      try {
        const res = await fetch("/api/admin/leads", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${state.adminToken}`
          },
          body: JSON.stringify({ id })
        });
        const json = await res.json();
        if (res.ok && json.ok) {
          state.leads = json.leads || [];
          $("adminInboxCount").textContent = String(state.leads.length);
          renderAdminInbox();
          showToast("বার্তা মুছে ফেলা হয়েছে।");
        }
      } catch {
        showToast("মুছে ফেলা যায়নি।");
      }
    });

    $("clearInboxBtn").addEventListener("click", async () => {
      if (!confirm("সব ইনবক্স বার্তা স্থায়ীভাবে মুছে ফেলবেন?")) return;
      try {
        const res = await fetch("/api/admin/leads", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${state.adminToken}`
          },
          body: JSON.stringify({ clearAll: true })
        });
        const json = await res.json();
        if (res.ok && json.ok) {
          state.leads = [];
          $("adminInboxCount").textContent = "0";
          renderAdminInbox();
          showToast("ইনবক্স খালি করা হয়েছে।");
        }
      } catch {
        showToast("ইনবক্স খালি করা যায়নি।");
      }
    });

    // Hash #admin listener
    window.addEventListener("hashchange", () => {
      if (window.location.hash === "#admin") openAdminModal();
    });
  }

  function collectAdminPollOptions() {
    const existingMap = new Map((state.data.poll?.options || []).map((o) => [o.id, o.votes || 0]));
    const rows = Array.from($("adminPollOptions").querySelectorAll(".poll-edit-row"));
    return rows.map((row, idx) => {
      const id = row.getAttribute("data-opt-id") || `opt_${idx + 1}`;
      const bn = row.querySelector(".poll-opt-bn").value.trim();
      const en = row.querySelector(".poll-opt-en").value.trim() || bn;
      return {
        id,
        label: { bn, en },
        votes: existingMap.get(id) || 0
      };
    });
  }

  function init() {
    applyTheme();
    renderAll();
    bindEvents();
    loadRemoteData();
    if (window.location.hash === "#admin") {
      openAdminModal();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
