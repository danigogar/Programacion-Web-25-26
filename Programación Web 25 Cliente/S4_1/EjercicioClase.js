
const mixed = [-1, -4, 2, 3, 5, -7, 8, 10, -3, 0];


// Positivos
const positivos = mixed.filter( elemento => elemento > 0 );
console.log("Positivos: ", positivos);

// Multiplicados por 2
const porDos = positivos.map( elemento => elemento * 2 );
console.log("Por 2: ", porDos);

// Añadimos a todo junto
const resultado = [...mixed, ...porDos];
console.log("Todo junto: ", resultado);