//======NESTED OBJECTS========//
// Nested objects           = Simply objects inside of other objects
//                            Allow you to represent more complex data structures


//========EXAMPLES===========

const person = {
    fullName: "Fidel Castro",
    age: 18,
    isStudent: true,
    hobbies: ["coding", "playing Keyboard"],
    address: {
        street: "Kangemi",
        city: "Nairobi",
        country: "Kenya",
    }
}

console.log(person.fullName);
console.log(person.age);
console.log(person.isStudent);
console.log(person.hobbies[0]);
console.log(person.hobbies[1]);
//Accessing the nested object 'address'
console.log(person.address.street);
console.log(person.address.city);
console.log(person.address.country);


//----------------------------------------------------
//If you want to loop through the nested object;......

for(const property in person.address){
   console.log(person.address[property]);     
}


//========================================================================================================================================

class Person {
    constructor(name, age, ...address){
        this.name =name;
        this.age = age;
        this.address = new Address(...address);
    }
}


class Address {

    constructor(street, city, country){
        this.street = street;
        this.city = city;
        this.country = country;
    }
}

const person1 = new Person("Fidel Castro", 18, "Kangemi", "Nairobi", "Kenya");
console.log(person1.address)

