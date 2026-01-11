//=====sort()========

// sort()   = method used to sort elements of an array in place.
//            It sorts elements as strings (converts elements to string by default) in lexicographic order
//            - lexicographic = (alphabets + numbers + symbols) as strings.

//========EXAMPLES==========

//SORTING STRINGS

const names = ["Fidel", "Fabian", "Austin", "Gordon"];

names.sort();
console.log(names);

//SORTING NUMBERS
//1.Ascending order

const numbers1 = [1, 6, 2, 8, 10, 5, 3, 9, 4, 7, 20, 21];

numbers1.sort((a, b) => a - b);
console.log(numbers1);

//2.Descending order

const numbers2 = [1, 6, 2, 8, 10, 5, 3, 9, 4, 7, 20, 21];

numbers2.sort((a, b) => b - a);
console.log(numbers2);


//========================================================================================================================================

const people = [{name: "Fidel", age: 18, GPA: 4.2},
                {name: "Fabian", age: 15, GPA: 3.6},
                {name: "Gordon", age: 11, GPA: 4.5},
                {name: "David", age: 13, GPA: 3.8}]

// people.sort((a, b) => a.GPA - b.GPA);
// console.log(people);

people.sort((a, b) => a.name.localeCompare(b.name)); //.localeCompare is used to arrange strings in lexicographic order 
console.log(people);