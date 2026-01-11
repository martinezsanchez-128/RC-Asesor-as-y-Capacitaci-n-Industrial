// lang.js
(() => {
  const STORAGE_KEY = "rc_lang";
  const DEFAULT_LANG = "es";

  // ---------- DICCIONARIO ----------
  const translations = {
    es: {
      // ====== PAGE ======
      "page.title": "RC Asesorías y Capacitación Industrial",

      // ====== HEADER / NEWS ======
      "news.prev": "Noticia anterior",
      "news.next": "Siguiente noticia",
      "news.item1": "Contáctanos por Teléfono: Monterrey: (81) 81.89.07.20",
      "news.item2": "¡Cambia tu futuro ahora!",

      "nav.aria": "Navegación principal",
      "nav.goHome": "Ir al inicio",
      "nav.logoAlt": "Logo de RC Asesorías y Capacitación Industrial",
      "nav.openMenu": "Abrir menú",

      "brand.line1": "Asesorías y Capacitación",
      "brand.line2": "Industrial.",

      "nav.home": "RC Inicio",
      "nav.programs": "Programas",
      "nav.specialized": "Servicios Especializados",
      "nav.whyUs": "¿Por qué elegirnos?",
      "nav.instructors": "Instructores",
      "nav.contact": "Contacto",

      "lang.current": "ES",

      // ====== INDEX - MV CAROUSEL ======
      "mv.who.title": "¿Quiénes Somos?",
      "mv.who.text":
        "Somos una Empresa Mexicana que ponemos a su disposición nuestros servicios de Asesoría, Capacitación y Servicios industriales especializado en mantenimiento y reparación, además contamos con el servicio de venta de refacciones y equipos industriales. \n\nPara lo cual tenemos personal capacitado, con experiencia y con conocimiento de asesoría, capacitación, funcionamiento, reparación y mantenimiento en las diferentes áreas industriales. \n\nNuestros servicios están a su disposición y estamos en espera de que nos brinde la oportunidad de prestarles el mejor servicio y la más alta calidad.",
      "mv.mission.title": "Misión",
      "mv.mission.text":
        "Brindar un servicio eficiente y de calidad, manteniendo a nuestros clientes con la comodidad y seguridad, dándoles la confianza en nuestros costos competitivos y la experiencia en el asesoramiento, capacitación y mantenimiento o reparación de sus necesidades.",
      "mv.vision.title": "Visión",
      "mv.vision.text":
        "Convertirnos en una empresa reconocida dentro de la industria como líder en Asesoramiento, capacitación y servicios de mantenimiento industrial, por medio de la excepcional experiencia en los trabajos realizados que se les da a nuestros clientes.",
      "mv.values.title": "Nuestros valores",
      "mv.values.lead":
        "Nuestra política de calidad en el servicio está fundamentada en los siguientes valores:",
      "mv.values.security": "Seguridad",
      "mv.values.attention": "Atención",
      "mv.values.honesty": "Honestidad",
      "mv.values.comfort": "Comodidad",
      "mv.values.punctuality": "Puntualidad",
      "mv.values.cleanliness": "Limpieza",
      "mv.values.trust": "Confianza",
      "mv.values.presentation": "Presentación",
      "mv.controls.prev": "Anterior",
      "mv.controls.next": "Siguiente",

      // ====== INDEX - CARDS ======
      "cards.specialized.title": "Nuestros Servicios Especializados.",
      "cards.specialized.subtitle":
        "Pasa el cursor (o toca) sobre cada carta para ver más información.",

      "cards.card1.overlayTitle": "En este servicio:",
      "cards.card1.overlayText":
        "Capacitamos al personal para fortalecer la seguridad, el cumplimiento normativo y la prevención de riesgos en entornos industriales.",
      "cards.card1.title": "Asesorías y Capacitación Industrial presencial y en línea",

      "cards.card2.overlayTitle": "En este servicio:",
      "cards.card2.overlayText":
        "Preparamos brigadas y diseñamos planes de emergencia para actuar de forma rápida, organizada y eficiente ante cualquier incidente.",
      "cards.card2.title": "Formación de brigadas y Plan de Respuesta a Emergencias",

      "cards.card3.overlayTitle": "En este servicio:",
      "cards.card3.overlayText":
        "Diseñamos e instalamos señalética que cumple con la Normativa Mexicana, mejorando la identificación de riesgos y la seguridad en el área de trabajo.",
      "cards.card3.title": "Señalética conforme a la Normativa Mexicana",

      "cards.card4.overlayTitle": "En este servicio:",
      "cards.card4.overlayText":
        "Proveemos equipos certificados para la detección y combate de incendios, asegurando una respuesta oportuna ante emergencias.",
      "cards.card4.title": "Suministro de extintores y detectores de humo",

      "cards.card5.overlayTitle": "En este servicio:",
      "cards.card5.overlayText":
        "Realizamos mantenimiento preventivo y correctivo para garantizar el correcto funcionamiento de equipos y sistemas de seguridad.",
      "cards.card5.title": "Servicios de mantenimiento",

      // ====== INDEX - SERVICES CAROUSEL ======
      "svc.slide1.title": "Seguridad Industrial",
      "svc.slide1.text":
        "Programa enfocado en la identificación de riesgos, aplicación de normas de seguridad y prevención de accidentes, promoviendo entornos de trabajo seguros y eficientes.",
      "svc.slide2.title": "Seguridad",
      "svc.slide2.text":
        "Programa de Capacitación orientada a fortalecer la cultura de la seguridad, el autocuidado y las buenas prácticas para reducir incidentes y proteger al personal y las instalaciones.",
      "svc.slide3.title": "Operación de Máquinas y Herramientas",
      "svc.slide3.text":
        "Programa con Formación teórica y práctica para el uso correcto y seguro de máquinas y herramientas, minimizando riesgos y optimizando el desempeño operativo.",
      "svc.slide4.title": "Electricidad General",
      "svc.slide4.text":
        "Programa diseñado para comprender los principios básicos de la electricidad, el manejo seguro de instalaciones eléctricas y la prevención de riesgos eléctricos.",
      "svc.slide5.title": "Salud",
      "svc.slide5.text":
        "Programa de Capacitación enfocada en el cuidado integral de la salud del trabajador, promoviendo hábitos preventivos y la detección oportuna de riesgos laborales.",
      "svc.slide6.title": "Higiene y Seguridad en el Trabajo",
      "svc.slide6.text":
        "Programa orientado a la identificación y control de factores de riesgo físicos, químicos y biológicos, garantizando condiciones laborales seguras y saludables.",

      "svc.controls.prev": "Anterior",
      "svc.controls.next": "Siguiente",

      "svc.items.0.label": "Seguridad Industrial",
      "svc.items.1.label": "Seguridad",
      "svc.items.2.label": "MyH",
      "svc.items.3.label": "Electricidad",
      "svc.items.4.label": "Salud",
      "svc.items.5.label": "Higiene",

      // ====== CONTACT ======
      "contact.title": "Solicita tu inscripción",
      "contact.subtitle":
        "Déjanos tus datos, elige tu programa y el curso específico. Te contactamos para pago e inscripción.",

      "contact.info.title": "Atención",
      "contact.info.text":
        "Completa el formulario y en breve te responderemos con disponibilidad, costos y formas de pago.",

      "contact.bullets.1": "Programas industriales",
      "contact.bullets.2": "Modalidad presencial y en línea",
      "contact.bullets.3": "Respuesta rápida",

      "form.name.label": "Nombre *",
      "form.name.placeholder": "Tu nombre completo",
      "form.phone.label": "Teléfono *",
      "form.phone.placeholder": "Ej. 81 1234 5678",
      "form.email.label": "Correo *",
      "form.email.placeholder": "tucorreo@ejemplo.com",
      "form.company.label": "Empresa (opcional)",
      "form.company.placeholder": "Empresa / Planta / Área",
      "form.program.label": "Programa *",
      "form.program.option.default": "Selecciona un programa…",
      "form.course.label": "Curso *",
      "form.course.option.default": "Primero elige un programa…",
      "form.comments.label": "Comentarios",
      "form.comments.placeholder":
        "Cuéntanos tu horario preferido, modalidad (presencial/en línea), ciudad, etc.",
      "form.submit.button": "Enviar solicitud",
      "form.legal":
        "Al enviar aceptas ser contactado para información del curso y proceso de pago.",

      // ====== FOOTER ======
      "footer.title": "RC Asesorías y Capacitación Industrial",
      "footer.desc":
        "Capacitamos y certificamos personal con enfoque en seguridad industrial, operación segura y cumplimiento normativo, impulsando una cultura preventiva en empresas y trabajadores.",
      "footer.menu": "Menú",
      "footer.follow": "Síguenos",
      "footer.phone": "Monterrey: (81) 81.89.07.20",
      "footer.email": "ing.roldancanales@gmail.com",
      "footer.rights": "© 2026 RC Asesorías y Capacitación Industrial. Todos los derechos reservados.",

      "social.facebook": "Facebook",
      "social.instagram": "Instagram",
      "social.tiktok": "TikTok",
      "social.whatsapp": "WhatsApp",

      // ==========================================================
      // ====== PROGRAMAS.HTML (NUEVAS TRADUCCIONES) ======
      // ==========================================================

      // Title de la página programas
      "courses.pageTitle": "Programas y cursos | RC Asesorías y Capacitación Industrial",

      // HERO
      "courses.kicker": "Oferta de formación",
      "courses.title": "Programas y Cursos",
      "courses.subtitle":
        "Consulta nuestro catálogo de capacitación. Filtra por programa u horas y solicita información para fechas, modalidad y costos.",
      "courses.ctaPrimary": "Solicitar información",
      "courses.ctaSecondary": "Ver cursos",

      // STRIP
      "courses.strip.1.title": "Enfoque preventivo",
      "courses.strip.1.text": "Reduce riesgos con buenas prácticas y cumplimiento.",
      "courses.strip.2.title": "Capacitación aplicada",
      "courses.strip.2.text": "Contenido práctico para operación y seguridad.",
      "courses.strip.3.title": "Alineación normativa",
      "courses.strip.3.text": "Temas clave de NOM y estándares industriales.",

      // Section
      "courses.sectionTitle": "Cursos disponibles",
      "courses.sectionSubtitle":
        "Selecciona el curso de tu interés y solicita información para fechas, modalidad y costos.",

      // Controls (filtros)
      "programs.controls.searchLabel": "Buscar",
      "programs.controls.searchPlaceholder": "Ej. montacargas, LOTO, NOM-035…",
      "programs.controls.programLabel": "Programa",
      "programs.controls.allPrograms": "Todos",
      "programs.controls.hoursLabel": "Horas",
      "programs.controls.allHours": "Todas",
      "programs.controls.reset": "Limpiar",
      "programs.controls.results": "resultados",

      // Program labels (badges / selects)
      "program.seguridadIndustrial": "Seguridad industrial",
      "program.seguridad": "Seguridad",
      "program.operacionMaquinas": "Operación de máquinas y herramientas",
      "program.electricidadGeneral": "Electricidad general",
      "program.salud": "Salud",
      "program.higieneSeguridad": "Higiene y seguridad en el trabajo",

      // Common
      "hours.label": "Horas:",
      "courses.moreInfo": "Solicitar más información",

      // ====== Cursos (cards) ======
      "course.001.title": "Básico de seguridad industrial",
      "course.001.desc": "Introducción a riesgos comunes, buenas prácticas y reglas básicas para un entorno industrial seguro.",

      "course.002.title": "Trabajos en altura",
      "course.002.desc": "Uso correcto de arnés, líneas de vida y procedimientos para prevenir caídas y accidentes.",

      "course.003.title": "Prevención y protección contra incendios",
      "course.003.desc": "Identificación de riesgos de fuego, control de conatos y medidas de protección para emergencias.",

      "course.004.title": "Seguridad en el uso y operación de grúas y maquinaria",
      "course.004.desc": "Principios de operación segura, inspección previa y prevención de incidentes durante maniobras.",

      "course.005.title": "Equipo de protección personal (EPP)",
      "course.005.desc": "Selección, uso y cuidado del EPP según el riesgo para proteger al trabajador y cumplir lineamientos.",

      "course.006.title": "Seguridad en el uso de herramientas manuales y eléctricas",
      "course.006.desc": "Técnicas de uso seguro, inspección y prevención de lesiones por mal manejo de herramientas.",

      "course.007.title": "Formación de supervisor de seguridad industrial e higiene",
      "course.007.desc": "Rol del supervisor, recorridos, reportes y acciones preventivas para mantener condiciones seguras.",

      "course.008.title": "Sistema Globalmente Armonizado (SGA)",
      "course.008.desc": "Clasificación y comunicación de peligros químicos: etiquetas, pictogramas y hojas de seguridad.",

      "course.009.title": "Operación de montacargas",
      "course.009.desc": "Operación segura, estabilidad de carga, inspección diaria y maniobras para evitar accidentes.",

      "course.010.title": "Operación de maquinaria pesada",
      "course.010.desc": "Buenas prácticas de operación, zonas seguras, señalización y control de riesgos en sitio.",

      "course.011.title": "Operación de plataformas de elevación",
      "course.011.desc": "Inspección del equipo, uso de arnés y procedimientos para elevación segura en altura.",

      "course.012.title": "Uso y manejo seguro de amoniaco",
      "course.012.desc": "Riesgos del amoniaco, manejo seguro, EPP, control de fugas y respuesta a emergencias.",

      "course.013.title": "Trabajos eléctricos",
      "course.013.desc": "Riesgos eléctricos, medidas de control, herramientas básicas y prácticas seguras de trabajo.",

      "course.014.title": "Trabajos en caliente (corte y soldadura)",
      "course.014.desc": "Control de chispas y fuentes de ignición, permisos de trabajo y prevención de incendios.",

      "course.015.title": "Bloqueo y etiquetado (LOTO)",
      "course.015.desc": "Procedimientos para aislar energías peligrosas y evitar arranques inesperados durante mantenimiento.",

      "course.016.title": "Manejo y uso de extintores",
      "course.016.desc": "Tipos de fuego, selección de extintor y técnica de uso para control de conatos.",

      "course.017.title": "Seguridad en la operación de grúas viajeras y polipastos",
      "course.017.desc": "Inspección, señalización, límites de carga y maniobras seguras para izaje interno.",

      "course.018.title": "Trabajos en espacios confinados",
      "course.018.desc": "Evaluación de atmósferas, permisos, rescate y controles para ingreso seguro.",

      "course.019.title": "Radiaciones ionizantes (NOM-012-STPS-2012)",
      "course.019.desc": "Conceptos básicos, medidas de protección y control para minimizar exposición y riesgos.",

      "course.020.title": "Construcción: condiciones de seguridad y salud (NOM-031-STPS-2011)",
      "course.020.desc": "Requisitos y buenas prácticas de seguridad en obra: señalización, EPP y control de riesgos.",

      "course.021.title": "Uso de equipo de aire autónomo (ERA)",
      "course.021.desc": "Inspección, colocación y uso seguro del ERA en ambientes con riesgo respiratorio.",

      "course.022.title": "Primeros auxilios",
      "course.022.desc": "Evaluación inicial, atención básica, control de hemorragias y respuesta ante emergencias comunes.",

      "course.023.title": "Factores de riesgo ergonómicos (NOM-036-STPS-2018)",
      "course.023.desc": "Identificación de sobreesfuerzos, posturas y medidas para prevenir lesiones musculoesqueléticas.",

      "course.024.title": "Zona ATEX (atmósferas explosivas)",
      "course.024.desc": "Prevención de explosiones: clasificación de áreas, fuentes de ignición y controles básicos.",

      "course.025.title": "Maniobras e izajes de cargas",
      "course.025.desc": "Planeación de izajes, roles, señalero y control de riesgos durante levantamientos.",

      "course.026.title": "Lean Manufacturing y técnica 5S",
      "course.026.desc": "Orden y mejora continua con 5S para reducir desperdicio, mejorar seguridad y productividad.",

      "course.027.title": "Formación de multibrigadas (PA, contra incendios, evacuación, búsqueda y rescate)",
      "course.027.desc": "Entrenamiento integral para brigadas: respuesta coordinada, evacuación y rescate en emergencias.",

      "course.028.title": "Armado y desarmado de andamios / andamiero",
      "course.028.desc": "Montaje seguro, inspección, anclajes y normas básicas para andamios confiables.",

      "course.029.title": "Eslingador / maniobrista (manejo seguro de cargas)",
      "course.029.desc": "Selección de eslingas, ángulos de carga, señales y control de riesgos en maniobras.",

      "course.030.title": "NOM-035: factores de riesgo psicosocial",
      "course.030.desc": "Identificación, análisis y prevención de riesgos psicosociales en el entorno laboral.",

      "course.031.title": "NOM-030-STPS-2009: servicios preventivos de seguridad y salud",
      "course.031.desc": "Funciones y actividades de servicios preventivos para gestionar seguridad y salud en el trabajo.",

      "course.032.title": "NOM-026-STPS-2008: colores, señales e identificación por fluidos",
      "course.032.desc": "Uso de colores y señales de seguridad e higiene e identificación de riesgos por tuberías.",

      "course.033.title": "NOM-019-STPS-2011: comisiones de seguridad e higiene",
      "course.033.desc": "Constitución, integración y funcionamiento de comisiones para fortalecer la prevención.",

      "course.034.title": "NOM-011-STPS-2001: ruido en centros de trabajo",
      "course.034.desc": "Control del ruido, protección auditiva y medidas para reducir exposición en el trabajo.",

      "course.035.title": "Manejo a la defensiva",
      "course.035.desc": "Técnicas para anticipar riesgos, conducir con seguridad y reducir incidentes en ruta.",

      "course.036.title": "NOM-020-STPS-2011: recipientes a presión, criogénicos y calderas",
      "course.036.desc": "Condiciones de seguridad, operación y control de riesgos en equipos sujetos a presión.",
      // ====== PORQUERC.HTML (WHYRC) ======
"whyrc.pageTitle": "¿Por qué elegirnos? | RC Asesorías y Capacitación Industrial",

"whyrc.hero.eyebrow": "RC Asesorías y Capacitación Industrial",
"whyrc.hero.title": "¿Por qué elegirnos?",
"whyrc.hero.subtitle":
  "Capacitaciones industriales con enfoque práctico, cumplimiento normativo y atención ágil. Diseñamos experiencias presenciales y en línea para elevar la seguridad, el desempeño y la cultura preventiva.",
"whyrc.hero.ctaQuote": "Solicitar cotización",
"whyrc.hero.ctaServices": "Ver servicios",

"whyrc.kpis.brief": "¿Por qué Elegir RC?",
"whyrc.kpis.security.title": "Enfoque en seguridad",
"whyrc.kpis.security.desc": "Prevención, control y disciplina operativa.",
"whyrc.kpis.norm.title": "Cumplimiento normativo",
"whyrc.kpis.norm.desc": "Señalética y capacitación alineada a normativa mexicana.",
"whyrc.kpis.flex.title": "Modalidad flexible",
"whyrc.kpis.flex.desc": "Presencial y en línea, según tu operación.",
"whyrc.kpis.fast.title": "Respuesta rápida",
"whyrc.kpis.fast.desc": "Atención clara, seguimiento y orden en la entrega.",

"whyrc.pillars.title": "Lo que nos diferencia",
"whyrc.pillars.subtitle":
  "Un enfoque premium: metodología práctica, estructura clara, y resultados medibles. Esto es lo que hace que RC sea una elección segura para tu empresa.",
"whyrc.pillars.hint": "Pasa el cursor para ver más",

"whyrc.pillars.p1.title": "Experiencia real en planta",
"whyrc.pillars.p1.desc": "Capacitación aterrizada a operaciones, procesos y riesgos reales del trabajo.",
"whyrc.pillars.p2.title": "Orden y cumplimiento",
"whyrc.pillars.p2.desc": "Contenido y evidencias alineadas a normativa y buenas prácticas de seguridad.",
"whyrc.pillars.p3.title": "Metodología práctica",
"whyrc.pillars.p3.desc": "Dinámicas, casos, demostraciones y ejercicios para aprendizaje aplicable.",
"whyrc.pillars.p4.title": "Seguimiento y mejora",
"whyrc.pillars.p4.desc": "Recomendaciones claras para reforzar hábitos, controles y cultura preventiva.",
"whyrc.pillars.p5.title": "Trato profesional",
"whyrc.pillars.p5.desc": "Comunicación directa, puntualidad y entrega organizada por capacitación.",
"whyrc.pillars.p6.title": "Programas a la medida",
"whyrc.pillars.p6.desc": "Adaptamos objetivos, nivel y enfoque según puesto, área y necesidades.",

"whyrc.guarantee.title": "Lo que garantizamos",
"whyrc.guarantee.subtitle": "Una experiencia de capacitación seria, ordenada y útil para tu operación.",
"whyrc.guarantee.b1": "Contenido claro y aplicable",
"whyrc.guarantee.b2": "Ambiente profesional y dinámico",
"whyrc.guarantee.b3": "Material y guía para tu equipo",
"whyrc.guarantee.b4": "Enfoque en prevención y control",
"whyrc.guarantee.b5": "Atención y seguimiento post-curso",
"whyrc.guarantee.cta": "Quiero una propuesta",
"whyrc.guarantee.note": "Te respondemos con una propuesta clara y rápida.",

"whyrc.clients.title": "Clientes que ya confiaron",
"whyrc.clients.subtitle": "Hemos colaborado con empresas y proyectos de distintos giros y necesidades.",
"whyrc.clients.trust.title": "Confianza",
"whyrc.clients.trust.desc": "Repetición de clientes y recomendaciones por resultados.",
"whyrc.clients.impact.title": "Impacto",
"whyrc.clients.impact.desc": "Capacitación diseñada para reducir riesgos y elevar desempeño.",

"whyrc.final.title": "Haz que la capacitación se note en piso",
"whyrc.final.desc":
  "Cuéntanos tu necesidad (área, número de personas y modalidad) y armamos una propuesta a tu medida.",
"whyrc.final.cta": "Contactar ahora",

// ====== INSTRUCTORES.HTML ======
"instructors.pageTitle": "Instructor | RC Asesorías y Capacitación Industrial",
"instructors.title": "Nuestro Instructor",
"instructors.instructorName": "ING. Daroni Roldan Canales",
"instructors.role": "Instructor Industrial • Seguridad • Operación • Higiene",
"instructors.p1":
  "Instructor enfocado en capacitación industrial práctica, orientada a resultados. Su objetivo es reforzar procedimientos seguros, reducir riesgos y mejorar el desempeño operativo del personal en planta.",
"instructors.p2":
  "Las sesiones se apoyan en ejemplos reales, ejercicios guiados y evaluación por competencias, cuidando el cumplimiento y la aplicación directa en el puesto de trabajo.",
"instructors.p3":
  "Metodología clara, dinámica y adaptable al nivel del grupo, con seguimiento y recomendaciones para fortalecer la cultura de seguridad y orden.",
"instructors.ctaContact": "Solicitar capacitación",
"instructors.ctaCourses": "Ver cursos",
"instructors.photoAria": "Foto del instructor",
"instructors.photoAlt": "Instructor Daroni",


    },

    en: {
      // ====== PAGE ======
      "page.title": "RC Industrial Consulting & Training",

      // ====== HEADER / NEWS ======
      "news.prev": "Previous news",
      "news.next": "Next news",
      "news.item1": "Contact us by phone: Monterrey: (81) 81.89.07.20",
      "news.item2": "Change your future today!",

      "nav.aria": "Main navigation",
      "nav.goHome": "Go to home",
      "nav.logoAlt": "RC Industrial Consulting & Training logo",
      "nav.openMenu": "Open menu",

      "brand.line1": "Consulting & Training",
      "brand.line2": "Industrial.",

      "nav.home": "RC Home",
      "nav.programs": "Programs",
      "nav.specialized": "Specialized Services",
      "nav.whyUs": "Why choose us?",
      "nav.instructors": "Instructors",
      "nav.contact": "Contact",

      "lang.current": "EN",

      // ====== INDEX - MV CAROUSEL ======
      "mv.who.title": "Who We Are",
      "mv.who.text":
        "We are a Mexican company that offers industrial consulting, training, and specialized services in maintenance and repair. We also provide sales of industrial spare parts and equipment.\n\nWe have trained personnel with experience and knowledge in consulting, training, operation, repair, and maintenance across different industrial areas.\n\nOur services are at your disposal, and we look forward to the opportunity to provide you with the best service and the highest quality.",
      "mv.mission.title": "Mission",
      "mv.mission.text":
        "Provide efficient, high-quality service, keeping our clients comfortable and safe, giving them confidence through competitive pricing and our experience in consulting, training, and maintenance or repair tailored to their needs.",
      "mv.vision.title": "Vision",
      "mv.vision.text":
        "Become a recognized industry leader in consulting, training, and industrial maintenance services through the outstanding experience delivered in the work we provide to our clients.",
      "mv.values.title": "Our values",
      "mv.values.lead":
        "Our service quality policy is based on the following values:",
      "mv.values.security": "Safety",
      "mv.values.attention": "Support",
      "mv.values.honesty": "Honesty",
      "mv.values.comfort": "Comfort",
      "mv.values.punctuality": "Punctuality",
      "mv.values.cleanliness": "Cleanliness",
      "mv.values.trust": "Trust",
      "mv.values.presentation": "Professionalism",
      "mv.controls.prev": "Previous",
      "mv.controls.next": "Next",

      // ====== INDEX - CARDS ======
      "cards.specialized.title": "Our Specialized Services.",
      "cards.specialized.subtitle":
        "Hover (or tap) each card to see more information.",

      "cards.card1.overlayTitle": "In this service:",
      "cards.card1.overlayText":
        "We train staff to strengthen safety, regulatory compliance, and risk prevention in industrial environments.",
      "cards.card1.title": "On-site and online industrial consulting & training",

      "cards.card2.overlayTitle": "In this service:",
      "cards.card2.overlayText":
        "We prepare response teams and design emergency plans to act quickly, in an organized and effective way for any incident.",
      "cards.card2.title": "Emergency response teams & Emergency Response Plan",

      "cards.card3.overlayTitle": "In this service:",
      "cards.card3.overlayText":
        "We design and install signage that complies with Mexican regulations, improving hazard identification and workplace safety.",
      "cards.card3.title": "Signage compliant with Mexican regulations",

      "cards.card4.overlayTitle": "In this service:",
      "cards.card4.overlayText":
        "We provide certified equipment for fire detection and firefighting, ensuring timely response to emergencies.",
      "cards.card4.title": "Supply of fire extinguishers and smoke detectors",

      "cards.card5.overlayTitle": "In this service:",
      "cards.card5.overlayText":
        "We perform preventive and corrective maintenance to ensure the proper operation of safety equipment and systems.",
      "cards.card5.title": "Maintenance services",

      // ====== INDEX - SERVICES CAROUSEL ======
      "svc.slide1.title": "Industrial Safety",
      "svc.slide1.text":
        "Program focused on risk identification, applying safety standards, and accident prevention, promoting safe and efficient work environments.",
      "svc.slide2.title": "Safety",
      "svc.slide2.text":
        "Training program designed to strengthen safety culture, self-care, and best practices to reduce incidents and protect personnel and facilities.",
      "svc.slide3.title": "Machine & Tool Operation",
      "svc.slide3.text":
        "Program with theoretical and practical training for the correct and safe use of machines and tools, minimizing risks and improving operational performance.",
      "svc.slide4.title": "General Electricity",
      "svc.slide4.text":
        "Program designed to understand basic electrical principles, safely handle electrical installations, and prevent electrical hazards.",
      "svc.slide5.title": "Health",
      "svc.slide5.text":
        "Training program focused on comprehensive worker health care, promoting preventive habits and early detection of occupational risks.",
      "svc.slide6.title": "Occupational Hygiene & Safety",
      "svc.slide6.text":
        "Program focused on identifying and controlling physical, chemical, and biological risk factors, ensuring safe and healthy working conditions.",

      "svc.controls.prev": "Previous",
      "svc.controls.next": "Next",

      "svc.items.0.label": "Industrial Safety",
      "svc.items.1.label": "Safety",
      "svc.items.2.label": "M&T",
      "svc.items.3.label": "Electricity",
      "svc.items.4.label": "Health",
      "svc.items.5.label": "Hygiene",

      // ====== CONTACT ======
      "contact.title": "Request your enrollment",
      "contact.subtitle":
        "Leave your details, choose your program and the specific course. We'll contact you for payment and enrollment.",

      "contact.info.title": "Support",
      "contact.info.text":
        "Complete the form and we'll reply shortly with availability, pricing, and payment methods.",

      "contact.bullets.1": "Industrial programs",
      "contact.bullets.2": "On-site and online",
      "contact.bullets.3": "Fast response",

      "form.name.label": "Name *",
      "form.name.placeholder": "Your full name",
      "form.phone.label": "Phone *",
      "form.phone.placeholder": "e.g., (81) 1234 5678",
      "form.email.label": "Email *",
      "form.email.placeholder": "youremail@example.com",
      "form.company.label": "Company (optional)",
      "form.company.placeholder": "Company / Plant / Area",
      "form.program.label": "Program *",
      "form.program.option.default": "Select a program…",
      "form.course.label": "Course *",
      "form.course.option.default": "First choose a program…",
      "form.comments.label": "Comments",
      "form.comments.placeholder":
        "Tell us your preferred schedule, format (on-site/online), city, etc.",
      "form.submit.button": "Send request",
      "form.legal":
        "By sending, you agree to be contacted with course information and the payment process.",

      // ====== FOOTER ======
      "footer.title": "RC Industrial Consulting & Training",
      "footer.desc":
        "We train and certify personnel with a focus on industrial safety, safe operation, and regulatory compliance—promoting a preventive culture in companies and workers.",
      "footer.menu": "Menu",
      "footer.follow": "Follow us",
      "footer.phone": "Monterrey: (81) 81.89.07.20",
      "footer.email": "ing.roldancanales@gmail.com",
      "footer.rights": "© 2026 RC Industrial Consulting & Training. All rights reserved.",

      "social.facebook": "Facebook",
      "social.instagram": "Instagram",
      "social.tiktok": "TikTok",
      "social.whatsapp": "WhatsApp",

      // ==========================================================
      // ====== PROGRAMAS.HTML (NUEVAS TRADUCCIONES) ======
      // ==========================================================

      "courses.pageTitle": "Programs & Courses | RC Industrial Consulting & Training",

      // HERO
      "courses.kicker": "Training offer",
      "courses.title": "Programs & Courses",
      "courses.subtitle":
        "Browse our training catalog. Filter by program or hours and request info for dates, format, and pricing.",
      "courses.ctaPrimary": "Request information",
      "courses.ctaSecondary": "View courses",

      // STRIP
      "courses.strip.1.title": "Preventive approach",
      "courses.strip.1.text": "Reduce risk with best practices and compliance.",
      "courses.strip.2.title": "Practical training",
      "courses.strip.2.text": "Hands-on content for operations and safety.",
      "courses.strip.3.title": "Regulatory alignment",
      "courses.strip.3.text": "Key topics from NOM and industrial standards.",

      // Section
      "courses.sectionTitle": "Available courses",
      "courses.sectionSubtitle":
        "Choose the course you’re interested in and request info for dates, format, and pricing.",

      // Controls
      "programs.controls.searchLabel": "Search",
      "programs.controls.searchPlaceholder": "e.g., forklift, LOTO, NOM-035…",
      "programs.controls.programLabel": "Program",
      "programs.controls.allPrograms": "All",
      "programs.controls.hoursLabel": "Hours",
      "programs.controls.allHours": "All",
      "programs.controls.reset": "Clear",
      "programs.controls.results": "results",

      // Program labels
      "program.seguridadIndustrial": "Industrial safety",
      "program.seguridad": "Safety",
      "program.operacionMaquinas": "Machine & tool operation",
      "program.electricidadGeneral": "General electricity",
      "program.salud": "Health",
      "program.higieneSeguridad": "Occupational hygiene & safety",

      // Common
      "hours.label": "Hours:",
      "courses.moreInfo": "Request more information",

      // Courses (cards)
      "course.001.title": "Basic industrial safety",
      "course.001.desc": "Intro to common risks, best practices, and basic rules for a safe industrial environment.",

      "course.002.title": "Working at heights",
      "course.002.desc": "Proper harness use, lifelines, and procedures to prevent falls and accidents.",

      "course.003.title": "Fire prevention & protection",
      "course.003.desc": "Identify fire risks, control incipient fires, and apply emergency protection measures.",

      "course.004.title": "Safe operation of cranes and machinery",
      "course.004.desc": "Safe operation principles, pre-use inspections, and incident prevention during maneuvers.",

      "course.005.title": "Personal protective equipment (PPE)",
      "course.005.desc": "Selection, use, and care of PPE according to risk to protect workers and meet guidelines.",

      "course.006.title": "Safe use of hand and power tools",
      "course.006.desc": "Safe-use techniques, inspections, and injury prevention from improper tool handling.",

      "course.007.title": "Industrial safety & hygiene supervisor training",
      "course.007.desc": "Supervisor role, walkthroughs, reporting, and preventive actions to maintain safe conditions.",

      "course.008.title": "Globally Harmonized System (GHS)",
      "course.008.desc": "Chemical hazard classification and communication: labels, pictograms, and safety data sheets.",

      "course.009.title": "Forklift operation",
      "course.009.desc": "Safe operation, load stability, daily checks, and maneuvers to prevent accidents.",

      "course.010.title": "Heavy machinery operation",
      "course.010.desc": "Operational best practices, safe zones, signaling, and site risk control.",

      "course.011.title": "Aerial work platforms operation",
      "course.011.desc": "Equipment inspection, harness use, and procedures for safe elevation work.",

      "course.012.title": "Safe handling of ammonia",
      "course.012.desc": "Ammonia hazards, safe handling, PPE, leak control, and emergency response.",

      "course.013.title": "Electrical work",
      "course.013.desc": "Electrical hazards, control measures, basic tools, and safe work practices.",

      "course.014.title": "Hot work (cutting & welding)",
      "course.014.desc": "Control sparks/ignition sources, work permits, and fire prevention measures.",

      "course.015.title": "Lockout/Tagout (LOTO)",
      "course.015.desc": "Procedures to isolate hazardous energy and prevent unexpected start-up during maintenance.",

      "course.016.title": "Fire extinguisher use and handling",
      "course.016.desc": "Fire classes, extinguisher selection, and usage technique for incipient fire control.",

      "course.017.title": "Safe operation of overhead cranes and hoists",
      "course.017.desc": "Inspection, signaling, load limits, and safe lifting maneuvers for internal hoisting.",

      "course.018.title": "Confined space work",
      "course.018.desc": "Atmosphere assessment, permits, rescue, and controls for safe entry.",

      "course.019.title": "Ionizing radiation (NOM-012-STPS-2012)",
      "course.019.desc": "Basics, protection measures, and controls to minimize exposure and risks.",

      "course.020.title": "Construction safety and health conditions (NOM-031-STPS-2011)",
      "course.020.desc": "Requirements and best practices on site: signage, PPE, and risk control.",

      "course.021.title": "Self-contained breathing apparatus (SCBA) use",
      "course.021.desc": "Inspection, donning, and safe use in environments with respiratory hazards.",

      "course.022.title": "First aid",
      "course.022.desc": "Initial assessment, basic care, bleeding control, and response to common emergencies.",

      "course.023.title": "Ergonomic risk factors (NOM-036-STPS-2018)",
      "course.023.desc": "Identify overexertion/postures and apply measures to prevent musculoskeletal injuries.",

      "course.024.title": "ATEX zones (explosive atmospheres)",
      "course.024.desc": "Explosion prevention: area classification, ignition sources, and basic controls.",

      "course.025.title": "Rigging and lifting operations",
      "course.025.desc": "Lift planning, roles, signaler basics, and risk control during lifts.",

      "course.026.title": "Lean Manufacturing & 5S technique",
      "course.026.desc": "Order and continuous improvement with 5S to reduce waste and improve safety/productivity.",

      "course.027.title": "Multi-brigade training (first aid, fire, evacuation, search & rescue)",
      "course.027.desc": "Comprehensive brigade training: coordinated response, evacuation, and rescue in emergencies.",

      "course.028.title": "Scaffold assembly/disassembly / scaffolder",
      "course.028.desc": "Safe assembly, inspection, anchoring, and basic rules for reliable scaffolds.",

      "course.029.title": "Slinger/rigger (safe load handling)",
      "course.029.desc": "Sling selection, load angles, signals, and risk control during maneuvers.",

      "course.030.title": "NOM-035: psychosocial risk factors",
      "course.030.desc": "Identify, analyze, and prevent psychosocial risks in the workplace.",

      "course.031.title": "NOM-030-STPS-2009: preventive safety and health services",
      "course.031.desc": "Functions and activities of preventive services to manage workplace safety and health.",

      "course.032.title": "NOM-026-STPS-2008: colors, signs & fluid identification",
      "course.032.desc": "Use of safety colors/signs and hazard identification via piping/fluids.",

      "course.033.title": "NOM-019-STPS-2011: safety and hygiene committees",
      "course.033.desc": "Creation, integration, and operation of committees to strengthen prevention.",

      "course.034.title": "NOM-011-STPS-2001: noise in workplaces",
      "course.034.desc": "Noise control, hearing protection, and measures to reduce exposure at work.",

      "course.035.title": "Defensive driving",
      "course.035.desc": "Techniques to anticipate risks, drive safely, and reduce road incidents.",

      "course.036.title": "NOM-020-STPS-2011: pressure vessels, cryogenics & boilers",
      "course.036.desc": "Safety conditions, operation, and risk control for equipment under pressure.",
      // ====== PORQUERC.HTML (WHYRC) ======
"whyrc.pageTitle": "Why choose us? | RC Industrial Consulting & Training",

"whyrc.hero.eyebrow": "RC Industrial Consulting & Training",
"whyrc.hero.title": "Why choose us?",
"whyrc.hero.subtitle":
  "Industrial training with a hands-on approach, regulatory compliance, and fast support. We design on-site and online experiences to improve safety, performance, and preventive culture.",
"whyrc.hero.ctaQuote": "Request a quote",
"whyrc.hero.ctaServices": "View services",

"whyrc.kpis.brief": "Why choose RC?",
"whyrc.kpis.security.title": "Safety-first approach",
"whyrc.kpis.security.desc": "Prevention, control, and operational discipline.",
"whyrc.kpis.norm.title": "Regulatory compliance",
"whyrc.kpis.norm.desc": "Signage and training aligned with Mexican regulations.",
"whyrc.kpis.flex.title": "Flexible delivery",
"whyrc.kpis.flex.desc": "On-site or online, depending on your operation.",
"whyrc.kpis.fast.title": "Fast response",
"whyrc.kpis.fast.desc": "Clear communication, follow-up, and organized delivery.",

"whyrc.pillars.title": "What sets us apart",
"whyrc.pillars.subtitle":
  "A premium approach: practical methodology, clear structure, and measurable results. That’s what makes RC a safe choice for your company.",
"whyrc.pillars.hint": "Hover to see more",

"whyrc.pillars.p1.title": "Real plant experience",
"whyrc.pillars.p1.desc": "Training grounded in real operations, processes, and workplace risks.",
"whyrc.pillars.p2.title": "Order & compliance",
"whyrc.pillars.p2.desc": "Content and evidence aligned with regulations and safety best practices.",
"whyrc.pillars.p3.title": "Hands-on methodology",
"whyrc.pillars.p3.desc": "Dynamics, cases, demos, and exercises for applicable learning.",
"whyrc.pillars.p4.title": "Follow-up & improvement",
"whyrc.pillars.p4.desc": "Clear recommendations to reinforce habits, controls, and preventive culture.",
"whyrc.pillars.p5.title": "Professional service",
"whyrc.pillars.p5.desc": "Direct communication, punctuality, and organized delivery per training session.",
"whyrc.pillars.p6.title": "Customized programs",
"whyrc.pillars.p6.desc": "We adapt goals and level based on role, area, and needs.",

"whyrc.guarantee.title": "What we guarantee",
"whyrc.guarantee.subtitle": "A serious, organized training experience that helps your operation.",
"whyrc.guarantee.b1": "Clear, actionable content",
"whyrc.guarantee.b2": "Professional, engaging environment",
"whyrc.guarantee.b3": "Materials and guidance for your team",
"whyrc.guarantee.b4": "Focus on prevention and control",
"whyrc.guarantee.b5": "Post-training support and follow-up",
"whyrc.guarantee.cta": "I want a proposal",
"whyrc.guarantee.note": "We’ll reply with a clear, fast proposal.",

"whyrc.clients.title": "Clients who trusted us",
"whyrc.clients.subtitle": "We’ve worked with companies and projects across different industries and needs.",
"whyrc.clients.trust.title": "Trust",
"whyrc.clients.trust.desc": "Repeat clients and referrals driven by results.",
"whyrc.clients.impact.title": "Impact",
"whyrc.clients.impact.desc": "Training designed to reduce risk and improve performance.",

"whyrc.final.title": "Make training show on the floor",
"whyrc.final.desc":
  "Tell us what you need (area, number of people, and format), and we’ll build a tailored proposal.",
"whyrc.final.cta": "Contact now",

// ====== INSTRUCTORES.HTML ======
"instructors.pageTitle": "Instructor | RC Industrial Consulting & Training",
"instructors.title": "Our Instructor",
"instructors.instructorName": "ENG. Daroni Roldan Canales",
"instructors.role": "Industrial Instructor • Safety • Operations • Hygiene",
"instructors.p1":
  "Instructor focused on practical, results-driven industrial training. The goal is to reinforce safe procedures, reduce risks, and improve on-the-floor operational performance.",
"instructors.p2":
  "Sessions rely on real examples, guided exercises, and competency-based assessment, ensuring compliance and direct application on the job.",
"instructors.p3":
  "Clear, dynamic methodology adaptable to the group’s level, with follow-up and recommendations to strengthen safety culture and order.",
"instructors.ctaContact": "Request training",
"instructors.ctaCourses": "View courses",
"instructors.photoAria": "Instructor photo",
"instructors.photoAlt": "Instructor Daroni",


    },
  };

  // ---------- HELPERS ----------
  const normalizeLang = (lang) => {
    if (!lang) return DEFAULT_LANG;
    const l = String(lang).toLowerCase();
    if (l === "es" || l === "es-mx" || l === "spanish") return "es";
    if (l === "en" || l === "en-us" || l === "english") return "en";
    if (String(lang).toUpperCase() === "ES") return "es";
    if (String(lang).toUpperCase() === "EN") return "en";
    return DEFAULT_LANG;
  };

  const getCurrentLang = () => {
    return normalizeLang(localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG);
  };

  const setCurrentLang = (lang) => {
    localStorage.setItem(STORAGE_KEY, normalizeLang(lang));
  };

  const getTranslation = (lang, key) => {
    const pack = translations[lang] || translations[DEFAULT_LANG] || {};
    return pack[key];
  };

  const setNodeTextPreserveBreaks = (el, text) => {
    if (typeof text === "string" && text.includes("\n")) {
      el.innerHTML = text
        .split("\n")
        .map((line) => line.trim())
        .join("<br>");
      return;
    }
    el.textContent = text;
  };

  // ---------- CORE ----------
  function applyTranslations(lang = getCurrentLang()) {
    const L = normalizeLang(lang);

    // 1) <title>
    const titleEl = document.querySelector("title[data-i18n]");
    if (titleEl) {
      const key = titleEl.getAttribute("data-i18n");
      const t = getTranslation(L, key);
      if (t) document.title = t;
    }

    // 2) nodes
    const nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;

      const t = getTranslation(L, key);
      if (t == null) return;

      const attr = el.getAttribute("data-i18n-attr");
      if (attr) {
        el.setAttribute(attr, t);
        return;
      }
      setNodeTextPreserveBreaks(el, t);
    });

    // 3) switcher label (si existe)
    const currentLabel = document.querySelector(
      ".language-switcher .selected-lang [data-i18n='lang.current']"
    );
    if (currentLabel) currentLabel.textContent = L === "es" ? "ES" : "EN";

    document.documentElement.setAttribute("lang", L);

    // ✅ avisar al resto (programas.js puede re-filtrar)
    document.dispatchEvent(new CustomEvent("language:changed", { detail: { lang: L } }));
  }

  function setLanguage(lang) {
    const L = normalizeLang(lang);
    setCurrentLang(L);
    applyTranslations(L);
  }

  // ---------- SWITCHER HOOK ----------
  function bindLanguageSwitcher() {
    const options = document.querySelectorAll(
      ".language-switcher .lang-options [data-lang]"
    );
    if (!options.length) return;

    options.forEach((opt) => {
      opt.addEventListener("click", () => {
        const raw = opt.getAttribute("data-lang");
        setLanguage(raw);
      });
    });
  }

  // Expose
  window.applyTranslations = applyTranslations;
  window.setLanguage = setLanguage;
  window.getLanguage = getCurrentLang;
  window.__bindLanguageSwitcher = bindLanguageSwitcher;

  // ---------- INIT ----------
  document.addEventListener("DOMContentLoaded", () => {
    applyTranslations(getCurrentLang());
    bindLanguageSwitcher();
  });

  // ✅ CLAVE: cuando se inyecta header/footer con load-components.js
  document.addEventListener("header:loaded", () => {
    applyTranslations(getCurrentLang());
    bindLanguageSwitcher();
  });
  document.addEventListener("footer:loaded", () => {
    applyTranslations(getCurrentLang());
  });
})();
