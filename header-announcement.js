// header-announcement.js
(() => {
  let intervalId = null;
  let currentContainer = null;
  let indiceActual = 0;
  let aborter = null;

  function clear() {
    if (intervalId) clearInterval(intervalId);
    intervalId = null;

    if (aborter) aborter.abort();
    aborter = null;

    currentContainer = null;
  }

  function initAnnouncement() {
    const container = document.querySelector(".contenedor-noticias");
    if (!container) return;

    // Si ya está inicializado sobre ESTE MISMO contenedor, no hagas nada
    if (currentContainer === container) return;

    // Si cambió el header (reinyección), limpiamos y reiniciamos limpio
    clear();
    currentContainer = container;

    const noticias = Array.from(container.querySelectorAll("article"));
    const flechaIzq = document.querySelector(".flecha-izquierda");
    const flechaDer = document.querySelector(".flecha-derecha");

    if (!noticias.length) return;

    aborter = new AbortController();
    const { signal } = aborter;

    // Tomar el índice actual desde el DOM si existe
    const activeIndex = noticias.findIndex(n => n.classList.contains("noticia-activa"));
    indiceActual = activeIndex >= 0 ? activeIndex : 0;

    function mostrarNoticia(indice) {
      indiceActual = (indice + noticias.length) % noticias.length;
      noticias.forEach((n, i) => n.classList.toggle("noticia-activa", i === indiceActual));
    }

    function next() { mostrarNoticia(indiceActual + 1); }
    function prev() { mostrarNoticia(indiceActual - 1); }

    // Click flechas
    if (flechaDer) flechaDer.addEventListener("click", next, { signal });
    if (flechaIzq) flechaIzq.addEventListener("click", prev, { signal });

    // Autoplay
    function start() {
      stop();
      intervalId = setInterval(next, 5000);
    }
    function stop() {
      if (intervalId) clearInterval(intervalId);
      intervalId = null;
    }

    // Pausar al hover
    container.addEventListener("mouseenter", stop, { signal });
    container.addEventListener("mouseleave", start, { signal });

    // Mantener noticia activa al cambiar idioma (el texto lo actualiza lang.js)
    window.addEventListener("languageChanged", () => {
      mostrarNoticia(indiceActual);
    }, { signal });

    // Inicial
    mostrarNoticia(indiceActual);
    start();
  }

  // Funciona con inyección
  document.addEventListener("header:loaded", initAnnouncement);

  // Funciona si abres header.html directo o si el evento no se disparó por timing
  document.addEventListener("DOMContentLoaded", initAnnouncement);

  // Extra: por si el header se inyecta sin disparar evento (fallback)
  // Reintenta una vez después del load
  window.addEventListener("load", initAnnouncement);
})();
