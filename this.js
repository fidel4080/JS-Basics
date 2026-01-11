//======'this'========//

// It refers to the object that is calling the function
//            reference to the object where THIS is used
//            (The object depends on the immediate context)
//             person.name = this.name

//===============EXAMPLE===============


const person1 = {
    firstName: "Fidel",
    lastName: "Omuya",
    age: 18,
    isStudent: true,
    years: function(){console.log(`Hi!, my name is ${this.firstName} and I am ${this.age} years old`)},
}

person1.years();


//========================================================================================================================================

//---Remember 'this' can not be used with arrow functions because the arrow function takes 'this' from the global scope i.e the window and
// not the object




//==='this' in global scope i.e window and node.js


console.log(this); // 'this' in node===>>   returns {}
                   //        in browser(when you connect with html)===>> window objects
