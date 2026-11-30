/* =========================================================
   EAGLE1 TRUCKING  |  main.js
   The things you may edit are at the top:
     1. SITE          contact details
     2. IMAGES        every picture on the website
     3. COUNTRIES     the scrolling flag bar in the hero
     4. TESTIMONIALS  client quotes (leave empty to hide)
   Everything below the "DO NOT EDIT" line makes the page work.
   ========================================================= */

/* ---------- 1. SITE SETTINGS ---------- */
const SITE = {
  companyName: "Eagle1 Trucking",
  legalName:   "Eagle1 Trucking (Pty) Ltd",
  director:    "Rajesh Dhoodnath",
  regNumber:   "2025 / 435664 / 07",

  phone: "+27 67 263 8447",   // leave "" to hide
  cell:  "+27 67 263 8447",   // hidden automatically if same as phone
  whatsapp: "+27672638447",   // leave "" to hide the WhatsApp button

  email:   "info@eagle1trucking.co.za",
  website: "www.eagle1trucking.co.za",
  address: "14 Penguin Street\nKharwastan, Durban\nKwaZulu-Natal, 4001\nSouth Africa",

  // Email opened by the "Request a quote" buttons
  quoteSubject: "Transport quote request",
  quoteBody:
    "Hello Eagle1 Trucking,\n\nI would like a quote for:\n\n" +
    "Cargo type:\nQuantity:\nLoading point:\nDestination:\nPreferred vehicle:\nRequired dates:\nSpecial conditions:\n\n" +
    "Company name:\nContact person:\nContact number:\n"
};

/* ---------- 2. IMAGES ----------
   "name": ["file path", "description for screen readers"]
   To use a real photo: put it in the images folder and change the path,
   for example "images/hero.jpg". The page itself never needs editing. */
const IMAGES = {
  "logo":        ["images/logo/logo.png",       "Eagle1 Trucking"],
  "logo-white":  ["images/logo/logo-white.png", "Eagle1 Trucking"],

  "hero":        ["images/img/hero-desktop.webp", "Eagle1 truck driving past port cranes and container stacks at dusk"],
  "hero-mobile": ["images/img/hero-mobile.webp",  "Eagle1 truck on the road, tall portrait view for phones"],
  "about":       ["images/about.svg",    "Eagle1 truck leaving a depot warehouse"],
  "priorities":  ["images/priorities.svg","Trucks matched to loads at a distribution depot"],
  "flow":        ["images/flow.svg",     "Cargo moving from shipper, through Eagle1, to its destination"],
  "why":         ["images/why.svg",      "Loaded truck on the road at sunrise"],
  "journey":     ["images/journey.svg",  "Road with milestones from enquiry to delivery"],
  "coverage":    ["images/coverage.svg", "Network map linking Durban to eight regional countries"],
  "promise":     ["images/promise.svg",  "Eagle1 truck driving through the night"],

  "sector-traders":        ["images/sector-traders.webp",        "Container ship and port crane"],
  "sector-mining":         ["images/sector-mining.webp",         "Tipper truck loaded with coal at a mine"],
  "sector-agri":           ["images/sector-agri.webp",           "Tipper truck carrying grain past silos"],
  "sector-manufacturing":  ["images/sector-manufacturing.webp",  "Truck collecting goods from a factory"],
  "sector-distribution":   ["images/sector-distribution.webp",   "Truck at a distribution warehouse"],
  "sector-port":           ["images/sector-port.webp",           "Truck among containers and cranes at the port"],
  "sector-project":        ["images/sector-project.webp",        "Low-loader carrying heavy machinery"],
  "sector-commercial":     ["images/sector-commercial.webp",     "Delivery truck in the city"],

  "svc-freight":     ["images/svc-freight.webp",     "Freight truck on the highway"],
  "svc-bulk":        ["images/svc-bulk.webp",        "Tipper truck loaded with bulk grain"],
  "svc-crossborder": ["images/svc-crossborder.webp", "Truck approaching a border post"],
  "svc-matching":    ["images/svc-matching.webp",    "Different truck types ready for loading"],
  "svc-tracking":    ["images/svc-tracking.svg",    "Shipment route with location pins on a phone"],
  "svc-documents":   ["images/svc-documents.svg",   "Waybill checklist with approval tick"]
};

/* ---------- 3. COUNTRIES ----------
   The scrolling flag bar at the bottom of the hero.
   One line per country: { name, flag, alt }.
   To add a country: save its flag SVG in images/flags/ and add a line.
   To remove one: delete its line. The bar rebuilds itself automatically. */
const COUNTRIES = [
  { name: "South Africa", flag: "images/flags/za.svg", alt: "Flag of South Africa" },
  { name: "Lesotho",      flag: "images/flags/ls.svg", alt: "Flag of Lesotho" },
  { name: "Eswatini",     flag: "images/flags/sz.svg", alt: "Flag of Eswatini" },
  { name: "Botswana",     flag: "images/flags/bw.svg", alt: "Flag of Botswana" },
  { name: "Namibia",      flag: "images/flags/na.svg", alt: "Flag of Namibia" },
  { name: "Mozambique",   flag: "images/flags/mz.svg", alt: "Flag of Mozambique" },
  { name: "Zimbabwe",     flag: "images/flags/zw.svg", alt: "Flag of Zimbabwe" },
  { name: "Zambia",       flag: "images/flags/zm.svg", alt: "Flag of Zambia" }
];

/* ---------- 4. TESTIMONIALS ----------
   Add one block per quote. While the list is empty the section stays hidden.
   Example:
   { quote: "They found us a truck within hours.", name: "Client Name", company: "Company / Sector" }, */
