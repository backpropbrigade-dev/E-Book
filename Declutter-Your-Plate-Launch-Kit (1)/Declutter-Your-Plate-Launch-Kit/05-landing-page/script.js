/* =====================================================================
   DECLUTTER YOUR PLATE: SETTINGS
   This is the ONLY part you need to edit. Change the values between
   the quotes, save the file, and re-upload the folder to Netlify.
   ===================================================================== */
const SETTINGS = {
  // 1) YOUR CHECKOUT LINKS  <<< PASTE YOUR REAL LINK HERE >>>
  //    Gumroad example: "https://yourname.gumroad.com/l/declutter-your-plate"
  //    While this still says PASTE..., the page runs in "preview mode": buy buttons
  //    show a setup notice instead of going anywhere.
  //    Leave INR empty ("") if you only sell in dollars; the currency switch then stays hidden.
  CHECKOUT_URL_USD: "PASTE-YOUR-CHECKOUT-LINK-HERE",
  CHECKOUT_URL_INR: "",

  // 2) PRICES shown on the page. They MUST match what your checkout charges.
  PRICE_USD: 19,
  PRICE_INR: 499,

  // 3) LAUNCH PRICE (optional). Shown until the end of LAUNCH_ENDS (visitor's local time),
  //    then the page switches to the regular price by itself.
  //    You must ALSO change the price in Gumroad on that day. Set LAUNCH_ENDS: "" to turn it off.
  LAUNCH_PRICE_USD: 14,
  LAUNCH_PRICE_INR: 349,
  LAUNCH_ENDS: "2026-12-14",        // YYYY-MM-DD, the last day of the launch price

  // 4) YOUR DETAILS
  CONTACT_EMAIL: "hello@example.com",
  OWNER_NAME: "[Your name or business name]",
  REFUND_DAYS: 14,                  // must match the FAQ, refund.html and Gumroad

  // 5) ABOUT THE AUTHOR (optional). The section stays hidden until AUTHOR_BIO is filled in.
  //    Write only true things about yourself. AUTHOR_PHOTO is a file in the images folder, e.g. "images/me.jpg".
  AUTHOR_NAME: "",
  AUTHOR_BIO: "",
  AUTHOR_PHOTO: "",

  // 6) BONUSES. Switch one to true ONLY when the file exists and is attached to your Gumroad product.
  //    The bonus section stays hidden while all three are false.
  BONUSES_READY: {
    printablePack: false,   // "A4 Printable Pack"
    swapGuide: false,       // "Global Supermarket Swap Guide"
    cheatSheet: false       // "Fridge Cheat Sheet"
  },

  // 7) EMAIL SIGN-UP (free starter kit). Paste the form "action" URL from your email
  //    platform's HTML embed code. Then check the field names below against that embed code.
  //    Once your checkout link is set, the free-kit section hides itself while this is empty.
  NEWSLETTER_FORM_URL: "",
  NEWSLETTER_EMAIL_FIELD: "fields[email]",   // MailerLite: fields[email]  ·  Kit: email_address
  NEWSLETTER_NAME_FIELD: "fields[name]",     // MailerLite: fields[name]   ·  Kit: first_name
  NEWSLETTER_EXTRA_FIELDS: { "ml-submit": "1", "anticsrf": "true" }, // MailerLite's hidden fields. Kit: {}

  // 8) ANALYTICS (optional). Paste IDs to switch tracking on.
  GA4_ID: "",          // looks like "G-XXXXXXXXXX"
  META_PIXEL_ID: "",   // 15–16 digits
  REQUIRE_CONSENT: true, // ask before loading analytics (needed for EU/UK visitors). Leave true unless your lawyer says otherwise.

  // 9) Use Gumroad's pop-up checkout instead of going to the Gumroad page (true/false).
  //    Note: Gumroad's script adds its own button styling. Test it before going live.
  GUMROAD_OVERLAY: false
};

