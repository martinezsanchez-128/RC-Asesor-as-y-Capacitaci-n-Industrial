// header-nav.js
(() => {
  const LANG_STORAGE_KEY = "rc_lang"; // ✅ persistencia entre páginas

  function normalizeLang(lang) {
    const up = String(lang || "").toUpperCase();
    return up === "EN" ? "EN" : "ES"; // default ES
  }

  function getSavedLang() {
    return normalizeLang(localStorage.getItem(LANG_STORAGE_KEY) || "ES");
  }

  function saveLang(lang) {
    localStorage.setItem(LANG_STORAGE_KEY, normalizeLang(lang));
  }

  function setSelectedLangUI(selectedLangEl, lang) {
    if (!selectedLangEl) return;
    selectedLangEl.textContent = `${normalizeLang(lang)} ▼`; // ✅ sin banderita
  }

  function fireLangChanged(lang) {
    document.dispatchEvent(new CustomEvent("language:changed", { detail: { lang: normalizeLang(lang) } }));
  }

  function init() {
    const nav = document.querySelector(".main-nav");
    if (!nav) return;

    const toggleBtn = nav.querySelector(".nav-toggle");
    const panel = nav.querySelector(".nav-panel");
    const dropdown = nav.querySelector(".dropdown");
    const dropdownToggle = nav.querySelector(".dropdown-toggle");

    // ✅ Language switcher
    const langSwitcher = nav.querySelector(".language-switcher");
    const selectedLang = langSwitcher ? langSwitcher.querySelector(".selected-lang") : null;
    const langOptions = langSwitcher ? langSwitcher.querySelector(".lang-options") : null;

    if (!toggleBtn || !panel) return;

    function openMenu() {
      nav.classList.add("is-open");
      toggleBtn.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
      nav.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");

      if (dropdown) dropdown.classList.remove("is-open");
      if (dropdownToggle) {
        dropdownToggle.setAttribute("aria-expanded", "false");
      }
    }

    // ✅ Idiomas helpers
    function openLang() {
      if (!langSwitcher) return;
      langSwitcher.classList.add("is-open");
      if (selectedLang) selectedLang.setAttribute("aria-expanded", "true");
    }

    function closeLang() {
      if (!langSwitcher) return;
      langSwitcher.classList.remove("is-open");
      if (selectedLang) selectedLang.setAttribute("aria-expanded", "false");
    }

    function toggleLang() {
      if (!langSwitcher) return;
      const willOpen = !langSwitcher.classList.contains("is-open");
      langSwitcher.classList.toggle("is-open", willOpen);
      if (selectedLang) selectedLang.setAttribute("aria-expanded", String(willOpen));
    }

    // Botón hamburguesa
    toggleBtn.addEventListener("click", () => {
      nav.classList.contains("is-open") ? closeMenu() : openMenu();
    });

    // Dropdown de servicios (solo en mobile)
    if (dropdown && dropdownToggle) {
      dropdownToggle.addEventListener("click", (e) => {
        if (window.matchMedia("(max-width: 900px)").matches) {
          e.preventDefault();
          const willOpen = !dropdown.classList.contains("is-open");
          dropdown.classList.toggle("is-open", willOpen);
          dropdownToggle.setAttribute("aria-expanded", String(willOpen));
        }
      });
    }

    // ✅ Idiomas: inicializar desde localStorage
    if (langSwitcher && selectedLang && langOptions) {
      // Accesibilidad básica
      selectedLang.setAttribute("role", "button");
      selectedLang.setAttribute("tabindex", "0");
      selectedLang.setAttribute("aria-haspopup", "listbox");
      selectedLang.setAttribute("aria-expanded", "false");

      const saved = getSavedLang();
      setSelectedLangUI(selectedLang, saved);

      // ✅ dispara evento al iniciar (para que tu traductor aplique idioma automáticamente)
      fireLangChanged(saved);

      // Abrir/cerrar selector
      selectedLang.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleLang();
      });

      selectedLang.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleLang();
        } else if (e.key === "Escape") {
          closeLang();
        }
      });

      // Click en opciones
      langOptions.addEventListener("click", (e) => {
        const item = e.target.closest("li[data-lang]");
        if (!item) return;

        const lang = normalizeLang(item.getAttribute("data-lang")); // "ES" o "EN"

        saveLang(lang);
        setSelectedLangUI(selectedLang, lang);
        closeLang();

        fireLangChanged(lang);
      });

      // Cerrar al hacer click afuera
      document.addEventListener("click", (e) => {
        if (!langSwitcher.contains(e.target)) closeLang();
      });
    }

    // Cerrar menú al hacer click en links (solo mobile)
    panel.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (!link) return;
      if (link.classList.contains("dropdown-toggle")) return;

      if (window.matchMedia("(max-width: 900px)").matches) {
        closeMenu();
      }
    });

    // Cerrar con ESC
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMenu();
        closeLang();
      }
    });

    // Reset al cambiar a desktop
    window.addEventListener("resize", () => {
      if (!window.matchMedia("(max-width: 900px)").matches) {
        closeMenu();
      }
    });
  }

  // Cuando el header se inyecta dinámicamente
  document.addEventListener("header:loaded", init);

  // Fallback si el header ya existe en el DOM
  document.addEventListener("DOMContentLoaded", init);
})();
