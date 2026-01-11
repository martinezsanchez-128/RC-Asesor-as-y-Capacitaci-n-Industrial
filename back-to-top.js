/* =========================================================
   BACK TO TOP (shared)
   ✅ Crea el botón automáticamente
   ✅ Funciona aunque el header sea inyectado
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const BTN_ID = "rc-back-to-top";
  const showAt = 260;

  // Evitar duplicados
  if (document.getElementById(BTN_ID)) return;

  // Crear botón
  const btn = document.createElement("a");
  btn.id = BTN_ID;
  btn.className = "back-to-top";
  btn.href = "#";
  btn.setAttribute("aria-label", "Volver arriba");
  btn.setAttribute("title", "Volver arriba");

  // Icono Font Awesome (si no está FA cargado, igual se verá el botón)
  btn.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';

  // Insertarlo al final del body (fixed, no afecta layout)
  document.body.appendChild(btn);

  const onScroll = () => {
    if (window.scrollY > showAt) btn.classList.add("is-visible");
    else btn.classList.remove("is-visible");
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
