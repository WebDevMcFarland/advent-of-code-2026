import {readInput } from '../utils.js';

const input = readInput(import.meta.url);

//create a variable 'pattern' and asign it the value of an array that holds the pattern the robot will follow r,o,y,g,b,v
const pattern = ['r', 'o', 'y', 'g', 'b', 'v']

let finalCount = 0;
let currentCount = 0;

let patternIndex = 0;


for(let i = 0; i < input.length; i++){
    if(input[i] === pattern[patternIndex]){
        finalCount += currentCount
        currentCount = 0
    }
    
}



