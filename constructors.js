//====CONSTRUCTORS====//

// Constructors = special methods for defining the properties and methods of objects


//==========EXAMPLE==========      N/B: Make sure you use a capital letter e.g function Car(){} and not function car(){}

function Car(make, model, year, color){
    this.make= make;
    this.model= model;
    this.year= year;
    this.color= color;
    this.drive = function(){console.log(`You are driving a ${this.make} which is a ${this.model} model`)}   
}

const car1 = new Car("Mercedes Benz", "C63", 2024, "Black");
const car2 = new Car("BMW", "M3-Performance", 2023, "Blue");

console.log(car1.make);
console.log(car1.model);
console.log(car1.year);
console.log(car1.color);
car1.drive();

console.log(car2.make);
console.log(car2.model);
console.log(car2.year);
console.log(car2.color);
car2.drive();

