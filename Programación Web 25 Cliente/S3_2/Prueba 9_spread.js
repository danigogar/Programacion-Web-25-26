const groupC = ['Cecilia', 'Carlos', 'Cristina'];
const students = ['Mark', 'John', ...groupC, 'Mary'];

students.forEach(
    (item, i) => console.log(`Student ${i}: ${item}`)
);