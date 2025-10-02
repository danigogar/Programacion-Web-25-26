document.getElementById("btnDescargar").addEventListener("click", async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await response.json();

    // Obtener los primeros 10
    const primerosDiez = data.slice(0, 10);

    const lista = document.getElementById("lista");
    lista.innerHTML = ""; // Limpiar antes de mostrar

    primerosDiez.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item.title;
      lista.appendChild(li);
    });

  } catch (error) {
    console.error("Error al descargar:", error);
  }
});
