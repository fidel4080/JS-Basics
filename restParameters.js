// ----REST PARAMETERS-----

// Rest parameters are a JavaScript feature that let a function accept any number of arguments and collect them into a real array.
// In simple terms: Rest bundles separate elements into an array

function myFridge(...foods){
    console.log(foods);
}

const food1 = "milk";
const food2 = "pizza";
const food3 = "Bread";
const food4 = "potato";

//myFridge(food1, food2, food3, food4);



// ----------OR---------------



function getFood(...foods){
    return foods;
}

const foods = getFood(food1, food2, food3, food4);
//console.log(foods);

//-----------------------------------------------------------------------------------------------------------------------------------------


function sum(...numbers){
    let result = 0;

    for(let number of numbers){// Go through each value in the array numbers and store it in number
        result += number;
    }
    return result;
}

const total = sum(4, 2);
console.log(total); //6


//------------------------------------------------------------------------------------------------------------------------------------


function getAverage(...numbers){
    let result = 0;

    for(let number of numbers){       // Go through each vaalue in the array numbers and store it in number
        result += number;
    }
    return result / numbers.length;
}

const average = getAverage(4, 2, 7);
console.log(`average is ${average}`);



//------------------------------------------------------------------------------------------------------------------------------
    //--can also be used to combine strings

function combineStrings(...strings){
      return strings.join(" ");
}

const fullName = combineStrings("Mr.", "Fidel", "Castro");
console.log(fullName);