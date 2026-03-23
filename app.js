let habitos = JSON.parse(localStorage.getItem("habitos")) || [];
let puntos = Number(localStorage.getItem("puntos")) || 0;
let racha = Number(localStorage.getItem("racha")) || 0;
let ultima = localStorage.getItem("fecha") || "";

function hoy() {
  return new Date().toDateString();
}

// Reinicio diario REAL
function resetDia() {
  if (ultima !== hoy()) {
    habitos.forEach(h => h.hecho = false);
    ultima = hoy();
  }
}

function guardar() {
  localStorage.setItem("habitos", JSON.stringify(habitos));
  localStorage.setItem("puntos", puntos);
  localStorage.setItem("racha", racha);
  localStorage.setItem("fecha", ultima);
}

function agregarHabito() {
  let nombre = document.getElementById("nuevoHabito").value;
  let categoria = document.getElementById("categoria").value;
  let prioridad = Number(document.getElementById("prioridad").value);

  if (!nombre) return;

  habitos.push({
    nombre,
    categoria,
    prioridad,
    hecho: false,
    favorito: false
  });

  guardar();
  render();
}

function toggle(i) {
  let h = habitos[i];

  if (!h.hecho) {
    h.hecho = true;
    puntos += h.prioridad * 10;
  } else {
    h.hecho = false;
    puntos -= h.prioridad * 10;
    if (puntos < 0) puntos = 0;
  }

  guardar();
  render();
}

function eliminar(i) {
  habitos.splice(i, 1);
  guardar();
  render();
}

function fav(i) {
  habitos[i].favorito = !habitos[i].favorito;
  guardar();
  render();
}

function nivel() {
  return Math.floor(puntos / 100);
}

function render() {
  resetDia();

  let lista = document.getElementById("lista");
  let busqueda = document.getElementById("busqueda").value.toLowerCase();

  lista.innerHTML = "";

  let hechos = 0;

  habitos.forEach((h, i) => {
    if (!h.nombre.toLowerCase().includes(busqueda)) return;

    if (h.hecho) hechos++;

    let div = document.createElement("div");
    div.className = `
p-4 rounded-xl flex justify-between items-center
transition-all duration-300
${h.hecho 
  ? "bg-green-900 scale-95 opacity-70" 
  : "bg-gray-800 hover:scale-[1.02]"
}`;
    div.innerHTML = `
      <b>${h.nombre}</b>
      <div class="text-xs">${h.categoria}</div>
      <div>
        <button onclick="toggle(${i})">✔</button>
        <button onclick="fav(${i})">${h.favorito ? "⭐" : "☆"}</button>
        <button onclick="eliminar(${i})">🗑️</button>
      </div>
    `;

    lista.appendChild(div);
  });

  // Racha REAL
  if (habitos.length && hechos === habitos.length) {
    if (ultima !== hoy()) {
      racha++;
    }
  }

  document.getElementById("stats").innerText =
    `✔ ${hechos}/${habitos.length} | 🔥 ${racha} | 🏆 ${puntos} | Nivel ${nivel()}`;

  guardar();
}

// Extras

function modoFocus() {
  alert("Concéntrate en un hábito clave 💪");
}

function mision() {
  if (habitos.length === 0) return;
  let r = habitos[Math.floor(Math.random() * habitos.length)];
  alert("Tu misión: " + r.nombre);
}

function exportar() {
  let data = JSON.stringify(habitos);
  navigator.clipboard.writeText(data);
  alert("Datos copiados");
}

render();