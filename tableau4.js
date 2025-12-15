 const prompt = require('prompt-sync')();
 let animals = [];
 let sible =prompt('entré la sible: ')
 let i = 0
for (i=0 ; i<=3;i++){
   let animale = prompt('entré un caractere: ')
   animals.push(animale)
    let index = animals.indexOf(sible);
   if(animals.indexOf(sible)!==-1){
    console.log(`la sible a été trouvé dans array dans la position ${index}`)
   }else{
    console.log(`la sible est introuvable`)
   }
} 
