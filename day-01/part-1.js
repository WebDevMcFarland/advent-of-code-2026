import {readInput } from '../utils.js';


const input = readInput(import.meta.url);


const idNumbers = input.split('\n').map(Number)


const idNumberOccurance = {}

for(let i = 0; i < idNumbers.length; i++){
    idNumberOccurance[idNumbers[i]] = (idNumberOccurance[idNumbers[i]] || 0 ) + 1 
}



let highestValue = 0;

for(const k in idNumberOccurance){
    if(idNumberOccurance[k] > 1 && idNumberOccurance[k] > highestValue){
        highestValue = idNumberOccurance[k]
    }
}

const topThree = Object.keys(idNumberOccurance).filter(key => idNumberOccurance[key] === highestValue)

if(topThree.length < 3){
    topThree.push(...Object.keys(idNumberOccurance).filter(key => idNumberOccurance[key] === highestValue - 1 ))
}
if(topThree.length < 3){
    topThree.push(...Object.keys(idNumberOccurance).filter(key => idNumberOccurance[key] === highestValue - 2 ))
}

const result = topThree.reduce((acc, curr) => acc * Number(curr), 1)


console.log(result)
console.log(topThree)
console.log(highestValue)