/* ============================================================
   Radsport Geist — Nav hamburguesa (mobile) + segment-tabs
   Inyecta el botón hamburguesa en <nav>, abre/cierra el menú,
   y oculta la barra de segmentos cuando hay un solo "Todos".
   Se incluye con <script src="/js/mobile-nav.js?v=1" defer></script>
   Mejora progresiva: sin JS, el menú no se rompe (en desktop va completo).
   ============================================================ */
(function () {
  "use strict";
  function init() {
    var nav = document.querySelector("nav");
    if (nav && nav.querySelector(".nav-links") && !nav.querySelector(".nav-toggle")) {
      var tg = document.createElement("button");
      tg.className = "nav-toggle";
      tg.id = "navToggle";
      tg.setAttribute("aria-label", "Abrir menú");
      tg.setAttribute("aria-expanded", "false");
      tg.innerHTML = "<span></span><span></span><span></span>";
      nav.appendChild(tg);

      function closeMenu() {
        nav.classList.remove("menu-open");
        tg.classList.remove("open");
        tg.setAttribute("aria-expanded", "false");
      }
      tg.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = nav.classList.toggle("menu-open");
        tg.classList.toggle("open", open);
        tg.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.querySelectorAll(".nav-links a").forEach(function (a) {
        a.addEventListener("click", closeMenu);
      });
      document.addEventListener("click", function (e) {
        if (nav.classList.contains("menu-open") && !nav.contains(e.target)) closeMenu();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeMenu();
      });
    }

    var st = document.getElementById("segmentTabs");
    if (st && st.querySelectorAll(".segment-tab").length <= 1) st.classList.add("is-single");

    // En mobile la brand-bar es una fila deslizable: dejar la marca activa
    // centrada/visible al cargar, para que se vea en qué marca estás parado.
    var bb = document.querySelector(".brand-bar");
    if (bb && bb.scrollWidth > bb.clientWidth + 4) {
      var act = bb.querySelector("a.active");
      if (act) {
        var bbR = bb.getBoundingClientRect(), aR = act.getBoundingClientRect();
        bb.scrollLeft += (aR.left - bbR.left) - (bb.clientWidth - aR.width) / 2;
      }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
