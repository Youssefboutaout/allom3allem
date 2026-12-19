"use strict";

const STORAGE_KEYS = {
  workers: "allom3allem_workers_v1",
  requests: "allom3allem_requests_v1",
  lang: "allom3allem_lang_v1"
};

const MOROCCAN_PHONE_REGEX = /^212[5-7]\d{8}$/;

const I18N = {
  fr: {
    dir: "ltr",
    demoBanner: "Mode Démo : Les profils, numéros et avis affichés sont des données fictives stockées localement.",
    myRequests: "Mes demandes",
    joinBtn: "Devenir M3allem",
    heroTitleStart: "Trouvez un",
    heroTitleEnd: "de confiance en quelques minutes.",
    heroSubtitle: "Plombiers, menuisiers, électriciens et techniciens à Kénitra — contact direct WhatsApp, sans intermédiaire.",
    searchLabel: "Rechercher un artisan",
    searchPlaceholder: "Rechercher par nom, métier ou quartier...",
    neighborhoodLabel: "Filtrer par quartier",
    allNeighborhoods: "Tous les quartiers",
    catAll: "Tous les métiers",
    catPlumber: "Plombier",
    catCarpenter: "Menuisier",
    catElectrician: "Électricien",
    catPainter: "Peintre",
    catAC: "Clim & Électroménager",
    availableArtisans: "Artisans disponibles",
    artisansFound: (n) => `${n} artisan(s) trouvé(s)`,
    noArtisans: "Aucun artisan ne correspond à votre recherche.",
    verified: "✔ Vérifié",
    yearsExp: (n) => `${n} ans`,
    requestServiceBtn: "Demander un service",
    requestTitle: (name) => `Contacter ${name}`,
    labelYourName: "Votre nom",
    labelAddress: "Quartier / Adresse",
    labelProblem: "Décrivez le problème",
    sendWhatsappBtn: "Enregistrer & Envoyer sur WhatsApp",
    joinTitle: "Inscription M3allem",
    joinSubtitle: "Créez votre profil pour recevoir des demandes locales directes.",
    labelFullName: "Nom complet",
    labelTrade: "Métier",
    labelNeighborhood: "Quartier",
    labelWhatsapp: "Numéro WhatsApp (format Maroc : 2126XXXXXXXX)",
    labelExperience: "Années d'expérience",
    labelBio: "Courte description",
    publishProfileBtn: "Publier le profil",
    myRequestsTitle: "Mes demandes de service",
    noRequests: "Vous n'avez envoyé aucune demande pour le moment.",
    footerCredit: "Développé par Youssef Boutaout.",
    errInvalidPhone: "Format WhatsApp invalide. Utilisez 212 suivi de 9 chiffres (ex: 212612345678).",
    errRequiredFields: "Veuillez remplir tous les champs correctement."
  },
  en: {
    dir: "ltr",
    demoBanner: "Demo Mode: Profiles, phone numbers, and ratings shown here are sample data stored locally in your browser.",
    myRequests: "My Requests",
    joinBtn: "Join as a M3allem",
    heroTitleStart: "Find a trusted",
    heroTitleEnd: "in minutes.",
    heroSubtitle: "Verified plumbers, carpenters, electricians, and technicians in Kénitra — direct WhatsApp contact, zero hassle.",
    searchLabel: "Search artisans",
    searchPlaceholder: "Search by name, skill, or neighborhood...",
    neighborhoodLabel: "Filter by neighborhood",
    allNeighborhoods: "All Neighborhoods",
    catAll: "All Trades",
    catPlumber: "Plumber",
    catCarpenter: "Carpenter",
    catElectrician: "Electrician",
    catPainter: "Painter",
    catAC: "AC & Appliances",
    availableArtisans: "Available Artisans",
    artisansFound: (n) => `${n} artisan(s) found`,
    noArtisans: "No artisans match your search right now.",
    verified: "✔ Verified",
    yearsExp: (n) => `${n} yrs`,
    requestServiceBtn: "Request Service",
    requestTitle: (name) => `Request ${name}`,
    labelYourName: "Your Name",
    labelAddress: "Neighborhood / Address",
    labelProblem: "Describe the problem",
    sendWhatsappBtn: "Save & Send via WhatsApp",
    joinTitle: "Register as a M3allem",
    joinSubtitle: "Create your profile to receive direct local service requests.",
    labelFullName: "Full Name",
    labelTrade: "Trade",
    labelNeighborhood: "Neighborhood",
    labelWhatsapp: "WhatsApp Number (Morocco format: 2126XXXXXXXX)",
    labelExperience: "Years of Experience",
    labelBio: "Short Bio",
    publishProfileBtn: "Publish Profile",
    myRequestsTitle: "My Service Requests",
    noRequests: "You haven't sent any service requests yet.",
    footerCredit: "Built by Youssef Boutaout.",
    errInvalidPhone: "Invalid WhatsApp number. Use 212 followed by 9 digits (e.g. 212612345678).",
    errRequiredFields: "Please fill in all fields accurately."
  },
  ar: {
    dir: "rtl",
    demoBanner: "وضع تجريبي: الملفات والأرقام والتقييمات المعروضة هي بيانات تجريبية محفوظة في متصفحك فقط.",
    myRequests: "طلباتي",
    joinBtn: "انضم كمعلم",
    heroTitleStart: "ابحث عن",
    heroTitleEnd: "موثوق في دقائق.",
    heroSubtitle: "سباكون، نجارون، كهربائيون وتقنيون في القنيطرة — تواصل مباشر عبر واتساب بدون وسطاء.",
    searchLabel: "ابحث عن معلم",
    searchPlaceholder: "ابحث بالاسم، الحرفة أو الحي...",
    neighborhoodLabel: "تصفية حسب الحي",
    allNeighborhoods: "كل الأحياء",
    catAll: "كل الحرف",
    catPlumber: "سباك",
    catCarpenter: "نجار",
    catElectrician: "كهربائي",
    catPainter: "صباغ",
    catAC: "تكييف وأجهزة منزلية",
    availableArtisans: "الحرفيون المتاحون",
    artisansFound: (n) => `تم العثور على ${n} حرفي`,
    noArtisans: "لا يوجد حرفيون مطابقون لبحثك حالياً.",
    verified: "✔ موثق",
    yearsExp: (n) => `${n} سنوات`,
    requestServiceBtn: "طلب خدمة",
    requestTitle: (name) => `طلب خدمة من ${name}`,
    labelYourName: "اسمك",
    labelAddress: "الحي / العنوان",
    labelProblem: "اشرح المشكلة",
    sendWhatsappBtn: "حفظ وإرسال عبر واتساب",
    joinTitle: "التسجيل كمعلم",
    joinSubtitle: "أنشئ ملفك الشخصي لاستقبال طلبات محلية مباشرة.",
    labelFullName: "الاسم الكامل",
    labelTrade: "الحرفة",
    labelNeighborhood: "الحي",
    labelWhatsapp: "رقم الواتساب (صيغة المغرب: 2126XXXXXXXX)",
    labelExperience: "سنوات الخبرة",
    labelBio: "نبذة قصيرة",
    publishProfileBtn: "نشر الملف",
    myRequestsTitle: "طلبات الخدمة الخاصة بي",
    noRequests: "لم ترسل أي طلب خدمة بعد.",
    footerCredit: "تطوير يوسف بوتاوت.",
    errInvalidPhone: "رقم واتساب غير صالح. استعمل 212 متبوعة بـ 9 أرقام (مثال: 212612345678).",
    errRequiredFields: "يرجى ملء جميع الحقول بشكل صحيح."
  }
};

