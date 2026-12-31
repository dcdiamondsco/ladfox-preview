(function () {
  "use strict";
  // Preview-only. This file is copied into the GitHub Pages build and is not used on ladfox.com.
  var BASE = "/ladfox-preview";
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {};
  window.lfxFireLead = function () {};

  var banner = document.createElement("div");
  banner.setAttribute("role", "status");
  banner.style.cssText = "position:sticky;top:0;z-index:99999;background:#1b1b1b;color:#fff;padding:10px 16px;font:14px/1.4 Manrope,system-ui,sans-serif;text-align:center;border-bottom:1px solid rgba(255,255,255,.2)";
  banner.textContent = "Preview only. Enquiries are not sent from this copy of the site.";
  if (document.body) document.body.insertBefore(banner, document.body.firstChild);
  else document.addEventListener("DOMContentLoaded", function () { document.body.insertBefore(banner, document.body.firstChild); });

  var blocked = function (url) {
    try {
      var parsed = new URL(url, location.href);
      if (parsed.origin !== location.origin) return false;
      return parsed.pathname.indexOf("/.netlify/") !== -1 || parsed.pathname === "/" || parsed.pathname === BASE || parsed.pathname === BASE + "/";
    } catch (e) {
      return false;
    }
  };

  var jsonResponse = function (status, body) {
    return new Response(JSON.stringify(body), { status: status, headers: { "Content-Type": "application/json" } });
  };

  if (typeof window.fetch === "function") {
    var originalFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : (input && input.url) || "";
      var method = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
      if (blocked(url) || (method !== "GET" && method !== "HEAD" && new URL(url, location.href).origin === location.origin)) {
        if (String(url).indexOf("/.netlify/functions/account") !== -1 && method === "GET") {
          return Promise.resolve(jsonResponse(200, {
            customer: { email: "preview@ladfox.invalid", name: "", phone: "", ringFor: "", ringName: "" },
            projects: []
          }));
        }
        if (String(url).indexOf("/.netlify/functions/") !== -1) {
          return Promise.resolve(jsonResponse(200, { instant: true, designs: [], preview: true }));
        }
        return Promise.resolve(jsonResponse(503, { error: "Preview only. Nothing was sent." }));
      }
      return originalFetch(input, init);
    };
  }

  var showThanks = function () {
    var dash = document.getElementById("dash");
    var signin = document.getElementById("signin");
    var form = document.getElementById("requestForm");
    if (signin) signin.classList.add("hidden");
    if (form) form.classList.add("hidden");
    if (dash) dash.classList.remove("hidden");
    var host = document.getElementById("helloSub") || dash || document.body;
    var existing = document.getElementById("rqSent");
    if (existing) existing.remove();
    var box = document.createElement("div");
    box.id = "rqSent";
    box.style.cssText = "margin:0 0 22px;padding:18px 20px;border:1px solid rgba(255,255,255,.22);border-radius:18px;background:rgba(255,255,255,.05);text-align:center;color:#fff";
    box.innerHTML = '<strong style="display:block;font-size:1.3rem;margin-bottom:10px">Thank you</strong>' +
      '<p style="margin:0 0 8px;line-height:1.6;opacity:.9">Your free design, a photo-realistic render of your ring, and your personal quote will arrive within 2 working days, from Lydia.</p>' +
      '<p style="margin:14px 0 4px;line-height:1.5;opacity:.85">If you would like to talk sooner, WhatsApp +44 7853 362904 or email hello@ladfox.com.</p>' +
      '<p style="margin:12px 0 0"><a href="https://wa.me/447853362904" style="color:#fff">WhatsApp us</a> · <a href="mailto:hello@ladfox.com" style="color:#fff">Email us</a></p>' +
      '<p style="margin:12px 0 0;opacity:.7;font-size:.9rem">Preview confirmation. Nothing was sent.</p>';
    if (host && host.parentNode) host.parentNode.insertBefore(box, host.nextSibling);
    else document.body.appendChild(box);
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  document.addEventListener("submit", function (event) {
    var form = event.target;
    if (!form || form.tagName !== "FORM") return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (form.id === "requestForm") {
      showThanks();
      return;
    }
    var status = form.querySelector("[aria-live], .hero-enquiry-status, #submitStatus, #lfxQmStatus");
    if (status) status.textContent = "Preview only. This enquiry was not sent.";
    else alert("Preview only. This enquiry was not sent.");
  }, true);

  var openPreviewState = function () {
    var params = new URLSearchParams(location.search);
    if (params.get("preview") === "thanks") showThanks();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", openPreviewState);
  else openPreviewState();
})();
