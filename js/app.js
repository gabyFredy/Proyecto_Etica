// ============================================================
// ÉticaTIC Quest — Lógica principal e interacción Brawl UI
// Licencia: CC BY-NC-SA 4.0
// ============================================================

const state = {
  indice: 0,
  puntaje: 0,
  nombre: "",
  respuestas: [], // {unidad, correcta, puntos}
  temaIndex: 0, // 0: AUTO, 1: CLARO, 2: OSCURO
  animReduced: false,
  escArmado: false,
  unidadFiltro: null, // null = todas las unidades; "Unidad I", "Unidad II", etc.
};

const TEMAS = [
  { label: "AUTO", attr: "" },
  { label: "CLARO", attr: "light" },
  { label: "OSCURO", attr: "dark" },
];

const NOMBRES_ALEATORIOS = [
  "Ada",
  "Alan",
  "Sofía",
  "Mateo",
  "Elena",
  "Diego",
  "Valeria",
  "Lucas",
];

// Elementos del DOM
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const pantallaInicio = $("#pantalla-inicio");
const pantallaJuego = $("#pantalla-juego");
const pantallaFinal = $("#pantalla-final");

const descText = $("#brawl-desc-text");
const screenTitle = $("#brawl-screen-title");
const btnTopVolver = $("#btn-top-volver");

const inputNombre = $("#nombre-jugador");
const visorText = $("#keypad-visor-text");
const checkPrivacidad = $("#acepto-privacidad");
const errorPrivacidad = $("#error-privacidad");

const rowPrivacidad = $("#row-privacidad");
const valPrivacidad = $("#val-privacidad");
const rowTema = $("#row-tema");
const valTema = $("#val-tema");
const rowAnimaciones = $("#row-animaciones");
const valAnimaciones = $("#val-animaciones");

// ---------- UTILIDAD: PREGUNTAS SEGÚN FILTRO DE UNIDAD ----------
function preguntasActivas() {
  return state.unidadFiltro
    ? PREGUNTAS.filter((p) => p.unidad === state.unidadFiltro)
    : PREGUNTAS;
}

// ---------- DESCRIPCIÓN CONTEXTUAL (CAJA CREMA) ----------
function setDescripcion(texto) {
  if (descText && texto) {
    descText.textContent = texto;
  }
}

function limpiarSeleccionVisual(contenedor) {
  $$(contenedor ? `${contenedor} .is-selected` : ".is-selected").forEach((el) =>
    el.classList.remove("is-selected")
  );
}

function vincularDescripciones(root = document) {
  root.querySelectorAll("[data-desc]").forEach((el) => {
    if (el.dataset.descBound) return;
    el.dataset.descBound = "1";

    const activar = () => {
      setDescripcion(el.dataset.desc);
      if (el.classList.contains("brawl-row") || el.classList.contains("opcion")) {
        const parentSelector = el.classList.contains("opcion") ? "#opciones" : "#lista-config";
        limpiarSeleccionVisual(parentSelector);
        if (!el.disabled) el.classList.add("is-selected");
      }
    };

    el.addEventListener("pointerenter", activar);
    el.addEventListener("focus", activar);
  });
}

// ---------- CAMBIO DE PANTALLAS CON BARRIDO Y REBOTE ----------
function getPantallaActiva() {
  if (pantallaJuego.classList.contains("activa")) return "juego";
  if (pantallaFinal.classList.contains("activa")) return "final";
  return "inicio";
}

function mostrarPantalla(destino) {
  [pantallaInicio, pantallaJuego, pantallaFinal].forEach((sec) => {
    sec.classList.remove("activa");
  });

  state.escArmado = false;

  if (destino === "juego") {
    pantallaJuego.classList.add("activa");
    btnTopVolver.hidden = false;
  } else if (destino === "final") {
    pantallaFinal.classList.add("activa");
    btnTopVolver.hidden = false;
    screenTitle.textContent = "RESULTADOS · REPUTACIÓN ÉTICA";
  } else {
    pantallaInicio.classList.add("activa");
    btnTopVolver.hidden = true;
    screenTitle.textContent = "SELECCIÓN DE MISIÓN · ÉTICATIC QUEST";
    setDescripcion("Explora las unidades, registra tu nombre y acepta la privacidad para iniciar.");
  }

  window.scrollTo({ top: 0, behavior: state.animReduced ? "auto" : "smooth" });
}

