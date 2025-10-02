// método forEach(item => acción)

const students = [
    {name: 'Marc', group: 'INSOA'},
    {name: 'John', group: 'INSG'}, 
    {name: 'Peter', group: 'INSOB'}, 
    {name: 'Mary', group: 'INSOA'}
];

students.forEach( 
    (item, index) => console.log(`${index}: ${item.name}`) 
);

