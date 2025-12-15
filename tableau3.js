 const prompt = require('prompt-sync')();
 let goal = parseInt(prompt('entré le nombre sible: '))
 array = [];
 let i=1
 for (i=1 ;i<=8 ;i++){
    let nombre = parseInt(prompt('entré un nombre entier : '))
    array.push(nombre)   
    }
    let index = array.indexOf(goal);
     if (array.indexOf(goal)!==-1){
       console.log(`sible trouvé in the array in ${index}`)
 }else{
      console.log(`sible non trouvable in the arra`)
 }