// ---------- PREFERENCIAS VISUALES Y PRIVACIDAD ----------
function sincronizarPrivacidad() {
  const aceptado = checkPrivacidad.checked;
  rowPrivacidad.setAttribute("aria-checked", String(aceptado));
  valPrivacidad.textContent = aceptado ? "ACEPTADO" : "PENDIENTE";
  if (aceptado) {
    errorPrivacidad.hidden = true;
  }
}

rowPrivacidad.addEventListener("click", () => {
  checkPrivacidad.checked = !checkPrivacidad.checked;
  sincronizarPrivacidad();
  setDescripcion(
    checkPrivacidad.checked
      ? "Aviso de Privacidad aceptado. Ya puedes iniciar las misiones."
      : "Aviso de Privacidad pendiente. Es necesario aceptarlo para iniciar."
  );
});

checkPrivacidad.addEventListener("change", sincronizarPrivacidad);

function aplicarTema(index) {
  state.temaIndex = (index + TEMAS.length) % TEMAS.length;
  const tema = TEMAS[state.temaIndex];
  if (tema.attr) {
    document.documentElement.setAttribute("data-theme", tema.attr);
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  valTema.textContent = tema.label;
}

rowTema.addEventListener("click", () => {
  aplicarTema(state.temaIndex + 1);
  setDescripcion(`Tema visual ajustado a modo ${TEMAS[state.temaIndex].label}.`);
});

function aplicarMovimiento(reducido) {
  state.animReduced = reducido;
  if (reducido) {
    document.documentElement.setAttribute("data-motion", "reduced");
    valAnimaciones.textContent = "REDUCIDO";
  } else {
    document.documentElement.removeAttribute("data-motion");
    valAnimaciones.textContent = "ACTIVO";
  }
}

rowAnimaciones.addEventListener("click", () => {
  aplicarMovimiento(!state.animReduced);
  setDescripcion(
    state.animReduced
      ? "Movimiento reducido activado para transiciones más estables."
      : "Animaciones de menú activadas."
  );
});

// Inicializar preferencia del sistema operativo
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  aplicarMovimiento(true);
}

// ---------- TECLADO MULTITAP BRAWL ----------
const multitap = {
  lastKeyEl: null,
  charIndex: 0,
  timerId: null,
  upperCase: true,
  timeoutMs: 900,
};

function syncVisorConInput() {
  const val = inputNombre.value;
  visorText.textContent = val.length > 0 ? val : "Jugador/a";
}

function commitMultitap() {
  if (multitap.timerId) {
    clearTimeout(multitap.timerId);
    multitap.timerId = null;
  }
  if (multitap.lastKeyEl) {
    multitap.lastKeyEl.classList.remove("is-active");
    multitap.lastKeyEl = null;
  }
  multitap.charIndex = 0;
}

function formatChar(ch) {
  return multitap.upperCase ? ch.toUpperCase() : ch.toLowerCase();
}

function handleMultitapKey(keyEl) {
  const chars = keyEl.dataset.chars;
  if (!chars) return;

  const current = inputNombre.value;
  const maxLen = Number(inputNombre.getAttribute("maxlength")) || 30;

  if (multitap.lastKeyEl === keyEl && multitap.timerId !== null && current.length > 0) {
    // Ciclar el carácter actual
    multitap.charIndex = (multitap.charIndex + 1) % chars.length;
    const nextChar = formatChar(chars[multitap.charIndex]);
    inputNombre.value = current.slice(0, -1) + nextChar;
  } else {
    // Nuevo carácter
    commitMultitap();
    if (current.length >= maxLen) {
      setDescripcion(`Límite de ${maxLen} caracteres alcanzado.`);
      return;
    }
    multitap.lastKeyEl = keyEl;
    multitap.charIndex = 0;
    const firstChar = formatChar(chars[0]);
    inputNombre.value = current + firstChar;
    keyEl.classList.add("is-active");
  }

  syncVisorConInput();

  clearTimeout(multitap.timerId);
  multitap.timerId = setTimeout(() => {
    commitMultitap();
  }, multitap.timeoutMs);
}

