//========class=========

// class========   (ES6 feature) Provides a cleaner and structured way to work with objects compared to traditional
//                 constructor functions.
//   Examples as static keyword, inheritance and encapsulation

//===========EXAMPLE=========


class Product{
    constructor(name, price){
        this.name = name;
        this.price = price;
    }

    displayProduct(){
        console.log(`Product: ${this.name}`);
        console.log(`Price (tax exclusive): $${this.price.toFixed(2)}`);
    }

    totalPrice(){
        return this.price + (this.price * salesTax);
    }
}

const salesTax = 0.05 //5%
const product1 = new Product("shirt", 23);
const product2 = new Product("Trouser", 50);
const product3 = new Product("Sweater", 78);

//Displays
product1.displayProduct();
const total1 = product1.totalPrice();
console.log(`Your total price (tax inclusive) is: ${total1}`);

product2.displayProduct();
const total2 = product2.totalPrice();
console.log(`Your total price (tax inclusive) is: ${total2}`);

product3.displayProduct();
const total3 = product3.totalPrice();
console.log(`Your total price (tax inclusive) is: ${total3}`);