const CATEGORY_TO_KEY = {
  Plumber: "catPlumber",
  Carpenter: "catCarpenter",
  Electrician: "catElectrician",
  Painter: "catPainter",
  "AC & Appliances": "catAC"
};

const DEFAULT_WORKERS = [
  {
    id: "demo-1",
    name: "M3allem Rachid",
    category: "Plumber",
    neighborhood: "Ville Haute",
    experience: 11,
    rating: 4.9,
    verified: true,
    whatsapp: "212600000001",
    bio: "Emergency pipe leaks, water heater installation, and full bathroom plumbing."
  },
  {
    id: "demo-2",
    name: "M3allem Khalid",
    category: "Carpenter",
    neighborhood: "Maamora",
    experience: 14,
    rating: 4.8,
    verified: true,
    whatsapp: "212600000002",
    bio: "Custom MDF cabinets, wooden doors, kitchen fittings, and furniture repair."
  },
  {
    id: "demo-3",
    name: "M3allem Yassine",
    category: "Electrician",
    neighborhood: "Saknia",
    experience: 7,
    rating: 4.7,
    verified: true,
    whatsapp: "212600000003",
    bio: "Circuit breakers, lighting installation, and home electrical troubleshooting."
  },
  {
    id: "demo-4",
    name: "M3allem Omar",
    category: "AC & Appliances",
    neighborhood: "Mehdia",
    experience: 9,
    rating: 4.8,
    verified: true,
    whatsapp: "212600000004",
    bio: "AC maintenance, gas refill, washing machine and refrigerator repairs."
  },
  {
    id: "demo-5",
    name: "M3allem Brahim",
    category: "Painter",
    neighborhood: "Bir Rami",
    experience: 10,
    rating: 4.6,
    verified: false,
    whatsapp: "212600000005",
    bio: "Interior & exterior painting, decorative finishes, and damp wall treatment."
  }
];

function safeGetStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode errors gracefully
  }
}

function generateId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

let currentLang = safeGetStorage(STORAGE_KEYS.lang, "fr");
if (!I18N[currentLang]) currentLang = "fr";

let workers = safeGetStorage(STORAGE_KEYS.workers, DEFAULT_WORKERS);
if (!Array.isArray(workers)) workers = DEFAULT_WORKERS;

let requests = safeGetStorage(STORAGE_KEYS.requests, []);
if (!Array.isArray(requests)) requests = [];

let activeCategory = "all";
let lastFocusedElement = null;

const workersGrid = document.getElementById("workersGrid");
const resultsCount = document.getElementById("resultsCount");
const searchInput = document.getElementById("searchInput");
const neighborhoodFilter = document.getElementById("neighborhoodFilter");
const categoryFilters = document.getElementById("categoryFilters");
const requestCountEl = document.getElementById("requestCount");
const requestsListEl = document.getElementById("requestsList");
const reqErrorEl = document.getElementById("reqError");
const joinErrorEl = document.getElementById("joinError");

function t(key, arg) {
  const dict = I18N[currentLang] || I18N.fr;
  const val = dict[key];
  return typeof val === "function" ? val(arg) : val || key;
}

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  safeSetStorage(STORAGE_KEYS.lang, lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = I18N[lang].dir;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    el.placeholder = t(key);
  });

  renderWorkers();
  renderRequests();
}

