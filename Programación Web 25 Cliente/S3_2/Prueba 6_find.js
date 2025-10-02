// método find(item => condición)

const original = [{name: 'Mark', group: 'INSOA'}, {name: 'John', group: 'INSG'}, {name: 'John', group: 'INSG'}, {name: 'Mary', group: 'INSOB'}];

const insg = original.find( elemento => elemento.group === 'INSG' );

console.log(insg);