// ARRAY OF OBJECTS

const fruits = [{name: "apple", color: "red", calories: 45},
                {name: "Orange", color: "orange", calories: 70},
                {name: "mango", color: "green", calories: 109},
                {name: "banana", color: "yellow", calories: 150}]


fruits.forEach((fruits) => {console.log(fruits.color);})

const fruitsName = fruits.map((fruits) => {return fruits.name});
console.log(fruitsName);

const yellowFruits = fruits.filter((fruits) => {return fruits.color === "yellow"});
console.log(yellowFruits);

const maxFruit = fruits.reduce((max, fruit) => {
    if(max.calories > fruit.calories){
        return max;
    }
    else{
        return fruit;
    }
})
console.log(maxFruit);

const minFruit = fruits.reduce((min, fruit) => {
    if(min.calories < fruit.calories){
        return min;
    }
    else{
        return fruit;
    }
})
console.log(minFruit);