function renderWorkers() {
  const query = searchInput.value.trim().toLowerCase();
  const neighborhood = neighborhoodFilter.value;

  const filtered = workers.filter((w) => {
    const matchesCat = activeCategory === "all" || w.category === activeCategory;
    const matchesHood = neighborhood === "all" || w.neighborhood === neighborhood;
    const matchesQuery =
      w.name.toLowerCase().includes(query) ||
      w.category.toLowerCase().includes(query) ||
      w.neighborhood.toLowerCase().includes(query) ||
      w.bio.toLowerCase().includes(query);
    return matchesCat && matchesHood && matchesQuery;
  });

  resultsCount.textContent = t("artisansFound", filtered.length);
  workersGrid.replaceChildren();

  if (filtered.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "muted";
    emptyMsg.textContent = t("noArtisans");
    workersGrid.appendChild(emptyMsg);
    return;
  }

  const fragment = document.createDocumentFragment();

  filtered.forEach((w) => {
    const card = document.createElement("article");
    card.className = "card";

    const contentWrap = document.createElement("div");

    const top = document.createElement("div");
    top.className = "card-top";

    const titleWrap = document.createElement("div");
    const nameEl = document.createElement("h3");
    nameEl.textContent = w.name;

    const badgeEl = document.createElement("span");
    badgeEl.className = "badge";
    badgeEl.textContent = t(CATEGORY_TO_KEY[w.category] || w.category);

    titleWrap.append(nameEl, badgeEl);
    top.appendChild(titleWrap);

    if (w.verified) {
      const verifiedEl = document.createElement("span");
      verifiedEl.className = "verified";
      verifiedEl.textContent = t("verified");
      top.appendChild(verifiedEl);
    }

    const meta = document.createElement("div");
    meta.className = "card-meta";

    const hoodSpan = document.createElement("span");
    hoodSpan.textContent = `📍 ${w.neighborhood}`;

    const ratingSpan = document.createElement("span");
    ratingSpan.textContent = `⭐ ${w.rating}`;

    const expSpan = document.createElement("span");
    expSpan.textContent = `🛠 ${t("yearsExp", w.experience)}`;

    meta.append(hoodSpan, ratingSpan, expSpan);

    const bioEl = document.createElement("p");
    bioEl.className = "card-bio";
    bioEl.textContent = w.bio;

    contentWrap.append(top, meta, bioEl);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-primary full-width";
    btn.dataset.workerId = String(w.id);
    btn.textContent = t("requestServiceBtn");

    card.append(contentWrap, btn);
    fragment.appendChild(card);
  });

  workersGrid.appendChild(fragment);
}

function renderRequests() {
  requestCountEl.textContent = String(requests.length);
  requestsListEl.replaceChildren();

  if (requests.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "muted";
    emptyMsg.textContent = t("noRequests");
    requestsListEl.appendChild(emptyMsg);
    return;
  }

  const fragment = document.createDocumentFragment();

  requests
    .slice()
    .reverse()
    .forEach((r) => {
      const item = document.createElement("div");
      item.className = "request-item";

      const workerName = document.createElement("strong");
      workerName.textContent = r.workerName;

      const badge = document.createElement("span");
      badge.className = "badge";
      badge.style.marginInlineStart = "0.4rem";
      badge.textContent = t(CATEGORY_TO_KEY[r.category] || r.category);

      const problem = document.createElement("p");
      problem.className = "muted request-problem";
      problem.textContent = r.problem;

      const meta = document.createElement("small");
      meta.className = "muted";
      meta.textContent = `📍 ${r.address} • ${r.date}`;

      item.append(workerName, badge, problem, meta);
      fragment.appendChild(item);
    });

  requestsListEl.appendChild(fragment);
}

function openOverlay(overlayId) {
  lastFocusedElement = document.activeElement;
  const overlay = document.getElementById(overlayId);
  if (!overlay) return;
  overlay.classList.remove("hidden");
  const focusable = overlay.querySelector("input, select, textarea, button");
  if (focusable) focusable.focus();
}

function closeOverlay(overlayId) {
  const overlay = document.getElementById(overlayId);
  if (!overlay) return;
  overlay.classList.add("hidden");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function openRequestModal(workerId) {
  const worker = workers.find((w) => String(w.id) === String(workerId));
  if (!worker) return;

  reqErrorEl.classList.add("hidden");
  document.getElementById("reqWorkerId").value = String(worker.id);
  document.getElementById("modalWorkerName").textContent = t("requestTitle", worker.name);
  document.getElementById("modalWorkerMeta").textContent = `${t(CATEGORY_TO_KEY[worker.category] || worker.category)} • ${worker.neighborhood}`;
  openOverlay("requestModal");
}

// Event Delegation for Worker Cards
workersGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-worker-id]");
  if (!btn) return;
  openRequestModal(btn.dataset.workerId);
});