$("#keypad-grid").addEventListener("click", (e) => {
  const keyEl = e.target.closest(".keypad-key");
  if (!keyEl) return;

  if (keyEl.dataset.chars) {
    handleMultitapKey(keyEl);
    return;
  }

  if (keyEl.dataset.keyAction === "case") {
    commitMultitap();
    multitap.upperCase = !multitap.upperCase;
    $("#keypad-case-tag").textContent = multitap.upperCase ? "AA" : "aa";
    setDescripcion(
      multitap.upperCase
        ? "Modo de teclado multitap: MAYÚSCULAS."
        : "Modo de teclado multitap: minúsculas."
    );
  }
});

$("[data-key-action='backspace']").addEventListener("click", () => {
  commitMultitap();
  inputNombre.value = inputNombre.value.slice(0, -1);
  syncVisorConInput();
});

$("#keypad-ok-btn").addEventListener("click", () => {
  commitMultitap();
  syncVisorConInput();
  const nombreFinal = inputNombre.value.trim() || "Jugador/a";
  setDescripcion(`Nombre confirmado: ${nombreFinal}.`);
  if (checkPrivacidad.checked) {
    $("#btn-iniciar").focus();
  } else {
    rowPrivacidad.focus();
  }
});

$("#btn-random-name").addEventListener("click", () => {
  commitMultitap();
  const actual = inputNombre.value.trim();
  const candidatos = NOMBRES_ALEATORIOS.filter((n) => n !== actual);
  const elegido = candidatos[Math.floor(Math.random() * candidatos.length)];
  inputNombre.value = elegido;
  syncVisorConInput();
  setDescripcion(`Nombre aleatorio seleccionado: ${elegido}.`);
});

inputNombre.addEventListener("input", () => {
  commitMultitap();
  syncVisorConInput();
});

// ---------- SELECCIÓN DE UNIDAD DESDE EL MENÚ ----------
// Cada tile de unidad inicia el juego filtrado por esa unidad.
$$(".unidades-preview .brawl-tile").forEach((tile) => {
  tile.addEventListener("click", () => {
    const unidad = tile.dataset.unidad;
    if (!unidad) {
      // Sin unidad asignada: solo muestra descripción (comportamiento previo)
      setDescripcion(tile.dataset.desc);
      return;
    }

    // Verificar consentimiento de privacidad antes de iniciar
    if (!checkPrivacidad.checked) {
      errorPrivacidad.hidden = false;
      setDescripcion("Debes aceptar el Aviso de Privacidad antes de iniciar una unidad.");
      rowPrivacidad.focus();
      return;
    }

    commitMultitap();
    state.nombre = inputNombre.value.trim() || "Jugador/a";
    state.unidadFiltro = unidad;
    state.indice = 0;
    state.puntaje = 0;
    state.respuestas = [];

    mostrarPantalla("juego");
    renderPregunta();
  });
});

// ---------- INICIO DEL JUEGO (TODAS LAS UNIDADES) ----------
$("#form-inicio").addEventListener("submit", (e) => {
  e.preventDefault();
  commitMultitap();

  if (!checkPrivacidad.checked) {
    errorPrivacidad.hidden = false;
    setDescripcion("Debes aceptar el Aviso de Privacidad antes de iniciar la partida.");
    rowPrivacidad.focus();
    return;
  }

  state.nombre = inputNombre.value.trim() || "Jugador/a";
  state.unidadFiltro = null; // Jugar todas las unidades
  state.indice = 0;
  state.puntaje = 0;
  state.respuestas = [];
  mostrarPantalla("juego");
  renderPregunta();
});

