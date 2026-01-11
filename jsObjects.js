//====JAVASCRIPT OBJECTS=====//

// It is simply a way to store related data and functions together

// SYNTAX ====>   Object = {key:value, 
//                          function()
//                          }
//                  console.log(object.key);     ====>Output

//============EXAMPLES================

const person1 = {
    firstName: "Fidel",
    lastName: "Omuya",
    age: 18,
    isStudent: true,
    school: function(){console.log("I study at Kenyatta University")},
    //Remember Arrow functions????
    level: () => console.log("I am a first year student"),
}

const person2 = {
    firstName: "Fabian",
    lastName: "Ochieng'",
    age: 15,
    isStudent: true,
    school: () => {console.log("I study at Ugenya High School")}, //Remember Arrow functions????
    level: () => console.log("I am a form three student"),
}
           //accessing the related data of 'person1'
console.log(person1.firstName);
console.log(person1.lastName);
console.log(person1.age);
console.log(person1.isStudent);
person1.school();
person1.level();

           //accessing the related data of 'person1'
console.log(person2.firstName);
console.log(person2.lastName);
console.log(person2.age);
console.log(person2.isStudent);
person2.school();
person2.level();