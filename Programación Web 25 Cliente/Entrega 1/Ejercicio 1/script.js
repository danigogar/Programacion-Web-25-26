function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();


  // Alerta si el campo está vacío
  if (taskText === "") {
    alert("Por favor, escribe una tarea");
    return;
  }

  // Nueva tarjeta
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = taskText;
  
  li.appendChild(span);

/* 
  // Botón Completar
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Completar";
  completeBtn.onclick = () => {
    li.classList.toggle("completed");
  };

  // Botón Eliminar
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Eliminar";
  deleteBtn.classList.add("delete");
  deleteBtn.onclick = () => {
    li.remove();
  };

  // Añado botones
  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);
*/
  document.getElementById("taskList").appendChild(li);

  input.value = "";
  
}
