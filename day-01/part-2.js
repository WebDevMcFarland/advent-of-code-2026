import {readInput } from '../utils.js';


const input = readInput(import.meta.url);


const idNumbers = input.split('\n').map(Number)


const idNumberOccurance = {}
let start = 1;

for(let i = 0; i < idNumbers.length; i++){
    idNumberOccurance[idNumbers[i]] = (idNumberOccurance[idNumbers[i]] || 0 ) + 1 
}


const bottomThree = Object.keys(idNumberOccurance).filter(key => idNumberOccurance[key] === start)


while(bottomThree.length < 3){
    start += 1;
    bottomThree.push(...Object.keys(idNumberOccurance).filter(key => idNumberOccurance[key] === start))
}

const result = bottomThree.reduce((acc, curr) => acc * Number(curr), 1)


console.log(bottomThree)
console.log(result)