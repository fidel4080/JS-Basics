//===FUNCTION EXPRESSION=====
// It is simply a way to define functions as values or variables

//---Example----//

const greet = function(){
    console.log("Hello");
}
greet();

//===================================================================================================================================

//---How to pass a function as a value---//

setTimeout(function(){
    console.log("My name is Fidel");
}, 3000);


//----------------------------------------------------------


const numbers = [1, 2, 3, 4, 5];

const squares = numbers.map(function (element){
    return Math.pow(element, 2);
}) 
console.log(squares); 

//we got this from............

/*
function square(elements){
    return Math.pow(elements, 2);
}
const squares = numbers.map(square);  */



//========================================================================================================================================

const nums = [1, 2, 3, 4, 5, 6, 7, 8];

const even = nums.filter(function (element){
    return element % 2 === 0 ;
}
);

console.log(even);


//=======================================================================================================================


const total = nums.reduce(function(accumulator, element){
    return accumulator + element;
})

console.log(total);