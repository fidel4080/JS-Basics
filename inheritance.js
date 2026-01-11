//====INHERITANCE====//

//inhertance        = allows a new class to inherit properties and methods from an existing class.
//                    (parent  ->  child)  
//                     Helps with code reusability.


//======EXAMPLE=======

class Animal {
    alive = true; //you can also use 'static'
    
    eat(){
        console.log(`This ${this.name} is eating`);
    }

    sleep(){
        console.log(`This ${this.name} is sleeping`);
    }
}

class Rabbit extends Animal{
    name = "Rabbit";

    color(){
        console.log(`This ${this.name} is white in color`);
    }

}
class Cow extends Animal{
    name = "Cow";

    produceMilk(){
        console.log(`This ${this.name} produces milk`);
    }
}
class Horse extends Animal{
    name = "Horse";

    gallop(){
        console.log(`This ${this.name} can gallop`);
    }
}

const rabbit = new Rabbit();
const cow = new Cow();
const horse = new Horse();

console.log(rabbit.alive);
rabbit.eat();
rabbit.sleep();
rabbit.color();

console.log(horse.alive);
horse.eat();
horse.sleep();
horse.gallop();


console.log(cow.alive);
cow.eat();
cow.sleep();
cow.produceMilk();



