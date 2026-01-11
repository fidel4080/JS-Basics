//==REDUCE()====

//  Reduce the elements of an array to a single value

//=======EXAMPLE=========//

const prices = [5, 18, 87, 90, 230];

function sum(accumulator, element){
    return accumulator + element;
}
let total = prices.reduce(sum);
console.log(`Your total is $${total}`);

//---------------------------------------------------

function maxPrice(accumulator, element){
    return Math.max(accumulator, element);
}

let maximum = prices.reduce(maxPrice);
console.log(maximum);