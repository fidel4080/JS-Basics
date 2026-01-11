// ========MAP()==========

//is an array method that: -loops through an array
//                         -changes each item
//                         -and returns a NEW array
//   Syntax --->      array.map(callback fn)

const numbers = [1, 2, 3, 4, 5];

function square(elements){
    return Math.pow(elements, 2);
}

let result = numbers.map(square);
console.log(result);


//==================================================================================================================================

const students = ["Fidel", "Fabian", "Gordon", "James"];

function upperCase(element){
    return element.toUpperCase();
}

const result2 = students.map(upperCase);
console.log(result2);

//=================================================================================================================================


const dates = ["2007-07-07", "2010-10-20", "2014-02-22"];

function formatDates(elements){
    const parts = elements.split("-");
    return `${parts[2]}/${parts[1]}/${parts[0]}`
}

const formatted = dates.map(formatDates);
console.log(formatted);
                



