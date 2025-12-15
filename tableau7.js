 const prompt = require('prompt-sync')();
let voyelles =["a","e","i","o","u","y","A","E","I","O","U","Y"]
 let counter = 0
 let chaîne = prompt('entré votre chaîne de caractere: ')
  chaîne = chaîne.split("");
 for(i=0;i<=chaîne.length;i++){
if (voyelles.indexOf(chaîne[i])!==-1){
       counter+=1;
 }
 }
console.log(counter)
