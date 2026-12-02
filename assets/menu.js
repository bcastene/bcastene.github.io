/* Hamburgermenu: opent en sluit het menu. Lokaal, geen bibliotheek, geen tracking.
   Zonder JavaScript blijft het menu gewoon zichtbaar (de CSS verbergt het enkel met html.js). */
(function () {
  var knop = document.getElementById("menuknop");
  var menu = document.getElementById("hoofdmenu");
  if (!knop || !menu) return;

  function zet(open) {
    knop.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) { menu.classList.add("open"); } else { menu.classList.remove("open"); }
  }

  // Brede schermen (vanaf 48rem): gewoon menu, geen knop. Alles terug in de dichte stand
  // zodra het venster breed wordt (ook als het menu open stond).
  var breed = window.matchMedia ? window.matchMedia("(min-width: 48rem)") : null;
  function opBreedte() { if (breed && breed.matches) zet(false); }
  if (breed) {
    if (breed.addEventListener) { breed.addEventListener("change", opBreedte); }
    else if (breed.addListener) { breed.addListener(opBreedte); }
    opBreedte();
  }

  knop.addEventListener("click", function () {
    zet(knop.getAttribute("aria-expanded") !== "true");
  });

  // Klik op een menu-item: menu sluit (de pagina laadt dan toch opnieuw)
  menu.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest("a")) zet(false);
  });

  // Escape sluit het menu en geeft de focus terug aan de knop
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Escape" || e.key === "Esc") && knop.getAttribute("aria-expanded") === "true") {
      zet(false);
      knop.focus();
    }
  });

  // Klik buiten het menu sluit het ook
  document.addEventListener("click", function (e) {
    if (knop.getAttribute("aria-expanded") !== "true") return;
    if (!menu.contains(e.target) && !knop.contains(e.target)) zet(false);
  });
})();
