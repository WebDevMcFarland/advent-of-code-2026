// import {readInput } from '../utils.js';

// const input = readInput(import.meta.url);

const input = 'vr'


export default function part1(input){
//create a variable 'pattern' and asign it the value of an array that holds the pattern the robot will follow r,o,y,g,b,v
const pattern = ['r', 'o', 'y', 'g', 'b', 'v']

let finalCount = 0;
let currentCount = 0;

let patternIndex = 0;

//iterate over the input
for(let i = 0; i < input.length; i++){
//while the input character does not match the pattern chacter
    patternIndex++;
    currentCount++;
    if(patternIndex > pattern.length - 1){
            //pattern index equals 0
            patternIndex = 0;
        }


    while(input[i] !== pattern[patternIndex]){
        //increment pattern
        patternIndex++;
        //increment currentCount
        currentCount++;
        //if patternIndex is greater than pattern length - 1 
        if(patternIndex > pattern.length - 1){
            //pattern index equals 0
            patternIndex = 0;
        }
    }
    
    finalCount += currentCount;
    currentCount = 0;
    
}
return finalCount;
}

     console.log(part1(input))   
        






