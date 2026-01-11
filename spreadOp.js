// -----SPREAD OPERATOR----

// It expands (spreads out) elements of an array, object, or string into individual values.
// it is represented by 3 dots (...)

let numbers = [2, 3, 4, 5, 6];
let maximum = Math.max(...numbers);

let minimum = Math.min(...numbers);
console.log(minimum);

//----------------------------------------------------------------------------------------------------------//
//separates the letters
let userName = "Fidel Castro"
let letters = [...userName].join("-");
console.log(letters);


//-----------------------------------------------------------------------------------------------------------------//
//Can also be used in joining two arrays

let fruits = ["apple" , "Banana"];
let vegetables = ["Cabbage" , "Spinach"];
let meals = [...fruits , ...vegetables];
console.log(meals);
