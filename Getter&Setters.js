// ==========GETTER AND SETTERS==============//

// getter     = Special method that makes a property readable  //Runs when you read a property
//setter      = Special method that makes a property writeable  //Runs when you write or change a property
// They are used to validate and modify a value when reading or writing a property        


//=======EXAMPLE===========


class Rectangle{
    constructor(width, height){
        this.width = width;
        this.height = height;
    }

    set width(newWidth){
        if(newWidth > 0){
            this._width = newWidth;
        }
        else{
            console.error("Width must be a positive number");
        }
    }

    set height(newHeight){
        if(newHeight > 0){
            this._height = newHeight;
        }
        else{
            console.error("Height must be a positive number");
        }
    }
// get is used to display or make the property readable. without 'get', the output will be undefined
    get width(){
        return (`${this._width}cm`);
    }

    get height(){
        return (`${this._height}cm`);
    }

//with 'get', we can also access a property that never existed
    get Area(){
        return this._width * this._height ;
    }
}

const myRectangle = new Rectangle(5, 8);

console.log(myRectangle.width);
console.log(myRectangle.height);
console.log(`The Area is ${myRectangle.Area}`);




//====================================================================================================================================

//using strings:


class Person{
    constructor(firstName, lastName, age){
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }

    set firstName(newFirstName){
        if(typeof newFirstName === "string" && newFirstName.length > 0 ){
            this._firstName = newFirstName;
        }
        else{
            console.error("First Name must be a non-empty string!!");
        }
    }

    set lastName(newLastName){
        if(typeof newLastName === "string" && newLastName.length > 0 ){
            this._lastName = newLastName;
        }
        else{
            console.error("Last Name must be a non-empty string!!");
        }
    }

    set age(newAge){
        if(typeof newAge === "number" && newAge > 0 ){
            this._age = newAge;
        }
        else{
            console.error("Age must be a number and greater than zero!!");
        }
    }

    get firstName(){
        return this._firstName ;
    }

    get lastName(){
        return this._lastName ;
    }

    get fullName(){
        return this._firstName + " " + this._lastName ;
    }

    get age(){
        return this._age ;
    }
}

const person = new Person("Fidel", "Castro", 18);

console.log(person.firstName);
console.log(person.lastName);
console.log(person.fullName);
console.log(person.age);


