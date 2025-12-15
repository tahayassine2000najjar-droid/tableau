 const prompt = require('prompt-sync')();
let nombres = [];
let i =0
for (i=0 ; i<=7 ; i++){
    let nombre = parseInt(prompt('entré un nombre: '))
    nombres.push(nombre);
    nombres.sort((a,b)=>a-b);
}
console.log(`le plus grand nombre est ${nombres[7]}`)
console.log(`le plus petit nombre est ${nombres[0]}`)



