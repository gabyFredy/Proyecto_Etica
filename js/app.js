// ============================================================
// ÉticaTIC Quest — Lógica principal
// Licencia: CC BY-NC-SA 4.0
// ============================================================

const state = {
  indice: 0,
  puntaje: 0,
  nombre: "",
  respuestas: [] // {unidad, correcta, puntosObtenidos}
};

// Elementos del DOM
const $ = (sel) => document.querySelector(sel);
const pantallaInicio = $("#pantalla-inicio");
const pantallaJuego = $("#pantalla-juego");
const pantallaFinal = $("#pantalla-final");

// ---------- INICIO ----------
$("#form-inicio").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!$("#acepto-privacidad").checked) {
    alert("Debes aceptar el Aviso de Privacidad para continuar.");
    return;
  }
  state.nombre = $("#nombre-jugador").value.trim() || "Jugador/a";
  state.indice = 0;
  state.puntaje = 0;
  state.respuestas = [];
  pantallaInicio.classList.remove("activa");
  pantallaJuego.classList.add("activa");
  renderPregunta();
});

// ---------- RENDER PREGUNTA ----------
function renderPregunta() {
  const p = PREGUNTAS[state.indice];
  $("#unidad-nombre").textContent = p.unidad;
  $("#mision-titulo").textContent = p.mision;
  $("#etiqueta-contexto").textContent = p.contexto;
  $("#escenario-texto").textContent = p.escenario;
  $("#puntaje").textContent = state.puntaje;

  const total = PREGUNTAS.length;
  const progreso = (state.indice / total) * 100;
  $("#progreso-fill").style.width = progreso + "%";

  // Opciones
  const contenedor = $("#opciones");
  contenedor.innerHTML = "";
  p.opciones.forEach((op, i) => {
    const btn = document.createElement("button");
    btn.className = "opcion";
    btn.textContent = `${String.fromCharCode(65 + i)}. ${op.texto}`;
    btn.addEventListener("click", () => seleccionarOpcion(i));
    contenedor.appendChild(btn);
  });

  // Ocultar retroalimentación
  $("#retroalimentacion").classList.remove("visible");
}

// ---------- SELECCIÓN DE OPCIÓN ----------
function seleccionarOpcion(indiceElegido) {
  const p = PREGUNTAS[state.indice];
  const esCorrecta = indiceElegido === p.correcta;
  const puntosObtenidos = esCorrecta ? p.opciones[indiceElegido].puntos : 0;

  state.puntaje += puntosObtenidos;
  state.respuestas.push({
    unidad: p.unidad,
    correcta: esCorrecta,
    puntos: puntosObtenidos
  });

  $("#puntaje").textContent = state.puntaje;

  // Deshabilitar opciones y marcar
  document.querySelectorAll(".opcion").forEach((btn, i) => {
    btn.disabled = true;
    if (i === p.correcta) btn.classList.add("correcta");
    if (i === indiceElegido && !esCorrecta) btn.classList.add("incorrecta");
  });

  // Retroalimentación
  const retro = $("#retroalimentacion");
  $("#retro-texto").textContent = (esCorrecta ? "✅ " : "❌ ") + p.retroalimentacion;
  $("#retro-legal").textContent = p.fundamentoLegal;
  retro.classList.add("visible");
}

// ---------- SIGUIENTE ----------
$("#btn-siguiente").addEventListener("click", () => {
  state.indice++;
  if (state.indice < PREGUNTAS.length) {
    renderPregunta();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    mostrarFinal();
  }
});

// ---------- PANTALLA FINAL ----------
function mostrarFinal() {
  pantallaJuego.classList.remove("activa");
  pantallaFinal.classList.add("activa");

  $("#puntaje-final").textContent = state.puntaje;

  // Nivel según escala DGTyP (adaptada a 100 pts)
  let titulo = "", mensaje = "";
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

  // Desglose por unidad
  const desglose = $("#desglose");
  desglose.innerHTML = "";
  const unidades = [...new Set(PREGUNTAS.map(p => p.unidad))];
  unidades.forEach(u => {
    const items = state.respuestas.filter(r => r.unidad === u);
    const correctas = items.filter(r => r.correcta).length;
    const div = document.createElement("div");
    div.className = "desglose-item";
    div.innerHTML = `<strong>${u}:</strong> ${correctas}/${items.length} correctas`;
    desglose.appendChild(div);
  });
}

// ---------- REINICIAR ----------
$("#btn-reiniciar").addEventListener("click", () => {
  pantallaFinal.classList.remove("activa");
  pantallaInicio.classList.add("activa");
  $("#form-inicio").reset();
});