// load-components.js

async function fetchHTML(url) {
  const res = await fetch(url, { cache: "no-cache" });
  if (!res.ok) throw new Error(`No se pudo cargar ${url} (HTTP ${res.status})`);
  return await res.text();
}

function toAbsUrl(url) {
  // ✅ Resuelve rutas correctamente desde la ubicación actual (carpeta RC incluida)
  // Ej: "header.html" -> http://127.0.0.1:5500/RC/header.html
  return new URL(url, window.location.href).toString();
}

function loadScriptSequential(src) {
  return new Promise((resolve, reject) => {
    const absoluteSrc = toAbsUrl(src);

    // Evitar duplicados
    const existing = document.querySelector(`script[src="${absoluteSrc}"]`);
    if (existing) return resolve();

    const s = document.createElement("script");
    s.src = absoluteSrc;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`No se pudo cargar script: ${src}`));
    document.body.appendChild(s);
  });
}

async function injectComponent(containerId, file) {
  const container = document.getElementById(containerId);
  if (!container) return false;

  const html = await fetchHTML(toAbsUrl(file));
  container.innerHTML = html;
  return true;
}

async function loadComponents() {
  // 1) Inyectar HTML
  const headerInjected = await injectComponent("header-container", "header.html");
  const footerInjected = await injectComponent("footer-container", "footer.html");

  // 2) Cargar JS del header DESPUÉS de inyectarlo (si no está ya en index.html)
  //    ✅ Esto asegura que el código del header exista y pueda encontrar .main-nav, .nav-toggle, etc.
  //    Si ya lo cargas en index.html, no pasa nada: loadScriptSequential evita duplicados.
  if (headerInjected) {
    await loadScriptSequential("header-nav.js");
    // Si tienes otro JS del header (ej. header-announcement.js), puedes cargarlo aquí también:
    // await loadScriptSequential("header-announcement.js");
  }

  // ✅ 2.5) Cargar JS global del WhatsApp flotante DESPUÉS de inyectar el footer
  // (si ya lo cargas en alguna página, no pasa nada: loadScriptSequential evita duplicados)
  if (footerInjected) {
    await loadScriptSequential("whatsapp-float.js");
  }

  // 3) (Opcional pero útil) esperar un "tick" para asegurar que el DOM ya reflejó el HTML inyectado
  await new Promise((r) => requestAnimationFrame(() => r()));

  // ✅ 3.5) APLICAR TRADUCCIONES (para lo inyectado) + enlazar el switcher
  // Requiere que lang.js esté cargado en la página.
  if (window.applyTranslations) {
    const lang = window.getLanguage ? window.getLanguage() : "es";
    window.applyTranslations(lang);
  }
  if (window.__bindLanguageSwitcher) {
    window.__bindLanguageSwitcher();
  }

  // 4) Avisar que el header/footer ya existen (para tus JS)
  if (headerInjected) {
    document.dispatchEvent(new CustomEvent("header:loaded"));
  }
  if (footerInjected) {
    document.dispatchEvent(new CustomEvent("footer:loaded"));
  }

  // ⚠️ IMPORTANTE:
  // Ideal: deja header/footer solo con HTML, y carga scripts desde index.html o desde aquí.
}

document.addEventListener("DOMContentLoaded", () => {
  loadComponents().catch(err => {
    console.error(err);
  });
});