// ---------- RENDER PREGUNTA ----------
function renderPregunta() {
  const lista = preguntasActivas();
  const p = lista[state.indice];

  $("#unidad-nombre").textContent = p.unidad;
  $("#mision-titulo").textContent = p.mision;
  $("#etiqueta-contexto").textContent = p.contexto;
  $("#escenario-texto").textContent = p.escenario;
  $("#puntaje").textContent = state.puntaje;
  screenTitle.textContent = `MISIÓN ${state.indice + 1} DE ${lista.length} · ${p.unidad.toUpperCase()}`;

  const total = lista.length;
  const progreso = Math.round((state.indice / total) * 100);
  $("#progreso-fill").style.width = progreso + "%";
  $("#progreso-bar").setAttribute("aria-valuenow", String(progreso));

  // Re-animar tarjeta de escenario con barrido
  const escenarioCard = $(".tarjeta-escenario");
  if (escenarioCard && !state.animReduced) {
    escenarioCard.classList.remove("brawl-question-enter");
    void escenarioCard.offsetWidth;
    escenarioCard.classList.add("brawl-question-enter");
  }

  // Opciones estilo fila paralelogramo
  const contenedor = $("#opciones");
  contenedor.innerHTML = "";
  p.opciones.forEach((op, i) => {
    const letra = String.fromCharCode(65 + i);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "opcion";
    btn.dataset.brawlNav = "juego";
    btn.dataset.desc = `Opción ${letra}: haz clic o pulsa Enter para tomar esta decisión ética.`;

    const inner = document.createElement("span");
    inner.className = "row-inner";

    const label = document.createElement("span");
    label.className = "row-label";

    const badge = document.createElement("span");
    badge.className = "opcion-letra";
    badge.textContent = letra;

    const texto = document.createElement("span");
    texto.textContent = op.texto;

    label.appendChild(badge);
    label.appendChild(texto);

    const rightWrap = document.createElement("span");
    rightWrap.className = "row-value-wrap";

    const arrow = document.createElement("span");
    arrow.className = "row-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "◀";

    const capsule = document.createElement("span");
    capsule.className = "row-capsule";
    capsule.textContent = "ELEGIR";

    rightWrap.appendChild(arrow);
    rightWrap.appendChild(capsule);

    inner.appendChild(label);
    inner.appendChild(rightWrap);
    btn.appendChild(inner);

    btn.addEventListener("click", () => seleccionarOpcion(i));
    contenedor.appendChild(btn);
  });

  vincularDescripciones(contenedor);
  $("#retroalimentacion").classList.remove("visible");

  const primeraOpcion = contenedor.querySelector(".opcion");
  if (primeraOpcion) {
    primeraOpcion.focus();
  }
}

// ---------- SELECCIÓN DE OPCIÓN ----------
function seleccionarOpcion(indiceElegido) {
  const lista = preguntasActivas();
  const p = lista[state.indice];
  const esCorrecta = indiceElegido === p.correcta;
  const puntosObtenidos = esCorrecta ? p.opciones[indiceElegido].puntos : 0;

  state.puntaje += puntosObtenidos;
  state.respuestas.push({
    unidad: p.unidad,
    correcta: esCorrecta,
    puntos: puntosObtenidos,
  });

  $("#puntaje").textContent = state.puntaje;

  // Deshabilitar opciones y marcar resultado
  document.querySelectorAll(".opcion").forEach((btn, i) => {
    btn.disabled = true;
    btn.classList.remove("is-selected");
    const cap = btn.querySelector(".row-capsule");

    if (i === p.correcta) {
      btn.classList.add("correcta");
      if (cap) cap.textContent = "CORRECTA";
    } else if (i === indiceElegido && !esCorrecta) {
      btn.classList.add("incorrecta");
      if (cap) cap.textContent = "ELEGIDA";
    } else if (cap) {
      cap.textContent = "DESCARTADA";
    }
  });

  const retro = $("#retroalimentacion");
  $("#retro-texto").textContent = (esCorrecta ? "✅ " : "❌ ") + p.retroalimentacion;
  $("#retro-legal").textContent = p.fundamentoLegal;
  retro.classList.add("visible");

  setDescripcion("Revisa la retroalimentación legal y pulsa Siguiente para continuar.");
  $("#btn-siguiente").focus();
}

// ---------- SIGUIENTE ----------
$("#btn-siguiente").addEventListener("click", () => {
  state.indice++;
  if (state.indice < preguntasActivas().length) {
    renderPregunta();
    window.scrollTo({ top: 0, behavior: state.animReduced ? "auto" : "smooth" });
  } else {
    $("#progreso-fill").style.width = "100%";
    $("#progreso-bar").setAttribute("aria-valuenow", "100");
    mostrarFinal();
  }
});

