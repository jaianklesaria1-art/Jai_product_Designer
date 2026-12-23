/* Cookie notice (UK/GDPR). Google Tag Manager (GA4 G-9K0GEFT7NQ + Microsoft Clarity inside
   container GTM-P87XQ3SF) loads ONLY after the visitor taps Accept. Decline = nothing loads.
   The choice is kept for 180 days; any element with [data-cookie-settings] reopens the notice. */
(function () {
  var GTM = "GTM-P87XQ3SF", KEY = "jai-consent", DAYS = 180, loaded = false;

  function getChoice() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "null");
      if (v && Date.now() - v.t < DAYS * 864e5) return v.c;
    } catch (e) {}
    return null;
  }
  function setChoice(c) {
    try { localStorage.setItem(KEY, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {}
  }
  function loadGTM() {
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    var j = document.createElement("script");
    j.async = true; j.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM;
    document.head.appendChild(j);
  }

  var css =
    "#ckn{position:fixed;right:18px;bottom:18px;z-index:2147483000;width:min(360px,calc(100vw - 24px));" +
    "background:rgba(14,13,20,.96);color:#f5f3ee;border:1px solid rgba(245,243,238,.16);border-radius:14px;" +
    "padding:16px 16px 14px;box-shadow:0 18px 50px rgba(0,0,0,.45);font:400 14px/1.5 Inter,system-ui,sans-serif;" +
    "-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}" +
    "#ckn[hidden]{display:none}" +
    "#ckn h2{margin:0 0 6px;font:700 15px/1.3 'Space Grotesk',Inter,sans-serif;letter-spacing:-.01em}" +
    "#ckn p{margin:0 0 12px;color:#d6d2e0}" +
    "#ckn .ck-row{display:flex;gap:8px}" +
    "#ckn button{flex:1;min-height:40px;border-radius:999px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;" +
    "border:1px solid rgba(245,243,238,.3);background:transparent;color:#f5f3ee}" +
    "#ckn button.ck-yes{background:#8b5cf6;border-color:#8b5cf6;color:#fff}" +
    "#ckn button:hover{filter:brightness(1.1)}" +
    "#ckn button:focus-visible{outline:2px solid #a78bfa;outline-offset:2px}" +
    "@media (max-width:600px),(max-height:500px){#ckn{right:12px;bottom:12px;padding:12px;font-size:13px}#ckn p{margin-bottom:10px}#ckn button{min-height:36px;font-size:13px}}";

  function build() {
    if (document.getElementById("ckn")) return document.getElementById("ckn");
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement("div");
    d.id = "ckn"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Cookie choice"); d.hidden = true;
    d.innerHTML =
      "<h2>Cookies, only if you say yes</h2>" +
      "<p>I use Google Analytics and Microsoft Clarity to see which case studies people read. They only load if you accept.</p>" +
      "<div class=\"ck-row\"><button type=\"button\" class=\"ck-no\">Decline</button>" +
      "<button type=\"button\" class=\"ck-yes\">Accept</button></div>";
    document.body.appendChild(d);
    d.querySelector(".ck-yes").addEventListener("click", function () { setChoice("granted"); d.hidden = true; loadGTM(); });
    d.querySelector(".ck-no").addEventListener("click", function () {
      var was = getChoice(); setChoice("denied"); d.hidden = true;
      if (was === "granted" && loaded) location.reload(); /* stop trackers already running */
    });
    return d;
  }
  function open() { build().hidden = false; }

  function init() {
    var c = getChoice();
    if (c === "granted") loadGTM();
    else if (c === null) open();
    document.addEventListener("click", function (e) {
      var t = e.target && e.target.closest && e.target.closest("[data-cookie-settings]");
      if (t) { e.preventDefault(); open(); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.jaiCookieSettings = open;
})();
