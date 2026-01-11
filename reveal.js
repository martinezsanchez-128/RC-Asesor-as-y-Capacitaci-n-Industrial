/* =========================================================
   REVEAL ON SCROLL (más lento + más profundo)
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;

        // Stagger solo para párrafos
        if (el.tagName === "P") {
          const siblings = [...el.parentElement.querySelectorAll("p.reveal")];
          const index = siblings.indexOf(el);

          /* ✅ delay más largo entre párrafos */
          el.style.transitionDelay = `${index * 180}ms`;
        }

        el.classList.add("is-visible");
        obs.unobserve(el);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -18% 0px" /* aparece un poco antes */
    }
  );

  items.forEach(el => observer.observe(el));
});
