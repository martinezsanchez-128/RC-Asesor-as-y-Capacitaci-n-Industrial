// main.js (PREMIUM - MULTI CAROUSEL)
// - soporta múltiples carruseles con la clase .mv-carousel
// - autoplay independiente por carrusel
// - pausa hover/touch/teclado
// - swipe móvil
// - reinicia animación de caja/texto (entra desde derecha) en cada cambio
// - para el carrusel de servicios: ilumina .svc-item según slide activo
document.addEventListener("DOMContentLoaded", () => {
  const carousels = Array.from(document.querySelectorAll(".mv-carousel"));
  if (!carousels.length) return;

  // ===== Config global =====
  const AUTOPLAY_MS = 5500;
  const USER_PAUSE_MS = 6500;
  const SWIPE_THRESHOLD = 55;
  const TRANSITION_LOCK_MS = 650;

  function initCarousel(carousel) {
    const track = carousel.querySelector(".mv-track");
    const slides = Array.from(carousel.querySelectorAll(".mv-slide"));
    const btnPrev = carousel.querySelector(".mv-prev");
    const btnNext = carousel.querySelector(".mv-next");
    const dotsWrap = carousel.querySelector(".mv-dots");

    if (!track || !slides.length || !dotsWrap) return;

    let index = 0;
    let autoplayId = null;
    let paused = false;
    let locked = false;
    let userPauseTimer = null;

    // Servicios (indicadores extra)
    const svcItemsWrap = carousel.querySelector(".svc-items");
    const svcItems = svcItemsWrap ? Array.from(svcItemsWrap.querySelectorAll(".svc-item")) : [];

    // Limpiar dots por si el HTML trae algo
    dotsWrap.innerHTML = "";

    // Dots
    const dots = slides.map((s, i) => {
      const b = document.createElement("button");
      b.className = "mv-dot" + (i === 0 ? " is-active" : "");
      b.type = "button";
      b.setAttribute("aria-label", `Ir a ${s.dataset.title || "slide"} (${i + 1})`);
      b.addEventListener("click", () => goTo(i, true));
      dotsWrap.appendChild(b);
      return b;
    });

    function setActive(i) {
      slides.forEach((s, idx) => s.classList.toggle("is-active", idx === i));
      dots.forEach((d, idx) => d.classList.toggle("is-active", idx === i));

      if (svcItems.length) {
        svcItems.forEach((it, idx) => it.classList.toggle("is-active", idx === i));
      }
    }

    function resetAllContentAnimations() {
      slides.forEach(slide => {
        const content = slide.querySelector(".mv-content");
        if (!content) return;
        content.classList.remove("mv-enter");
      });
    }

    function animateActiveContent() {
      const activeSlide = slides[index];
      const content = activeSlide.querySelector(".mv-content");
      if (!content) return;

      content.classList.remove("mv-enter");
      void content.offsetWidth; // reflow
      content.classList.add("mv-enter");
    }

    // Autoplay
    function startAutoplay() {
      stopAutoplay();
      autoplayId = setInterval(() => {
        if (!paused) goTo(index + 1, false);
      }, AUTOPLAY_MS);
    }

    function stopAutoplay() {
      if (autoplayId) clearInterval(autoplayId);
      autoplayId = null;
    }

    function pause() { paused = true; }
    function resume() { paused = false; }

    function userInteracted() {
      pause();
      clearTimeout(userPauseTimer);
      userPauseTimer = setTimeout(() => resume(), USER_PAUSE_MS);
    }

    // Navigation
    function goTo(i, userAction) {
      if (locked) return;
      locked = true;
      setTimeout(() => (locked = false), TRANSITION_LOCK_MS);

      index = (i + slides.length) % slides.length;

      track.style.transform = `translateX(-${index * 100}%)`;
      setActive(index);

      resetAllContentAnimations();
      animateActiveContent();

      if (userAction) userInteracted();
    }

    // Botones
    if (btnPrev) btnPrev.addEventListener("click", () => goTo(index - 1, true));
    if (btnNext) btnNext.addEventListener("click", () => goTo(index + 1, true));

    // Servicios: click en item => navegar
    if (svcItems.length) {
      svcItems.forEach((btn, i) => {
        btn.addEventListener("click", () => goTo(i, true));
      });
    }

    // Pause hover/touch
    carousel.addEventListener("mouseenter", pause);
    carousel.addEventListener("mouseleave", resume);
    carousel.addEventListener("touchstart", () => { pause(); userInteracted(); }, { passive: true });
    carousel.addEventListener("touchend", () => setTimeout(resume, 1200), { passive: true });

    // Keyboard (solo si el carrusel está enfocado)
    carousel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") goTo(index - 1, true);
      if (e.key === "ArrowRight") goTo(index + 1, true);
    });

    // Swipe (pointer)
    let startX = 0;
    let currentX = 0;
    let dragging = false;

    function onPointerDown(e) {
      dragging = true;
      startX = e.clientX || 0;
      currentX = startX;
      userInteracted();
    }

    function onPointerMove(e) {
      if (!dragging) return;
      currentX = e.clientX || currentX;
    }

    function onPointerUp() {
      if (!dragging) return;
      dragging = false;

      const diff = currentX - startX;
      if (Math.abs(diff) > SWIPE_THRESHOLD) {
        if (diff < 0) goTo(index + 1, true);
        else goTo(index - 1, true);
      }
    }

    carousel.addEventListener("pointerdown", onPointerDown);
    carousel.addEventListener("pointermove", onPointerMove);
    carousel.addEventListener("pointerup", onPointerUp);
    carousel.addEventListener("pointercancel", onPointerUp);

    // Init
    goTo(0, false);
    startAutoplay();
  }

  // Pausa global por visibilidad (para TODOS)
  document.addEventListener("visibilitychange", () => {
    // En vez de pausar intervalos, cada carrusel maneja paused internamente
    // pero esto ayuda a detener interacción: simplemente simulamos mouseleave/enter no sirve,
    // así que no hacemos nada aquí. (La pausa real por hidden no es crítica)
    // Si quieres pausa estricta, lo implementamos con un estado global.
  });

  carousels.forEach(initCarousel);
});
