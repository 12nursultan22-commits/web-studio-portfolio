/* =========================================================
   Web Studio — қарапайым интерактивтілік
   1. Мобильді мәзір
   2. Айналдырғанда header-ге сызық қосу
   3. Элементтердің жұмсақ пайда болуы
   4. Footer-дегі ағымдағы жыл
   ========================================================= */

(function () {
  "use strict";

  /* ---------- 1. Мобильді мәзір ---------- */
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Мәзірді жабу" : "Мәзірді ашу");
  }

  burger.addEventListener("click", function () {
    setMenu(burger.getAttribute("aria-expanded") !== "true");
  });

  // Сілтемені басқанда немесе Esc пернесінде мәзірді жабамыз
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- 2. Header көлеңкесі ---------- */
  const header = document.getElementById("header");

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 3. Көрінгенде пайда болу анимациясы ---------- */
  const items = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach(function (el) { observer.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- 4. Ағымдағы жыл ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
