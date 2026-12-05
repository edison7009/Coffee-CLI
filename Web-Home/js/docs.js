/**
 * docs.js — docs page behaviour: theme toggle (shared with the homepage),
 * screenshots that follow the theme, one chapter per page, mobile drawer and
 * back-to-top.
 */
(function () {
  "use strict";
  var root = document.documentElement;
  var moon = "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z";
  var sun = "M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41M12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10Z";

  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  // Screenshots: Chinese pages get the Chinese recordings, others English;
  // light page → Graphite light recordings, dark page → Graphite dark ones.
  var shotLang = /^zh/.test(root.getAttribute("data-lang") || "") ? "zh" : "en";
  function syncShots() {
    var tone = root.getAttribute("data-theme") === "dark" ? "graphite-dark" : "graphite-light";
    document.querySelectorAll("img[data-shot]").forEach(function (img) {
      var src = "/demo/features/" + shotLang + "/" + tone + "/" + img.getAttribute("data-shot") + "-poster.webp";
      if (img.getAttribute("src") !== src) img.setAttribute("src", src);
    });
  }

  function initTheme() {
    var btn = document.getElementById("theme-toggle");
    var icon = btn && btn.querySelector("svg");
    var paint = function () {
      if (icon) icon.innerHTML = '<path d="' + (root.getAttribute("data-theme") === "dark" ? sun : moon) + '"></path>';
      syncShots();
    };
    paint();
    if (btn) btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      store("coffee-cli-theme", next);
      paint();
    });
  }

  function initDrawer() {
    var btn = document.getElementById("docs-menu");
    var scrim = document.querySelector(".docs-scrim");
    var close = function () { document.body.classList.remove("side-open"); if (btn) btn.setAttribute("aria-expanded", "false"); };
    if (btn) btn.addEventListener("click", function () {
      var open = document.body.classList.toggle("side-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    if (scrim) scrim.addEventListener("click", close);
    document.querySelectorAll(".docs-side a").forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  // One chapter at a time: the page still ships every chapter (search
  // engines and Ctrl+F on load see it all), but only the one in the URL hash
  // is shown, with previous / next links under it.
  function initPages() {
    var article = document.querySelector(".docs-article");
    var side = document.querySelector(".docs-side");
    if (!article || !side) return;
    var hero = article.querySelector(".docs-hero");
    var links = Array.prototype.slice.call(side.querySelectorAll('a[href^="#"]'));
    var order = [], sections = {};
    links.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (sec && sec.parentNode === article) { order.push(id); sections[id] = sec; }
    });
    if (!order.length) return;
    var zh = /^zh/.test(root.getAttribute("data-lang") || "");
    var pager = document.createElement("nav");
    pager.className = "docs-pager";
    article.insertBefore(pager, article.querySelector(".docs-foot"));
    article.classList.add("paged");
    var current = null;

    function pagerLink(id, label, cls) {
      if (!id) return "<span></span>";
      var title = side.querySelector('a[href="#' + id + '"]').textContent;
      return '<a class="' + cls + '" href="#' + id + '"><small>' + label + "</small>" + title + "</a>";
    }

    function show(hash) {
      var target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      var sec = target && (sections[target.id] ? target : target.closest(".docs-article > section[id]"));
      if (!sec || !sections[sec.id]) sec = sections[order[0]];
      if (sec !== current) {
        if (current) current.classList.remove("on");
        sec.classList.add("on");
        current = sec;
        if (hero) hero.classList.toggle("on", sec.id === order[0]);
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + sec.id); });
        var i = order.indexOf(sec.id);
        pager.innerHTML = pagerLink(order[i - 1], zh ? "上一章" : "Previous", "prev") + pagerLink(order[i + 1], zh ? "下一章" : "Next", "next");
        var a = side.querySelector("a.active");
        if (a && (a.offsetTop < side.scrollTop || a.offsetTop > side.scrollTop + side.clientHeight - 60)) {
          side.scrollTop = a.offsetTop - side.clientHeight / 3;
        }
      }
      // A link to a heading inside the chapter lands on it; a chapter starts at the top.
      if (target && target !== sec) target.scrollIntoView(); else window.scrollTo(0, 0);
    }

    window.addEventListener("hashchange", function () { show(location.hash); });
    show(location.hash);
  }

  function initToTop() {
    var btn = document.querySelector(".to-top");
    if (!btn) return;
    window.addEventListener("scroll", function () { btn.classList.toggle("show", window.scrollY > 900); }, { passive: true });
    btn.addEventListener("click", function () { window.scrollTo({ top: 0 }); });
  }

  function boot() { initTheme(); initDrawer(); initPages(); initToTop(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
