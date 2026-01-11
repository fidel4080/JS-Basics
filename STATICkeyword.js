// ===STATIC keyword=== //

// static         = keyword that defines properties or methods that belong to a class itself rather than the objects created from 
//                  that class. (class owns anything static , not the object)

//==============EXAMPLES======================


class MathUtil{
    static PI = 3.142857

    //a static method for getting diameter
    static getDiameter(radius){
        return radius * 2;
    }

    //a static method for getting circumference
    static getCircumference(PI, diameter){
        return PI * diameter ; 
    }
    //--alternatively.....(circumference)
    static getCircumference2(radius){
        return 2 * this.PI * radius;
    }

    //a static method to get area of a circle
    static getArea(radius){
        return (this.PI * (Math.pow(radius, 2))).toFixed(2);
    }

}

console.log(MathUtil.PI); 
console.log(MathUtil.getDiameter(10)); 
console.log(MathUtil.getCircumference(3.142857, 14));
console.log(MathUtil.getCircumference2(7));
console.log(MathUtil.getArea(14));


//========================================================================================================================================
//Example 2:

class User{

    static userCount = 0;

    constructor(username){
        this.username = username;
        User.userCount++;
    }

    sayHello(){
        console.log(`Hello, my username is ${this.username}`);
    }

    static getUsers(){
        console.log(`There are a total of ${User.userCount} users now`);
    }
}
const user1 = new User("Fidel");
const user2 = new User("Fabian");
const user3 = new User("Gordon");

user1.sayHello();
user2.sayHello();
user3.sayHello();
User.getUsers();




