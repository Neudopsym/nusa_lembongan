// script.js – nusalembongan.id
// Spoločný pre všetky stránky. Každá funkcia si overí, či jej prvok na stránke je, a ak nie, nič nerobí.
// Načítava sa s defer, takže beží až po načítaní celého HTML.
// Pri zmene súboru zvýšiť verziu v odkaze: /script.js?v=1 → ?v=2 (na všetkých stránkach).

// 1) Mobilní menu: odkazy jsou v HTML vždy, skript jen přepíná viditelnost.
(function () {
  var btn = document.querySelector(".nav-toggle"), nav = document.getElementById("nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
})();

// 2) Místní čas na ostrově (WITA, UTC+8), aby návštěvník viděl, kolik je hodin u přístavu.
(function () {
  var el = document.getElementById("clock");
  if (!el) return;
  function tick() {
    try {
      var t = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Makassar", hour: "2-digit", minute: "2-digit" }).format(new Date());
      el.textContent = "Now on Lembongan: " + t + " WITA";
    } catch (e) { el.textContent = "Lembongan time: WITA (UTC+8)"; }
  }
  tick(); setInterval(tick, 30000);
})();

// 3) Lepivá lišta s lodními lístky na mobilu: ukáže se, když tabule odjezdů zmizí z obrazovky.
(function () {
  var bar = document.getElementById("sticky-cta"), board = document.querySelector(".board");
  if (!bar || !board || !("IntersectionObserver" in window)) return;
  var link = bar.querySelector("a");
  new IntersectionObserver(function (entries) {
    var hidden = !entries[0].isIntersecting;
    bar.classList.toggle("show", hidden);
    bar.setAttribute("aria-hidden", hidden ? "false" : "true");
    link.tabIndex = hidden ? 0 : -1;
  }).observe(board);
})();

// 4) Zvýraznění aktuální sekce v obsahu stránky.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
  if (!("IntersectionObserver" in window)) return;
  var map = {};
  links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting && map[en.target.id]) {
        links.forEach(function (a) { a.classList.remove("active"); });
        map[en.target.id].classList.add("active");
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
})();

// 5) Video na pozadí hero: načte se až po zobrazení stránky a jen tam, kde nezatíží návštěvníka.
(function () {
  var v = document.querySelector(".hero-video");
  if (!v) return;
  var slow = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ""));
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var small = window.matchMedia("(max-width: 900px)").matches;
  if (slow || reduce || small) { v.remove(); return; }
  window.addEventListener("load", function () {
    v.querySelectorAll("source[data-src]").forEach(function (s) { s.src = s.dataset.src; });
    v.load();
    v.play().catch(function () {});
  });
})();

// 6) Rok v patičce.
(function () {
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

// 7) Nastavení cookies: zde se napojí Cookiebot (Cookiebot.renew()).
(function () {
  var c = document.getElementById("cookie-settings");
  if (!c) return;
  c.addEventListener("click", function (e) {
    e.preventDefault();
    if (window.Cookiebot && Cookiebot.renew) Cookiebot.renew();
  });
})();
