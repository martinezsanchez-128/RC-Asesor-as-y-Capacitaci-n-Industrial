// whatsapp-float.js
(() => {
  function buildWhatsAppUrl(phone, message) {
    const msg = encodeURIComponent(message || "");
    // wa.me funciona en móvil y web
    return `https://wa.me/${phone}?text=${msg}`;
  }

  function init() {
    const btn = document.querySelector(".wa-float");
    if (!btn) return;

    const phone = (btn.getAttribute("data-phone") || "").replace(/\D/g, "");
    const message = btn.getAttribute("data-message") || "";

    if (!phone) {
      console.warn("[wa-float] Falta data-phone en el botón.");
      return;
    }

    btn.href = buildWhatsAppUrl(phone, message);

    // animación de entrada
    requestAnimationFrame(() => btn.classList.add("is-ready"));
  }

  // Si el footer se inyecta, esperamos evento
  document.addEventListener("DOMContentLoaded", init);
  document.addEventListener("footer:loaded", init);
})();
