const lista = document.getElementById("lista");
const input = document.getElementById("taskInput");
const btnAgregar = document.getElementById("btnAgregar");
const btnDescargar = document.getElementById("btnDescargar");

// Crear elemento <li> con botones
function crearTarea(texto, completada = false) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = texto;
  li.appendChild(span);

  if (completada) {
    li.classList.add("completed");
  }

  // Botón completar
  const btnCompletar = document.createElement("button");
  btnCompletar.textContent = "Completar";
  btnCompletar.classList.add("complete");
  btnCompletar.onclick = () => {
    li.classList.toggle("completed");
  };

  // Botón eliminar
  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";
  btnEliminar.classList.add("delete");
  btnEliminar.onclick = () => {
    li.remove();
  };

  li.appendChild(btnCompletar);
  li.appendChild(btnEliminar);

  lista.appendChild(li);
}

// Agregar tarea manual
btnAgregar.addEventListener("click", () => {
  const texto = input.value.trim();
  if (texto === "") {
    alert("Escribe una tarea");
    return;
  }
  crearTarea(texto);
  input.value = "";
});

// Descargar de API (primeros 10)
btnDescargar.addEventListener("click", async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await response.json();
    const primerosDiez = data.slice(0, 10);

    // Opción de limpiar la lista antes de descargar toda las tareas
    // lista.innerHTML = "";

    primerosDiez.forEach(item => {
      crearTarea(item.title, item.completed);
    });
    
  } catch (error) {
    console.error("Error al descargar:", error);
  }
});
