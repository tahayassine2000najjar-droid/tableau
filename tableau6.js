 const prompt = require('prompt-sync')();
 let numbers = [];
 let i=0
 for(i=0 ;i<=6 ;i++){
    let number = parseInt(prompt('entré un nombre entier >0: '))
    let power = number*number
    numbers.push(power);
 }
 console.log(numbers);
 