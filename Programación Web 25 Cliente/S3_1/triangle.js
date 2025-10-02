// Referencias a los elementos
const base = document.getElementById("base");
const altura = document.getElementById("altura");
const resultado = document.getElementById("resultado");

const btnCalcular = document.getElementById("calcular");
const btnBorrar = document.getElementById("borrar");

// Función para calcular el área
btnCalcular.addEventListener("click", () => {
  const b = parseFloat(base.value);
  const h = parseFloat(altura.value);

  if (isNaN(b) || isNaN(h) || b <= 0 || h <= 0) {
    resultado.value = "Valores no válidos";
  } else {
    const area = (b * h) / 2;
    resultado.value = area.toFixed(2);
  }
});

// Función para borrar valores
btnBorrar.addEventListener("click", () => {
  base.value = "";
  altura.value = "";
  resultado.value = "";
});


