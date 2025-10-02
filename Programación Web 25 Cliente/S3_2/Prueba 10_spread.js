// Parte 1

console.log("\nParte 1\n");

const array = [1, 2, 3, 4, 5, 6];
const array2 = [...array];

console.log(array);
console.log(array2, "\n");

array[5] = 10;
array2[4] = 20;

console.log(array);
console.log(array2);



// Parte 2

console.log("\n\nParte 2\n");

const arrayA = [{name: 'Mark', color: 'blue'}, {name: 'John', color: 'green'}, {name: 'Mary', color: 'red'}];
const arrayB = [...arrayA];

console.log(arrayA);
console.log(arrayB);

// Añadimos y Modificamos
console.log("\n Tras Añadir y Modificar\n");

arrayB[3] = {name: 'Peter', color: 'yellow'};
arrayB[0].name = 'Marcos';

console.log(arrayA);
console.log(arrayB);