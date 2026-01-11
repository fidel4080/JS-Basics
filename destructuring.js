// ===== DESTRUCTURING ====== //

//Destructuring           = extract values from arrays and objects then assign them to variables in  convinient way( clean, short way)
//                        []  ->      to perform array destructuring
//                        {}  ->      to perform object destructuring

//=======EXAMPLES========
//1.SWAP VALUES OF TWO VARIABLES

let a = 1;
let b = 2;

//L.H.S is destructuring while R.H.S is an array
[a, b] = [b, a];

console.log(a);
console.log(b);


//2.SWAP 2 ELEMENTS WITHIN AN ARRAY

const colors = ["red", "orange", "green", "blue", "black"];

[colors[4], colors[0]] = [colors[0], colors[4]] ;
console.log(colors);


//3.ASSIGN ARRAY ELEMENTS TO VARIABLES

const [firstColor, secondColor, thirdColor, ...extraColors] = colors; //Use the above array of colors (remember you swapped [0] and [4])
console.log(firstColor);
console.log(secondColor);
console.log(thirdColor);
console.log(extraColors);


//4.EXTRACTING VALUES FROM OBJECTS

const person1 = {
    firstName: "fidel",
    lastName: "Castro",
    age: 18,
    job: "JS developer",
}

const person2 = {
    firstName: "Fabian",
    lastName: "Ochieng'",
    age: 15,
}

const {firstName, lastName, age, job = "none"} = person2;

console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job);


//5.DESTRUCTURE IN FUCTION PARAMETERS


function displayStudents({firstName, lastName, age, job = "none"}){
    console.log(`Student's name: ${firstName} ${lastName}`);
    console.log(`Student's age: ${age}`);
    console.log(`Student's job:${job}`);
}

const student1 = {
    firstName: "Gordon",
    lastName: "Owino",
    age: 13,
}

const student2 = {
    firstName: "David",
    lastName: "Owuor",
    age: 14,
    job: "Freelancer"
}


displayStudents(student1);
displayStudents(student2);


