const KEY = "inscripciones";

// leer inscripciones
let inscripciones = JSON.parse(localStorage.getItem(KEY)) || [];

// elementos para el DOM
const form = document.getElementById("formInscripcion");
const lista = document.getElementById("lista");
const btnBorrarTodo = document.getElementById("borrarTodo");


function render() {
  lista.innerHTML = "";
  inscripciones.forEach((insc, i) => {
    const li = document.createElement("li");
    li.textContent = `${insc.nombre} (${insc.edad} años) - ${insc.correo} - Nivel: ${insc.nivel}`;
    
	// boton para eliminar
    const btn = document.createElement("button");
    btn.textContent = "❌";
    btn.style.marginLeft = "10px";
    btn.onclick = () => {
      inscripciones.splice(i, 1);
      guardar();
    };

    li.appendChild(btn);
    lista.appendChild(li);
  });
}

// guardar en localStorage
function guardar() {
  localStorage.setItem(KEY, JSON.stringify(inscripciones));
  render();
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const edad = document.getElementById("edad").value.trim();
  const nivel = document.getElementById("nivel").value;

  if (nombre && correo && edad && nivel) {
    inscripciones.push({ nombre, correo, edad, nivel });
    guardar();
    form.reset();
  }
});

// boton para eliminar todas las inscripciones
btnBorrarTodo.addEventListener("click", () => {
  inscripciones = [];
  guardar();
});

render();