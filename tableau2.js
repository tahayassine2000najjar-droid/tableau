 const prompt = require('prompt-sync')();
 let moyenne =0
 let somme =0
 let i=1
 tableau = [];
 for (i=1 ;i<=10 ; i++){
    nombre= parseInt(prompt('entré un nombre: '))
     tableau.push(nombre) ;
       somme +=nombre
 }
 moyenne =somme/10
 console.log(somme)
 console.log(moyenne)
