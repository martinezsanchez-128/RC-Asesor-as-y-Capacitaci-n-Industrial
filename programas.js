// programas.js
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function normalize(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function updateResultsCount(visibleCount) {
    const el = $("#resultsCount");
    if (el) el.textContent = String(visibleCount);
  }

  // ✅ NUEVO: aplica el data-bg como background-image del div .card-bg
  function applyCardBackgrounds() {
    const cards = $$(".grid .card");

    cards.forEach((card) => {
      const bg = card.getAttribute("data-bg");
      const bgEl = $(".card-bg", card);

      if (!bgEl) return;

      if (bg && bg.trim()) {
        bgEl.style.backgroundImage = `url("${bg.trim()}")`;
        card.classList.remove("no-bg");
      } else {
        bgEl.style.backgroundImage = "";
        card.classList.add("no-bg");
      }
    });
  }

  function applyFilters() {
    const search = normalize($("#search")?.value);
    const program = $("#programFilter")?.value || "all";
    const hours = $("#hoursFilter")?.value || "all";

    const cards = $$(".grid .card");
    let visible = 0;

    cards.forEach((card) => {
      const cardProgram = card.getAttribute("data-program") || "";
      const cardHours = card.getAttribute("data-hours") || "";
      const text = normalize(card.innerText);

      const matchSearch = !search || text.includes(search);
      const matchProgram = program === "all" || cardProgram === program;
      const matchHours = hours === "all" || cardHours === hours;

      const shouldShow = matchSearch && matchProgram && matchHours;

      // animación suave
      if (shouldShow) {
        card.classList.remove("is-hidden");
        card.classList.add("is-fading");
        requestAnimationFrame(() => {
          card.classList.remove("is-fading");
        });
        visible++;
      } else {
        card.classList.add("is-fading");
        // después del fade, ocultar
        setTimeout(() => {
          card.classList.add("is-hidden");
        }, 140);
      }
    });

    updateResultsCount(visible);
  }

  function resetFilters() {
    const search = $("#search");
    const program = $("#programFilter");
    const hours = $("#hoursFilter");

    if (search) search.value = "";
    if (program) program.value = "all";
    if (hours) hours.value = "all";

    applyFilters();
  }

  document.addEventListener("DOMContentLoaded", () => {
    // si no existe grid, salir
    if (!$(".grid")) return;

    // ✅ aplicar fondos primero
    applyCardBackgrounds();

    // count inicial
    const initialCards = $$(".grid .card").length;
    updateResultsCount(initialCards);

    // listeners
    $("#search")?.addEventListener("input", applyFilters);
    $("#programFilter")?.addEventListener("change", applyFilters);
    $("#hoursFilter")?.addEventListener("change", applyFilters);
    $("#resetFilters")?.addEventListener("click", resetFilters);

    // aplicar por primera vez (por si hay valores precargados)
    applyFilters();
  });
})();

document.addEventListener("language:changed", () => {
  // ✅ por si cambias textos y quieres refrescar filtros
  const event = new Event("input");
  const search = document.getElementById("search");
  if (search) search.dispatchEvent(event);
});