const TESTIMONIALS = [
];

/* ================= DO NOT EDIT BELOW THIS LINE ================= */

const digits = (s) => s.replace(/[^\d+]/g, "");
const hrefFor = {
  phone:    () => "tel:" + digits(SITE.phone),
  cell:     () => "tel:" + digits(SITE.cell),
  whatsapp: () => "https://wa.me/" + digits(SITE.whatsapp).replace("+", ""),
  email:    () => "mailto:" + SITE.email,
  website:  () => "https://" + SITE.website.replace(/^https?:\/\//, ""),
  quote:    () => "mailto:" + SITE.email + "?subject=" + encodeURIComponent(SITE.quoteSubject) + "&body=" + encodeURIComponent(SITE.quoteBody)
};

function applySettings() {
  if (SITE.cell && SITE.cell === SITE.phone) SITE.cell = "";
  document.querySelectorAll("[data-site]").forEach((el) => { if (SITE[el.dataset.site]) el.textContent = SITE[el.dataset.site]; });
  document.querySelectorAll("[data-site-href]").forEach((el) => {
    const key = el.dataset.siteHref;
    if (key === "quote" || SITE[key]) { el.href = hrefFor[key](); el.hidden = false; }
  });
  document.querySelectorAll("[data-hide-if-empty]").forEach((el) => { el.hidden = !SITE[el.dataset.hideIfEmpty]; });
  document.title = SITE.companyName + " | Freight Transport & Commodity Logistics, Durban";
}

function applyImages() {
  // <source data-img-src="name"> inside a <picture> gets its srcset from IMAGES.
  document.querySelectorAll("source[data-img-src]").forEach((s) => {
    const item = IMAGES[s.dataset.imgSrc];
    if (item) s.srcset = item[0];
    else console.warn("No image named", s.dataset.imgSrc, "in IMAGES");
  });
  document.querySelectorAll("img[data-img]").forEach((img) => {
    const item = IMAGES[img.dataset.img];
    if (!item) { console.warn("No image named", img.dataset.img, "in IMAGES"); return; }
    img.src = item[0];
    img.alt = img.dataset.img.startsWith("logo") ? item[1] : item[1];
    if (!img.fetchPriority || img.fetchPriority === "auto") img.loading = "lazy";
    if (img.dataset.img.startsWith("logo")) img.loading = "eager";
    img.decoding = "async";
  });
}

function renderFlags() {
  const track = document.querySelector("[data-flag-track]");
  const bar = document.querySelector(".flag-bar");
  if (!track || !bar || !COUNTRIES.length) return;

  // One clean set of items (reused for the loop, the static row and screen readers).
  const makeSet = () => {
    const frag = document.createDocumentFragment();
    COUNTRIES.forEach((c) => {
      const li = document.createElement("li");
      li.className = "flag-item";
      const img = document.createElement("img");
      img.src = c.flag;
      img.alt = c.alt;
      img.width = 30; img.height = 23;
      img.loading = "eager";
      img.decoding = "async";
      const span = document.createElement("span");
      span.textContent = c.name;
      li.append(img, span);
      frag.append(li);
    });
    return frag;
  };

  // Two identical, aria-hidden visual groups for the moving loop. Each group
  // repeats the set so it is always wider than the screen (no empty gap on
  // wide monitors). Identical halves make translateX(-50%) loop with no jump.
  const buildGroup = () => {
    const ul = document.createElement("ul");
    ul.className = "flag-group";
    ul.setAttribute("aria-hidden", "true");
    ul.append(makeSet(), makeSet());
    return ul;
  };
  track.append(buildGroup(), buildGroup());

  // A single static set, shown only when the visitor asks for reduced motion.
  const still = document.createElement("ul");
  still.className = "flag-static";
  still.setAttribute("aria-hidden", "true");
  still.append(makeSet());
  bar.append(still);

  // The list is exposed to screen readers once, here, not twice.
  const sr = document.createElement("ul");
  sr.className = "sr-only";
  COUNTRIES.forEach((c) => {
    const li = document.createElement("li");
    li.textContent = c.name;
    sr.append(li);
  });
  bar.append(sr);
}

function renderTestimonials() {
  const box = document.getElementById("testimonials");
  if (!box || !TESTIMONIALS.length) return;
  const list = box.querySelector(".quotes");
  TESTIMONIALS.forEach((t) => {
    const q = document.createElement("blockquote");
    const p = document.createElement("p"); p.textContent = "\u201C" + t.quote + "\u201D";
    const c = document.createElement("cite"); c.textContent = t.name + (t.company ? ", " + t.company : "");
    q.append(p, c); list.append(q);
  });
  box.hidden = false;
}

function setupMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;
  const setOpen = (open) => { toggle.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  window.matchMedia("(min-width: 900px)").addEventListener("change", () => setOpen(false));
}

function setupActiveLink() {
  const links = [...document.querySelectorAll('.site-nav a[href^="#"]:not(.btn)')];
  if (!("IntersectionObserver" in window) || !links.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) links.forEach((a) => a.setAttribute("aria-current", String(a.hash === "#" + en.target.id))); });
  }, { rootMargin: "-40% 0px -55% 0px" });
  links.forEach((a) => { const s = document.querySelector(a.hash); if (s) obs.observe(s); });
}

document.addEventListener("DOMContentLoaded", () => {
  applySettings(); applyImages(); renderFlags(); renderTestimonials(); setupMenu(); setupActiveLink();
  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
});
