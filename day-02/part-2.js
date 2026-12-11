import {readInput } from '../utils.js';

const input = readInput(import.meta.url);



//Create an Object Pattern set to the pattern r:6 v:5 etc
const pattern = {
    r: 6,
    v: 5,
    b: 4,
    g: 3,
    y: 2,
    o: 1
};

//Create an Object Cache set to an empty object
const cache = {};

//create a function finalResult
function finalResult(){
    //create a variable finalValue
    let finalValue = 0; 
    //loop through the cache object 
    for(let key in cache){
        //for every key/value multiply the occurance by 6 and add to the final value
        finalValue += cache[key] * 6 
    }
    return finalValue - 5
}     


//loop over the input string
for(let i = 0; i < input.length; i++){ 
    //create a frequency counter and store values in cache
    cache[input[i]] = (cache[input[i]] ||  0 ) + 1 
}

console.log(cache)

console.log(finalResult())