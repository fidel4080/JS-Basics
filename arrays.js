            // ---ARRAYS------
    // A variable-like structure that can hold more than one value

//An array is an object
const students = ["Fidel" , "Fabian"];
console.log(typeof(students));


//------------------------------------------------------------------------------------------------------------------------------//

// SORTING ARRAYS
const numbers = [5, 34, 12, 6, 9];
console.log(numbers.sort());


//------------------------------------------------------------------------------------------------------------------------------//


// LENGTH OF ARRAYS
const fruits = ["Banana", "Orange", "Apple", "Mango"];
console.log(fruits.length);



//--------------------------------------------------------------------------------------------------------------------------//




//ARRAY METHODS
console.log(students.includes("Fidel"));

students.push("Gordon"); // add an element to the last part
students.pop(); // remove the last element
students.unshift("James"); //add an element to the beginning
students.shift(); //Remove the beginning element


console.log(students[0]); 
console.log(students[1]);
console.log(students[2]);
console.log(students[3]); 

fruits.sort().reverse();
console.log(fruits);