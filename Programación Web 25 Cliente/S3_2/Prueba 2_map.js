const students = ['Mark', 'John', 'Peter', 'Mary'];

const studentsINSO = students.map( student => {
    return {
        name: student,
        group: "INSOA"
    };
} );

console.log(studentsINSO);