// contact.js
document.addEventListener("DOMContentLoaded", () => {
  const programSelect = document.getElementById("programa");
  const courseSelect = document.getElementById("curso");
  const form = document.getElementById("contactForm");
  const status = document.getElementById("contactStatus");

  if (!programSelect || !courseSelect || !form) return;

  // ✅ DATA: Programas -> cursos (con horas)
  const PROGRAMS = {
    "Seguridad industrial": [
      { name: "BÁSICO DE SEGURIDAD INDUSTRIAL", hours: 8 },
      { name: "TRABAJOS EN ALTURA", hours: 8 },
      { name: "PREVENCIÓN Y PROTECCIÓN CONTRA INCENDIOS", hours: 16 },
      { name: "FORMACIÓN DE SUPERVISOR DE SEGURIDAD INDUSTRIAL E HIGIENE", hours: 10 },
    ],

    "Seguridad": [
      { name: "SEGURIDAD EN EL USO Y OPERACIÓN DE GRÚAS Y MAQUINARIA", hours: 16 },
      { name: "EQUIPO DE PROTECCIÓN PERSONAL", hours: 8 },
      { name: "SEGURIDAD EN EL USO DE HERRAMIENTAS MANUALES Y ELÉCTRICAS", hours: 8 },
      { name: "SISTEMA GLOBALMENTE ARMONIZADO (SGA)", hours: 8 },
      { name: "OPERACIÓN DE PLATAFORMAS DE ELEVACIÓN", hours: 8 },
      { name: "USO Y MANEJO SEGURO DE AMONIACO", hours: 10 },
      { name: "TRABAJOS EN CALIENTE (CORTE Y SOLDADURA)", hours: 8 },
      { name: "BLOQUEO Y ETIQUETADO (LOTO)", hours: 8 },
      { name: "MANEJO Y USO DE EXTINTORES", hours: 8 },
      { name: "SEGURIDAD EN LA OPERACIÓN DE GRÚAS VIAJERAS Y POLIPASTOS", hours: 12 },
      { name: "TRABAJOS EN ESPACIOS CONFINADOS", hours: 10 },
      { name: "RADIACIONES IONIZANTES (NOM-012-STPS-2012)", hours: 8 },
      { name: "CONSTRUCCIÓN - CONDICIONES DE SEGURIDAD Y SALUD EN EL TRABAJO (NOM-031-STPS-2011)", hours: 16 },
      { name: "USO DE EQUIPO AIRE AUTÓNOMO (ERA)", hours: 8 },
      { name: "FACTORES DE RIESGO ERGONÓMICOS (NOM-036-STPS-2018)", hours: 8 },
      { name: "ZONA ATEX (ATMÓSFERAS EXPLOSIVAS)", hours: 8 },
      { name: "MANIOBRAS E IZAJES DE CARGAS", hours: 8 },
      { name: "FORMACIÓN DE MULTIBRIGADAS (PRIMEROS AUXILIOS, COMBATE CONTRAINCENDIOS, EVACUACIÓN, BÚSQUEDA Y RESCATE)", hours: 24 },
      { name: "ARMADO Y DESARMADO DE ANDAMIOS / ANDAMIERO", hours: 8 },
      { name: "ESLINGA / DORMANIMBRISTA (MANEJO SEGURO DE CARGAS)", hours: 8 },
      { name: "MANEJO A LA DEFENSIVA", hours: 8 },
      { name: "NOM-020-STPS-2011. RECIPIENTES SUJETOS A PRESIÓN, RECIPIENTES CRIOGÉNICOS Y GENERADORES DE VAPOR O CALDERAS - FUNCIONAMIENTO Y CONDICIONES DE SEGURIDAD", hours: 8 },
    ],

    "Operación de máquinas y herramientas": [
      { name: "OPERACIÓN DE MONTACARGAS", hours: 8 },
      { name: "OPERACIÓN DE MAQUINARIA PESADA", hours: 16 },
    ],

    "Electricidad general": [
      { name: "TRABAJOS ELÉCTRICOS", hours: 8 },
    ],

    "Salud": [
      { name: "PRIMEROS AUXILIOS", hours: 8 },
    ],

    "Higiene y seguridad en el trabajo": [
      { name: "LEAN MANUFACTURING Y TÉCNICA 5'S", hours: 8 },
      { name: "NOM-035 - FACTORES DE RIESGO PSICOSOCIAL EN EL TRABAJO - IDENTIFICACIÓN, ANÁLISIS Y PREVENCIÓN", hours: 8 },
      { name: "NOM-030-STPS-2009. SERVICIOS PREVENTIVOS DE SEGURIDAD Y SALUD EN EL TRABAJO - FUNCIONES Y ACTIVIDADES", hours: 8 },
      { name: "NOM-026-STPS-2008. COLORES Y SEÑALES DE SEGURIDAD E HIGIENE, E IDENTIFICACIÓN DE RIESGOS POR FLUIDOS CONDUCIDOS EN TUBERÍA", hours: 8 },
      { name: "NOM-019-STPS-2011. COMISIONES DE SEGURIDAD E HIGIENE - CONSTITUCIÓN, INTEGRACIÓN, ORGANIZACIÓN Y FUNCIONAMIENTO", hours: 8 },
      { name: "NOM-011-STPS-2001. CONDICIONES DE SEGURIDAD E HIGIENE EN LOS CENTROS DE TRABAJO DONDE SE GENERE RUIDO", hours: 8 },
    ],
  };

  // Helpers
  function setCoursePlaceholder(text) {
    courseSelect.innerHTML = "";
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = text;
    opt.disabled = true;
    opt.selected = true;
    courseSelect.appendChild(opt);
  }

  function fillCoursesByProgram(program) {
    const courses = PROGRAMS[program] || [];

    if (!courses.length) {
      setCoursePlaceholder("No hay cursos en este programa…");
      courseSelect.disabled = true;
      return;
    }

    setCoursePlaceholder("Selecciona un curso…");

    courses.forEach(({ name, hours }) => {
      const opt = document.createElement("option");
      opt.value = name; // ✅ lo que se envía
      opt.textContent = `${name} (${hours} hrs)`; // ✅ lo que se ve
      opt.dataset.hours = String(hours); // opcional
      courseSelect.appendChild(opt);
    });

    courseSelect.disabled = false;
  }

  // Init program select
  // (Opcional) deja un placeholder si tu HTML no lo trae
  if (!programSelect.querySelector('option[value=""]')) {
    const ph = document.createElement("option");
    ph.value = "";
    ph.textContent = "Selecciona un programa…";
    ph.disabled = true;
    ph.selected = true;
    programSelect.prepend(ph);
  }

  // Fill programs
  Object.keys(PROGRAMS).forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p;
    opt.textContent = p;
    programSelect.appendChild(opt);
  });

  // Init courses disabled
  setCoursePlaceholder("Primero elige un programa…");
  courseSelect.disabled = true;

  // On program change -> fill courses
  programSelect.addEventListener("change", () => {
    fillCoursesByProgram(programSelect.value);
  });

  // UX: status message (Formspree)
  form.addEventListener("submit", async (e) => {
    const action = form.getAttribute("action") || "";
    const isFormspree = action.includes("formspree.io");

    if (!isFormspree) return; // deja que el backend maneje normal

    e.preventDefault();

    if (status) status.textContent = "Enviando…";

    try {
      const formData = new FormData(form);
      const res = await fetch(action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        form.reset();
        setCoursePlaceholder("Primero elige un programa…");
        courseSelect.disabled = true;

        if (status) status.textContent = "✅ ¡Listo! Recibimos tu solicitud. Te contactaremos pronto.";
      } else {
        if (status) status.textContent = "❌ No se pudo enviar. Intenta de nuevo o revisa el endpoint.";
      }
    } catch (err) {
      if (status) status.textContent = "❌ Error de red. Intenta de nuevo.";
    }
  });
});
