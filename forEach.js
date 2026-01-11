//--Runs a callback function for each item in an array
//   syntax-->      array.forEach(callback function)

/*const numbers = [1, 2, 3];

numbers.forEach(function (num) {
  console.log(num);
});


//===========================OR=============================================

//const myArray = [5, 6, 7];

function display(elements){
    console.log(elements);
}

myArray.forEach(display); */


//======================================================================================================================================


const numbers = [1, 2, 3, 4, 5];

function display(elements){
    console.log(elements);
}

function double(element, index, array){
    array[index] = element * 2;
}
numbers.forEach(double);
numbers.forEach(display)




//======================================================================================================================
//Also the same way with strings e.g

const fruits = ["mango", "banana", "apple"];

function display(elements){
    console.log(elements);
}


//=========================================================

function upperCase(elements, index, array){
    array[index] = elements.toUpperCase();     //for lowercase use elements.toLowerCase()
}

fruits.forEach(upperCase);
fruits.forEach(display);
