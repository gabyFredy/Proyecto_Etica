const PREGUNTAS = [
  // ---------- UNIDAD I: FUNDAMENTOS DE LA ÉTICA EN LAS TIC ----------
  {
    unidad: "Unidad I",
    mision: "Misión 1: El dilema del becario",
    contexto: "Entorno laboral — Startup de software",
    escenario: "Eres desarrollador júnior en una startup. Tu jefe te pide copiar el código de una app competidora y 'adaptarlo'. El equipo necesita entregar en 3 días o perderá un cliente importante.",
    opciones: [
      { texto: "Copiar el código y modificarlo para no ser detectado.", puntos: 0 },
      { texto: "Negarte y proponer reutilizar librerías de código abierto con licencia compatible.", puntos: 25 },
      { texto: "Copiar solo un módulo y documentarlo como 'inspiración'.", puntos: 5 },
      { texto: "No hacer nada y esperar instrucciones por escrito.", puntos: 10 }
    ],
    correcta: 1,
    retroalimentacion: "La ética en el desarrollo de software exige respetar la propiedad intelectual y las licencias. Reutilizar librerías de código abierto (open source) con licencia compatible es legal y ético, además de una buena práctica de ingeniería.",
    fundamentoLegal: "Fundamento: Unidad I — Ética en el desarrollo de software. Ley Federal del Derecho de Autor (LFDA) y licencias de software (GPL, MIT, Apache)."
  },
  {
    unidad: "Unidad I",
    mision: "Misión 1: El dilema del becario",
    contexto: "Comunicación digital",
    escenario: "Un compañero de trabajo difunde en el grupo de WhatsApp de la oficina un meme ofensivo sobre una compañera. Varios se ríen. Tú eres testigo.",
    opciones: [
      { texto: "Reírte también para encajar con el equipo.", puntos: 0 },
      { texto: "Ignorar el mensaje y no decir nada.", puntos: 5 },
      { texto: "Señalar que el meme constituye ciberacoso y discriminación, y pedir al compañero que lo elimine.", puntos: 25 },
      { texto: "Salir del grupo de WhatsApp sin explicación.", puntos: 10 }
    ],
    correcta: 2,
    retroalimentacion: "El ciberacoso y la discriminación son dilemas éticos en el uso de las TIC. Una respuesta ética implica actuar: identificar la conducta como inaceptable y contribuir a detenerla, no normalizarla.",
    fundamentoLegal: "Fundamento: Unidad I — Dilemas éticos en el uso de las TIC (ciberacoso y discriminación). Ley Federal para Prevenir y Eliminar la Discriminación (LFPED)."
  },
  {
    unidad: "Unidad I",
    mision: "Misión 1: El dilema del becario",
    contexto: "Toma de decisiones éticas",
    escenario: "Descubres que un compañero envía datos de clientes a su correo personal para 'trabajar desde casa'. El reglamento interno lo prohíbe.",
    opciones: [
      { texto: "Reportar la conducta según el procedimiento interno de cumplimiento normativo.", puntos: 25 },
      { texto: "Hablar primero con él y pedirle que se detenga sin reportarlo.", puntos: 15 },
      { texto: "No meterte: no es tu problema.", puntos: 0 },
      { texto: "Reportarlo públicamente en el chat grupal del equipo.", puntos: 5 }
    ],
    correcta: 0,
    retroalimentacion: "Los modelos de toma de decisiones éticas establecen seguir los canales formales de cumplimiento normativo (compliance). El reporte confidencial por la vía correcta protege al cliente y al trabajador.",
    fundamentoLegal: "Fundamento: Unidad I — Toma de decisiones éticas y cumplimiento normativo (políticas y procedimientos internos)."
  },

  // ---------- UNIDAD II: DATOS PERSONALES Y DERECHO DE LA PROPIEDAD ----------
  {
    unidad: "Unidad II",
    mision: "Misión 2: Los datos que no eran tuyos",
    contexto: "Protección de datos personales",
    escenario: "Tu empresa lanza una app de fitness que solicita acceso a la ubicación en todo momento, contactos y cámara, sin explicar para qué. El equipo de marketing quiere 'todos los datos posibles'.",
    opciones: [
      { texto: "Solicitar solo los datos necesarios y mostrar un aviso de privacidad claro con finalidades específicas.", puntos: 30 },
      { texto: "Solicitar todo, porque el usuario acepta los términos.", puntos: 5 },
      { texto: "Pedir solo ubicación sin aviso de privacidad para no 'complicar' la UX.", puntos: 0 },
      { texto: "Recabar todos los datos pero anonimizarlos después.", puntos: 15 }
    ],
    correcta: 0,
    retroalimentacion: "El principio de finalidad y minimización de datos exige recabar únicamente lo necesario, informar las finalidades específicas y obtener consentimiento expreso mediante un aviso de privacidad.",
    fundamentoLegal: "Fundamento: Unidad II — Protección de datos personales. Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), art. 6-11."
  },
  {
    unidad: "Unidad II",
    mision: "Misión 2: Los datos que no eran tuyos",
    contexto: "Derecho de autor vs. patente",
    escenario: "Has desarrollado un algoritmo de recomendación. Un compañero te dice que 'patentes el código' para protegerlo. ¿Cuál es la figura jurídica correcta en México?",
    opciones: [
      { texto: "Patentar el código fuente: es una invención tecnológica.", puntos: 0 },
      { texto: "Registrar el software bajo derecho de autor (LFDA); el código es obra literaria protegida.", puntos: 30 },
      { texto: "Registrar el nombre del algoritmo como marca comercial y nada más.", puntos: 5 },
      { texto: "No se puede proteger el software en México.", puntos: 0 }
    ],
    correcta: 1,
    retroalimentacion: "En México, el software se protege por derecho de autor conforme a la LFDA (es obra asimilada a literaria). Las patentes protegen invenciones con novedad, actividad inventiva y aplicación industrial, no el código como tal.",
    fundamentoLegal: "Fundamento: Unidad II — Ley Federal del Derecho de Autor (LFDA), arts. 101-113. Distinción con la Ley Federal de Protección a la Propiedad Industrial (LFPPI)."
  },
  {
    unidad: "Unidad II",
    mision: "Misión 2: Los datos que no eran tuyos",
    contexto: "Libertad de expresión y derecho de petición",
    escenario: "Un usuario exige por escrito el acceso, rectificación y eliminación de sus datos a tu empresa, invocando sus derechos ARCO. El área jurídica pregunta cómo proceder.",
    opciones: [
      { texto: "Ignorar la solicitud: no es una obligación legal.", puntos: 0 },
      { texto: "Atenderla en los plazos legales (20 días hábiles), acreditar identidad y responder por escrito.", puntos: 30 },
      { texto: "Responder por teléfono sin documento ni plazo.", puntos: 5 },
      { texto: "Cobrarle una tarifa para acceder a sus datos.", puntos: 0 }
    ],
    correcta: 1,
    retroalimentacion: "Los derechos ARCO (Acceso, Rectificación, Cancelación y Oposición) deben atenderse en los plazos y formas que marca la LFPDPPP (20 días hábiles para respuesta). Es una manifestación del derecho de petición y del derecho a la información.",
    fundamentoLegal: "Fundamento: Unidad II — LFPDPPP (derechos ARCO), Constitución (art. 6 y 8: libertad de expresión y derecho de petición)."
  },

  // ---------- UNIDAD III: DELITOS INFORMÁTICOS ----------
  {
    unidad: "Unidad III",
    mision: "Misión 3: El ataque invisible",
    contexto: "Delitos contra el patrimonio",
    escenario: "Recibes un correo que suplanta al banco: pide 'verificar' tu contraseña en un enlace. Es phishing. Un compañero, sin saberlo, ya ingresó sus datos.",
    opciones: [
      { texto: "Reportar el correo al banco y a la autoridad (FGR/Ciberdelincuencia), alertar al equipo y cambiar contraseñas.", puntos: 30 },
      { texto: "Borrar el correo y no decir nada.", puntos: 0 },
      { texto: "Reenviarlo a todos para que 'estén prevenidos'.", puntos: 5 },
      { texto: "Entrar al enlace para comprobar si es real.", puntos: 0 }
    ],
    correcta: 0,
    retroalimentacion: "El phishing es un delito contra el patrimonio (estafa/defraudación) tipificado en el Código Penal Federal y en las leyes estatales. Actuar éticamente implica reportar, alertar y aplicar medidas de prevención.",
    fundamentoLegal: "Fundamento: Unidad III — Delitos contra el patrimonio (estafa, defraudación). Código Penal Federal; Ley de Ciberseguridad (marco en desarrollo) y Convenio de Budapest."
  },
  {
    unidad: "Unidad III",
    mision: "Misión 3: El ataque invisible",
    contexto: "Propiedad intelectual",
    escenario: "Una empresa vende 'cursos' que en realidad son copias no autorizadas de software de diseño y libros digitales. Te ofrecen una comisión por distribuir el catálogo.",
    opciones: [
      { texto: "Aceptar: solo distribuyes, no pirateas tú.", puntos: 0 },
      { texto: "Rechazar y denunciar la piratería ante la autoridad competente (IMPI, FGR).", puntos: 30 },
      { texto: "Aceptar solo un par de ventas y luego salir.", puntos: 0 },
      { texto: "Advertir a la empresa pero no denunciar.", puntos: 10 }
    ],
    correcta: 1,
    retroalimentacion: "La distribución no autorizada de software y obras protegidas constituye un delito contra la propiedad intelectual (LFDA, LFPPI). La responsabilidad es solidaria: distribuir también es delito.",
    fundamentoLegal: "Fundamento: Unidad III — Delitos contra la propiedad intelectual. LFDA (arts. 424-429 bis), LFPPI."
  },
  {
    unidad: "Unidad III",
    mision: "Misión 3: El ataque invisible",
    contexto: "IA y responsabilidad",
    escenario: "Tu equipo entrena un modelo de IA para contratación con datos históricos sesgados (mayoría de hombres contratados). El modelo empieza a rechazar candidatas mujeres. El cliente pide 'lanzarlo ya'.",
    opciones: [
      { texto: "Lanzarlo: el modelo aprende de datos reales, no es culpa del algoritmo.", puntos: 0 },
      { texto: "Detener el despliegue, auditar el sesgo, diversificar datos y documentar la mitigación antes de lanzar.", puntos: 30 },
      { texto: "Lanzarlo solo para puestos de menor responsabilidad.", puntos: 0 },
      { texto: "Añadir un campo de 'sexo' y filtrar manualmente.", puntos: 5 }
    ],
    correcta: 1,
    retroalimentacion: "Los sesgos algorítmicos producen discriminación. La ética en IA exige auditar sesgos, documentar decisiones y no desplegar sistemas que vulneren derechos (principios de justicia, transparencia y responsabilidad).",
    fundamentoLegal: "Fundamento: Unidad III — Responsabilidad social y marcos regulatorios de IA; principios de la UNESCO sobre IA. Constitución art. 1 (no discriminación)."
  },

  // ---------- UNIDAD IV: APLICACIONES DE LA ÉTICA Y LA LEGISLACIÓN EN TIC ----------
  {
    unidad: "Unidad IV",
    mision: "Misión 4: El mundo real",
    contexto: "Redes sociales y desinformación",
    escenario: "Tu startup diseña una red social. Un influencer difunde noticias falsas que ya causaron disturbios locales. La dirección quiere 'no moderar' para no perder usuarios.",
    opciones: [
      { texto: "No moderar: la libertad de expresión es absoluta.", puntos: 0 },
      { texto: "Implementar políticas de moderación con criterios claros, verificación de datos y transparencia, respetando la libertad de expresión.", puntos: 25 },
      { texto: "Eliminar todas las cuentas que publiquen cualquier cosa política.", puntos: 5 },
      { texto: "Solo moderar cuando la autoridad lo exija por escrito.", puntos: 10 }
    ],
    correcta: 1,
    retroalimentacion: "La libertad de expresión no es absoluta: tiene límites (derecho al honor, a la propia imagen, a la información veraz). La moderación transparente y basada en políticas públicas equilibra derechos.",
    fundamentoLegal: "Fundamento: Unidad IV — Ética en redes sociales y desinformación. Constitución art. 6; jurisprudencia de la SCJN sobre libertad de expresión."
  },
  {
    unidad: "Unidad IV",
    mision: "Misión 4: El mundo real",
    contexto: "Licenciamiento Copyright vs. Copyleft",
    escenario: "Vas a liberar una librería de tu autoría. Quieres que cualquiera pueda usarla, modificarla y que las mejoras también sean libres. ¿Qué licencia eliges?",
    opciones: [
      { texto: "Copyright tradicional: 'todos los derechos reservados'.", puntos: 5 },
      { texto: "Copyleft (GPL/AGPL): permite usar, modificar y exige que las obras derivadas compartan la misma licencia.", puntos: 25 },
      { texto: "Dominio público sin condiciones, renunciando a toda autoría.", puntos: 15 },
      { texto: "Una licencia privada inventada por ti sin asesoría legal.", puntos: 5 }
    ],
    correcta: 1,
    retroalimentacion: "El Copyleft (GPL) garantiza las cuatro libertades del software libre y exige que las obras derivadas mantengan la misma licencia, preservando el ecosistema abierto.",
    fundamentoLegal: "Fundamento: Unidad IV — Licenciamiento (Copyright/Copyleft). LFDA; licencias GPL, AGPL, MIT, CC."
  },
  {
    unidad: "Unidad IV",
    mision: "Misión 4: El mundo real",
    contexto: "Comercio electrónico y protección al consumidor",
    escenario: "Tu tienda en línea vende suscripciones. Un cliente pide cancelar y reembolso porque el servicio no cumplió lo prometido. El área comercial quiere 'ignorarlo'.",
    opciones: [
      { texto: "Ignorarlo: aceptó los términos y condiciones.", puntos: 0 },
      { texto: "Atender la reclamación, respetar el derecho de revocación y reembolsar conforme a la LFPC y el Código de Comercio.", puntos: 25 },
      { texto: "Ofrecer un cupón en lugar de reembolso, sin informar el derecho de revocación.", puntos: 10 },
      { texto: "Eliminar la cuenta del cliente para que no reclame.", puntos: 0 }
    ],
    correcta: 1,
    retroalimentacion: "El comercio electrónico está regulado: la Ley Federal de Protección al Consumidor (LFPC) reconoce el derecho de revocación (5 días hábiles en ventas a distancia) y obliga a informar condiciones claras. Ignorar al consumidor es una práctica abusiva.",
    fundamentoLegal: "Fundamento: Unidad IV — Comercio electrónico y protección al consumidor. LFPC arts. 56-58, 76 bis; Código de Comercio (comercio electrónico)."
  }
];