const original = [0, 7, 3, 2, -4, -5, -6, 8];

const positivos = original.filter( elemento => {
    return elemento > 0;
} );

console.log(positivos);