// Service Request Form
document.getElementById("serviceRequestForm").addEventListener("submit", (e) => {
  e.preventDefault();
  reqErrorEl.classList.add("hidden");

  const workerId = document.getElementById("reqWorkerId").value;
  const worker = workers.find((w) => String(w.id) === String(workerId));
  if (!worker) return;

  const clientName = document.getElementById("reqClientName").value.trim();
  const address = document.getElementById("reqAddress").value.trim();
  const problem = document.getElementById("reqProblem").value.trim();

  if (clientName.length < 2 || address.length < 3 || problem.length < 5) {
    reqErrorEl.textContent = t("errRequiredFields");
    reqErrorEl.classList.remove("hidden");
    return;
  }

  const newReq = {
    id: generateId(),
    workerName: worker.name,
    category: worker.category,
    clientName,
    address,
    problem,
    date: new Date().toLocaleDateString()
  };

  requests.push(newReq);
  safeSetStorage(STORAGE_KEYS.requests, requests);
  renderRequests();

  const msg = encodeURIComponent(
    `Salam ${worker.name}, AlloM3allem:\nName: ${clientName}\nLocation: ${address}\nIssue: ${problem}`
  );
  window.open(`https://wa.me/${worker.whatsapp}?text=${msg}`, "_blank", "noopener,noreferrer");

  e.target.reset();
  closeOverlay("requestModal");
});

// Join as M3allem Form
document.getElementById("joinForm").addEventListener("submit", (e) => {
  e.preventDefault();
  joinErrorEl.classList.add("hidden");

  const name = document.getElementById("joinName").value.trim();
  const category = document.getElementById("joinCategory").value;
  const neighborhood = document.getElementById("joinNeighborhood").value;
  const whatsapp = document.getElementById("joinWhatsapp").value.replace(/\s+/g, "");
  const experience = Number(document.getElementById("joinExp").value);
  const bio = document.getElementById("joinBio").value.trim();

  if (!MOROCCAN_PHONE_REGEX.test(whatsapp)) {
    joinErrorEl.textContent = t("errInvalidPhone");
    joinErrorEl.classList.remove("hidden");
    return;
  }

  if (name.length < 3 || bio.length < 10 || !Number.isFinite(experience) || experience < 1 || experience > 50) {
    joinErrorEl.textContent = t("errRequiredFields");
    joinErrorEl.classList.remove("hidden");
    return;
  }

  const newWorker = {
    id: generateId(),
    name,
    category,
    neighborhood,
    whatsapp,
    experience,
    rating: 5.0,
    verified: false,
    bio
  };

  workers.unshift(newWorker);
  safeSetStorage(STORAGE_KEYS.workers, workers);
  renderWorkers();

  e.target.reset();
  closeOverlay("joinModal");
});

// Filters & Language Switcher
searchInput.addEventListener("input", renderWorkers);
neighborhoodFilter.addEventListener("change", renderWorkers);

categoryFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-btn");
  if (!btn) return;
  document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.category;
  renderWorkers();
});

document.querySelector(".lang-switcher").addEventListener("click", (e) => {
  const btn = e.target.closest(".lang-btn");
  if (!btn) return;
  applyLanguage(btn.dataset.lang);
});

// Modal & Drawer Triggers
document.getElementById("openJoinBtn").addEventListener("click", () => {
  joinErrorEl.classList.add("hidden");
  openOverlay("joinModal");
});

document.getElementById("openRequestsBtn").addEventListener("click", () => {
  openOverlay("requestsDrawer");
});

document.querySelectorAll(".close-btn").forEach((btn) => {
  btn.addEventListener("click", () => closeOverlay(btn.dataset.close));
});

// Close on Backdrop Click
["requestModal", "joinModal", "requestsDrawer"].forEach((id) => {
  const overlay = document.getElementById(id);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeOverlay(id);
  });
});

// Close on Escape Key
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  ["requestModal", "joinModal", "requestsDrawer"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el.classList.contains("hidden")) closeOverlay(id);
  });
});

// Initial Render
applyLanguage(currentLang);