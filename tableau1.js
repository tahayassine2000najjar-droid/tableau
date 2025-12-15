 const prompt = require('prompt-sync')();
 let tableau=[];
 let i=1
 for(; i<=5; i++){
    nombre= parseInt(prompt('entré un nombre: '))
    tableau.push(nombre);
 }
      tableau=tableau.reverse()
      tableau=tableau.join('')
console.log(tableau)