/* =====================================================================
   You don't need to edit anything below this line.
   ===================================================================== */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const store = {
    get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage blocked: ignore */ } }
  };
  const isPlaceholder = (u) => !u || /PASTE|YOUR-|example\.com/i.test(u);
  const PREVIEW = isPlaceholder(SETTINGS.CHECKOUT_URL_USD);
  const hasINR = !isPlaceholder(SETTINGS.CHECKOUT_URL_INR);
  const hasAnalytics = Boolean(SETTINGS.GA4_ID || SETTINGS.META_PIXEL_ID);

  /* ---------- Analytics (loads only when an ID is set, and after consent) ---------- */
  let analyticsLoaded = false;
  function loadAnalytics() {
    if (analyticsLoaded) return;
    analyticsLoaded = true;
    if (SETTINGS.GA4_ID) {
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(SETTINGS.GA4_ID);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", SETTINGS.GA4_ID);
    }
    if (SETTINGS.META_PIXEL_ID) {
      /* Standard Meta Pixel base code */
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
      document,"script","https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", SETTINGS.META_PIXEL_ID);
      window.fbq("track", "PageView");
    }
  }
  function track(name, params) {
    try {
      if (window.gtag) window.gtag("event", name, params || {});
      if (window.fbq) {
        // Gumroad already sends InitiateCheckout and Purchase to Meta from its own pages,
        // so the landing page sends a custom event here to avoid counting checkouts twice.
        if (name === "begin_checkout") window.fbq("trackCustom", "BuyButtonClick", params || {});
        else if (name === "generate_lead") window.fbq("track", "Lead");
        else window.fbq("trackCustom", name, params || {});
      }
    } catch (e) { /* never break the page for analytics */ }
  }

  function setupConsent() {
    const box = $("#consent"), settingsBtn = $("#cookie-settings");
    if (!hasAnalytics) return;
    if (!SETTINGS.REQUIRE_CONSENT) { loadAnalytics(); return; }
    if (settingsBtn) settingsBtn.hidden = false;
    const choice = store.get("dyp-consent");
    if (choice === "yes") loadAnalytics();
    else if (choice !== "no" && box) box.hidden = false;
    $$("[data-consent]", box || document).forEach(b => b.addEventListener("click", () => {
      const yes = b.dataset.consent === "yes";
      const wasLoaded = analyticsLoaded;
      store.set("dyp-consent", yes ? "yes" : "no");
      box.hidden = true;
      if (yes) loadAnalytics();
      else if (wasLoaded) window.location.reload(); // stop scripts that are already running
    }));
    if (settingsBtn) settingsBtn.addEventListener("click", () => {
      box.hidden = false;
      const first = box.querySelector("button"); if (first) first.focus();
    });
  }

  /* ---------- Currency & price ---------- */
  function launchEnd() {
    const v = SETTINGS.LAUNCH_ENDS;
    if (!v) return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) { console.warn("LAUNCH_ENDS should look like 2026-12-14. Launch price is switched off."); return null; }
    const end = new Date(v + "T23:59:59");
    return isNaN(end) ? null : end;
  }
  const END = launchEnd();
  function launchPrice(cur) {
    const regular = cur === "INR" ? SETTINGS.PRICE_INR : SETTINGS.PRICE_USD;
    const launch = cur === "INR" ? SETTINGS.LAUNCH_PRICE_INR : SETTINGS.LAUNCH_PRICE_USD;
    const on = Boolean(END && new Date() <= END && launch && launch < regular);
    return { regular, now: on ? launch : regular, on };
  }
  function fmt(cur, n) {
    return cur === "INR" ? "₹" + Number(n).toLocaleString("en-IN") : "$" + n;
  }
  function defaultCurrency() {
    const saved = store.get("dyp-currency");
    if (saved === "USD" || saved === "INR") return saved;
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (/Asia\/(Kolkata|Calcutta)/.test(tz)) return "INR";
    } catch (e) {}
    return "USD";
  }
  let currency = hasINR ? defaultCurrency() : "USD";

  function render() {
    const p = launchPrice(currency);
    $$("[data-price-now]").forEach(el => { el.textContent = fmt(currency, p.now); });
    const day = END ? END.toLocaleDateString("en-GB", { day: "numeric", month: "long" }) : "";
    $$("[data-price-was]").forEach(el => {
      el.textContent = p.on ? "Launch price until " + day + ", then " + fmt(currency, p.regular) : "";
    });
    $$("[data-launch-note]").forEach(el => {
      el.textContent = p.on ? "Launch price for early readers, until " + day + ". After that the price goes up to " + fmt(currency, p.regular) + "." : "";
      el.hidden = !p.on;
    });
    const url = currency === "INR" ? SETTINGS.CHECKOUT_URL_INR : SETTINGS.CHECKOUT_URL_USD;
    $$("[data-checkout]").forEach(a => {
      if (isPlaceholder(url)) { a.setAttribute("href", "#pricing"); a.dataset.placeholder = "1"; a.classList.remove("gumroad-button"); }
      else {
        a.setAttribute("href", url);
        delete a.dataset.placeholder;
        if (SETTINGS.GUMROAD_OVERLAY) a.classList.add("gumroad-button");
      }
    });
    $$("[data-currency]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.currency === currency)));
  }

  /* ---------- Static details and optional sections ---------- */
  function fillDetails() {
    const email = SETTINGS.CONTACT_EMAIL;
    $$("[data-contact-email]").forEach(el => { el.textContent = email; });
    if (!isPlaceholder(email)) $$("[data-contact-link]").forEach(a => a.setAttribute("href", "mailto:" + email));
    $$("[data-owner-name]").forEach(el => { el.textContent = SETTINGS.OWNER_NAME; });
    $$("[data-refund-days]").forEach(el => { el.textContent = SETTINGS.REFUND_DAYS; });
    $$("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });

    const sw = $(".currency-switch"); if (sw) sw.hidden = !hasINR;
    $$("[data-inr-faq]").forEach(el => { el.hidden = !hasINR; });

    // Bonuses: only the ones you've marked as ready
    const ready = Object.keys(SETTINGS.BONUSES_READY || {}).filter(k => SETTINGS.BONUSES_READY[k]);
    let shown = 0;
    $$("[data-bonus]").forEach(li => { const on = ready.includes(li.dataset.bonus); li.hidden = !on; if (on) shown++; });
    const bonusSection = $("#bonuses"); if (bonusSection) bonusSection.hidden = shown === 0;
    $$("[data-tools-line]").forEach(el => {
      el.textContent = shown ? "8 printable tools, plus " + shown + (shown === 1 ? " bonus" : " bonuses") : "8 printable tools";
    });

    // About the author
    const author = $("#author");
    if (author && SETTINGS.AUTHOR_BIO.trim()) {
      author.hidden = false;
      const name = SETTINGS.AUTHOR_NAME.trim();
      if (name) $("[data-author-name]", author).textContent = "About " + name;
      $("[data-author-bio]", author).textContent = SETTINGS.AUTHOR_BIO.trim();
      const img = $("[data-author-photo]", author);
      if (img && SETTINGS.AUTHOR_PHOTO) { img.src = SETTINGS.AUTHOR_PHOTO; img.alt = name ? "Photo of " + name : "Photo of the author"; img.hidden = false; }
    }

    // Free-kit section: hidden on the live site until an email platform is connected
    const lead = $("#free");
    if (lead && !PREVIEW && !SETTINGS.NEWSLETTER_FORM_URL) lead.hidden = true;
  }

  /* ---------- Recipe filters ---------- */
  function filterRecipes(filter) {
    let n = 0;
    $$("#recipe-grid .recipe").forEach(li => {
      const mins = Number(li.dataset.mins);
      const on = filter === "all" ? true : filter === "quick" ? mins <= 15 : li.dataset.type === filter;
      li.hidden = !on; if (on) n++;
    });
    const status = $("#recipe-count");
    if (status) status.textContent = "Showing " + n + (n === 1 ? " recipe" : " recipes");
  }

  /* ---------- Lead form ---------- */
  function setupLeadForm() {
    const form = $("#lead-form"), msg = $("#lead-msg"), emailEl = $("#lead-email"), nameEl = $("#lead-name");
    if (!form) return;
    const url = SETTINGS.NEWSLETTER_FORM_URL;
    if (url) {
      // Post to the email platform inside a hidden frame, so the visitor stays on your page.
      const frame = document.createElement("iframe");
      frame.name = "lead-target"; frame.title = "Sign-up"; frame.hidden = true; frame.tabIndex = -1;
      document.body.appendChild(frame);
      form.action = url; form.method = "post"; form.target = "lead-target";
      emailEl.name = SETTINGS.NEWSLETTER_EMAIL_FIELD || "email";
      nameEl.name = SETTINGS.NEWSLETTER_NAME_FIELD || "first_name";
      Object.entries(SETTINGS.NEWSLETTER_EXTRA_FIELDS || {}).forEach(([k, v]) => {
        const h = document.createElement("input"); h.type = "hidden"; h.name = k; h.value = v; form.appendChild(h);
      });
    }
    const say = (text, isError) => { msg.textContent = text; msg.classList.toggle("error", Boolean(isError)); };
    emailEl.addEventListener("input", () => { if (emailEl.getAttribute("aria-invalid")) { emailEl.removeAttribute("aria-invalid"); say(""); } });
    form.addEventListener("submit", (e) => {
      const email = emailEl.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        e.preventDefault();
        emailEl.setAttribute("aria-invalid", "true");
        say("Please enter a valid email address, like name@example.com.", true);
        emailEl.focus();
        return;
      }
      if (!url) {
        e.preventDefault();
        say("Preview only: connect your email platform in script.js (NEWSLETTER_FORM_URL) to collect sign-ups.");
        return;
      }
      track("generate_lead", { method: "starter_form" });
      const btn = form.querySelector("button[type=submit]");
      if (btn) btn.disabled = true;
      setTimeout(() => {
        say("Thanks! Check your inbox (and the Promotions or Spam folder) for the starter kit.");
        form.reset();
        if (btn) btn.disabled = false;
      }, 900);
    });
  }

  /* ---------- Setup notice (preview mode only) ---------- */
  function setupToast() {
    const toast = $("#setup-banner");
    if (!toast) return;
    toast.hidden = !PREVIEW;
    const close = $("[data-close-toast]", toast);
    if (close) close.addEventListener("click", () => { toast.hidden = true; });
  }

  /* ---------- Mobile menu ---------- */
  function setupMenu() {
    const btn = $("#menu-btn"), links = $("#nav-links");
    if (!btn || !links) return;
    const set = (open) => { btn.setAttribute("aria-expanded", String(open)); btn.textContent = open ? "Close" : "Menu"; };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    links.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { set(false); btn.focus(); } });
    document.addEventListener("click", (e) => { if (!e.target.closest(".nav")) set(false); });
    window.addEventListener("resize", () => { if (window.innerWidth > 760) set(false); });
  }

  /* ---------- Events ---------- */
  function bind() {
    $$("[data-currency]").forEach(b => b.addEventListener("click", () => {
      currency = b.dataset.currency; store.set("dyp-currency", currency); render();
      track("select_currency", { currency });
    }));
    $$(".chip").forEach(c => c.addEventListener("click", () => {
      $$(".chip").forEach(x => x.setAttribute("aria-pressed", "false"));
      c.setAttribute("aria-pressed", "true");
      filterRecipes(c.dataset.filter);
    }));
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-checkout]");
      if (!a) return;
      track("begin_checkout", { currency, value: launchPrice(currency).now, cta_location: a.dataset.cta || "unknown" });
      if (a.dataset.placeholder) {
        e.preventDefault();
        const toast = $("#setup-banner");
        if (toast) { toast.hidden = false; const c = $("[data-close-toast]", toast); if (c) c.focus({ preventScroll: true }); }
      }
    });
    // Mobile sticky buy bar: appears after the hero, hides near the pricing and final sections
    const bar = $("#buybar"), hero = $(".hero"), pricing = $("#pricing"), final = $("#buy");
    if (bar && hero && "IntersectionObserver" in window) {
      let heroVisible = true, endVisible = false;
      const link = bar.querySelector("a");
      const update = () => {
        const show = !heroVisible && !endVisible;
        bar.classList.toggle("show", show);
        bar.setAttribute("aria-hidden", String(!show));
        if (link) link.tabIndex = show ? 0 : -1;
      };
      new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; update(); }).observe(hero);
      const seen = new Map();
      const io = new IntersectionObserver((ens) => {
        ens.forEach(x => seen.set(x.target, x.isIntersecting));
        endVisible = Array.from(seen.values()).some(Boolean); update();
      });
      if (pricing) io.observe(pricing);
      if (final) io.observe(final);
    }
  }

  function loadGumroadOverlay() {
    if (!SETTINGS.GUMROAD_OVERLAY || PREVIEW) return;
    const s = document.createElement("script");
    s.src = "https://gumroad.com/js/gumroad.js";
    s.async = true;
    document.body.appendChild(s);
  }

  fillDetails();
  render();
  filterRecipes("all");
  setupLeadForm();
  setupToast();
  setupMenu();
  setupConsent();
  bind();
  loadGumroadOverlay();
})();
