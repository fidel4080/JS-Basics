//===ARROW FUNCTIONS====//
//---Arrow functions = a short concise way to write function expressions.
//                     Are good for simple functions that you use only once.
// SYNTAX ======>      (parameters) => {some code};

//-----EXAMPLE-----


const hello = () => {
    console.log("Hello!!!");
};

hello();

const user = (name) => {
    console.log(`Hello ${name}`);
};

user("Fidel");

//====================================================================================

setTimeout(() => {
    console.log("You are learning JS");
}, 2000)


//=======================================================================================================================================

//Now Arrow functions usind map(), filter() and reduce()-----------------------

//++++++++ Using Map() +++++++++++

const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

const cubic = numbers.map((elements) => Math.pow(elements, 3))
console.log(cubic);

//++++++++ Using filter() ++++++++

const oddNums = numbers.filter((elements) => elements % 2 !== 0);
console.log(oddNums);

//++++++++ Using reduce() ++++++++

const numSum = numbers.reduce((accumulator, element) => {
    return accumulator + element;
})

console.log(numSum);



