/* Nieuwspagina: oudere berichten pas tonen na een klik. Lokaal, geen bibliotheek, geen tracking.
   Zonder JavaScript staat alles gewoon op de pagina en blijft de knop verborgen. */
(function () {
  var blok = document.getElementById("oudere");
  var knop = document.getElementById("meer-nieuws");
  if (!blok || !knop) return;
  var stap = parseInt(blok.getAttribute("data-stap"), 10) || 6;
  var kaarten = blok.querySelectorAll(".nieuwskaart");
  var secties = blok.querySelectorAll(".jaar");
  var zichtbaar = 0;

  function werkBij() {
    for (var i = 0; i < kaarten.length; i++) kaarten[i].hidden = i >= zichtbaar;
    for (var s = 0; s < secties.length; s++) {
      secties[s].hidden = !secties[s].querySelector(".nieuwskaart:not([hidden])");
    }
    knop.hidden = zichtbaar >= kaarten.length;
  }

  knop.addEventListener("click", function () {
    var eerste = kaarten[zichtbaar];
    zichtbaar += stap;
    werkBij();
    if (eerste) eerste.querySelector("a").focus({ preventScroll: true });
  });

  werkBij();
})();
