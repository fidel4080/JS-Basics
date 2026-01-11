//======FILTER() METHOD=======

//--Creates a new array by filtering out elements

//================================================================================================================

// Example: filtering out even numbers in a given array

const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

function isEven(elements){
    return elements % 2 === 0;
}

const even = numbers.filter(isEven);
console.log(even);


//======================================================================================================================================

// To filter out under 18 students in a class and remain with over 18 students

const ages =[16, 17, 18, 18, 19, 20];

function isAdult(elements){
    return elements >= 18 ; 
}

let adults = ages.filter(isAdult);
console.log(adults);
