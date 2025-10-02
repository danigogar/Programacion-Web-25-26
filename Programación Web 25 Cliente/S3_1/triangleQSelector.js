// Elementos
let base = document.querySelector("#base");
let altura = document.querySelector("#altura");
let resultado = document.querySelector("#resultado");

let btnCalcular = document.querySelector("#calcular");
let btnBorrar = document.querySelector("#borrar");

// Función Calcular Área
btnCalcular.addEventListener("click", () => {
    let b = parseFloat(base.value);
    let h = parseFloat(altura.value);

  if (isNaN(b) || isNaN(h) || b <= 0 || h <= 0) {
    resultado.value = "Valores no válidos";
    alert("¡Por favor, introduce valores válidos para base y altura!");
  } else {
    let area = (b * h) / 2;
    resultado.value = area.toFixed(2);
  }
});

// Función Borrar Valores
btnBorrar.addEventListener("click", () => {
  base.value = "";
  altura.value = "";
  resultado.value = "";
});

