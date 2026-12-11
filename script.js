(function () {
  var KEY = "bh_lang";
  var doc = document, root = doc.documentElement;

  function detect() {
    var L = "";
    try { L = ((navigator.languages && navigator.languages.length) ? navigator.languages.join(",") : (navigator.language || "")).toLowerCase(); } catch (e) {}
    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    return (/(^|,)bn([-_]|,|$)/.test(L) || /[-_]bd(,|$)/.test(L) || /^asia\/(dhaka|dacca)$/i.test(tz)) ? "bn" : "en";
  }
  function stored() {
    try { var s = localStorage.getItem(KEY); return (s === "bn" || s === "en") ? s : null; } catch (e) { return null; }
  }
  function current() { return root.lang === "en" ? "en" : "bn"; }

  function apply(l) {
    root.lang = l;
    root.classList.add("js");
    doc.querySelectorAll("[data-en]").forEach(function (el) {
      if (el.getAttribute("data-bn") === null) el.setAttribute("data-bn", el.innerHTML);
      el.innerHTML = (l === "en") ? el.getAttribute("data-en") : el.getAttribute("data-bn");
    });
    ["alt", "aria-label", "content"].forEach(function (a) {
      doc.querySelectorAll("[data-en-" + a + "]").forEach(function (el) {
        if (el.getAttribute("data-bn-" + a) === null) el.setAttribute("data-bn-" + a, el.getAttribute(a) || "");
        el.setAttribute(a, (l === "en") ? el.getAttribute("data-en-" + a) : el.getAttribute("data-bn-" + a));
      });
    });
    var b = doc.getElementById("lang-btn");
    if (b) {
      b.textContent = (l === "en") ? "বাংলা" : "English";
      b.setAttribute("aria-label", (l === "en") ? "বাংলায় দেখুন" : "View in English");
    }
    var t = doc.querySelector(".menu-toggle");
    var nav = doc.getElementById("nav-links");
    if (t && nav) t.setAttribute("aria-label", nav.classList.contains("open") ? (l === "en" ? "Close menu" : "মেনু বন্ধ করুন") : (l === "en" ? "Open menu" : "মেনু খুলুন"));
  }

  var toggle = doc.querySelector(".menu-toggle");
  var nav = doc.getElementById("nav-links");
  function setOpen(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? (current() === "en" ? "Close menu" : "মেনু বন্ধ করুন") : (current() === "en" ? "Open menu" : "মেনু খুলুন"));
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  var btn = doc.getElementById("lang-btn");
  if (btn) btn.addEventListener("click", function () {
    var next = current() === "en" ? "bn" : "en";
    try { localStorage.setItem(KEY, next); } catch (e) {}
    apply(next);
  });

  apply(stored() || detect());
  var y = doc.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