// ---------- PANTALLA FINAL ----------
function mostrarFinal() {
  mostrarPantalla("final");

  $("#puntaje-final").textContent = state.puntaje;
  $("#final-jugador-tag").textContent = `Perfil: ${state.nombre}`;

  let titulo = "";
  let mensaje = "";
  if (state.puntaje >= 90) {
    titulo = "🏆 Competente Estratégico";
    mensaje = "Sintetizas con rigor ético y jurídico las 4 unidades. ¡Excelente criterio profesional!";
  } else if (state.puntaje >= 80) {
    titulo = "🥇 Competente Autónomo";
    mensaje = "Aplicas adecuadamente los contenidos. Hay áreas menores de mejora.";
  } else if (state.puntaje >= 70) {
    titulo = "🥈 Competente Básico";
    mensaje = "Cumples los mínimos. Fortalece el sustento legal y la toma de decisiones éticas.";
  } else {
    titulo = "📚 En proceso";
    mensaje = "Repasa el temario: hay omisiones en el sustento ético-jurídico. ¡Inténtalo de nuevo!";
  }

  $("#final-titulo").textContent = titulo;
  $("#final-mensaje").textContent = mensaje;

  const desglose = $("#desglose");
  desglose.innerHTML = "";
  const lista = preguntasActivas();
  const unidades = [...new Set(lista.map((p) => p.unidad))];
  unidades.forEach((u) => {
    const items = state.respuestas.filter((r) => r.unidad === u);
    const correctas = items.filter((r) => r.correcta).length;
    const div = document.createElement("div");
    div.className = "desglose-item";
    div.innerHTML = `<strong>${u}</strong><span>${correctas}/${items.length} correctas</span>`;
    desglose.appendChild(div);
  });

  setDescripcion("Revisa tu desempeño por unidad o pulsa Jugar de nuevo.");
  $("#btn-reiniciar").focus();
}

// ---------- REINICIAR Y VOLVER ----------
function volverAlInicio() {
  commitMultitap();
  $("#form-inicio").reset();
  syncVisorConInput();
  sincronizarPrivacidad();
  state.unidadFiltro = null;
  mostrarPantalla("inicio");
}

$("#btn-reiniciar").addEventListener("click", volverAlInicio);
btnTopVolver.addEventListener("click", volverAlInicio);

// ---------- NAVEGACIÓN POR TECLADO (FLECHAS, ENTER, ESC) ----------
function obtenerNavegables(pantalla) {
  return $$(`[data-brawl-nav="${pantalla}"]`).filter((el) => {
    if (el.disabled || el.hidden) return false;
    const style = window.getComputedStyle(el);
    return style.display !== "none" && style.visibility !== "hidden";
  });
}

document.addEventListener("keydown", (e) => {
  const pantalla = getPantallaActiva();
  const active = document.activeElement;
  const esInputTexto = active && active.tagName === "INPUT" && active.type === "text";

  if (e.key === "Escape") {
    if (esInputTexto || (active && active.closest(".brawl-keypad"))) {
      e.preventDefault();
      commitMultitap();
      rowPrivacidad.focus();
      setDescripcion("Saliste del teclado de nombre. Usa las flechas para navegar.");
      return;
    }

    if (pantalla === "juego") {
      e.preventDefault();
      if (!state.escArmado) {
        state.escArmado = true;
        btnTopVolver.focus();
        setDescripcion("Pulsa Esc otra vez o Enter en MENÚ para regresar al inicio.");
      } else {
        volverAlInicio();
      }
      return;
    }

    if (pantalla === "final") {
      e.preventDefault();
      volverAlInicio();
      return;
    }
  }

  state.escArmado = false;

  // Enter dentro del campo de nombre evita enviar accidentalmente sin aceptar privacidad
  if (e.key === "Enter" && esInputTexto) {
    e.preventDefault();
    $("#keypad-ok-btn").click();
    return;
  }

  // Flechas izquierda/derecha en filas de configuración ciclan su valor
  if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && active && active.classList.contains("brawl-row")) {
    e.preventDefault();
    active.click();
    return;
  }

  // Navegación con flechas entre elementos de la pantalla activa
  if (["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) {
    if (esInputTexto && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      return; // Permitir mover cursor de texto normalmente
    }

    const navItems = obtenerNavegables(pantalla);
    const idx = navItems.indexOf(active);
    if (idx === -1) return;

    e.preventDefault();
    const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const nextIdx = (idx + delta + navItems.length) % navItems.length;
    navItems[nextIdx].focus();
  }
});

// Inicialización
vincularDescripciones(document);
sincronizarPrivacidad();
syncVisorConInput();