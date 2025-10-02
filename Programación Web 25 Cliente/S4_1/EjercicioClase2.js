numberArray1 = [1, 2, 3, 4, 5];
numberArray2 = [6, 3, 8, 5, 13];
numberArray3 = [11, 12, 13, 14, 15];

const combined = [...numberArray1, ...numberArray2, ...numberArray3].flat();
console.log("Arrays combinados: ");
console.log(combined);

// Eliminar duplicados
const noDuplicates = [...new Set(combined)];
console.log("\nSin duplicados: ");
console.log(noDuplicates);

// Media
const average = noDuplicates.reduce((acc, val) => acc + val, 0) / noDuplicates.length;
console.log("\nMedia: ");
console.log(average);

