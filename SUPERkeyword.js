//=== super keyword ===//

// super        = keyword used in classes to call the constructor or access the propertes and methods related to the parent class(superclass)
//                'this'  ->  this object
//                super  ->   the parent class

//========EXAMPLE==========


class Animal{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    move(speed){
        console.log(`This ${this.name} can move at a speed of ${speed}km/hr despite being ${this.age} year(s) old`);
    }
}

class Rabbit extends Animal{
    constructor(name, age, runSpeed){
        super(name, age);
        this.runSpeed = runSpeed;
    }
    run(){
        console.log(`This ${this.name} can run`);
        super.move(this.runSpeed); //calling move() method from parent
    }
}

class Fish extends Animal{
    constructor(name, age, swimSpeed){
        super(name, age);
        this.swimSpeed = swimSpeed;
    }
    swim(){
        console.log(`This ${this.name} can swim`);
        super.move(this.swimSpeed); 
    }
}

class Hawk extends Animal{
    constructor(name, age, flySpeed){
        super(name, age);
        this.flySpeed = flySpeed;
    }
    fly(){
        console.log(`This ${this.name} can fly`);
        super.move(this.flySpeed);
    }
}

const rabbit = new Rabbit("rabbit", 2, 39);
const fish = new Fish("fish", 1, 2);
const hawk = new Hawk("hawk", 3, 28);

rabbit.run();
fish.swim();
hawk.fly();

