// JSON //
// JSON     = (JavaScript Object Notation) data-interchange format
//            used for exchanging data between a server and a web application
//            JSON files {key: value} OR [value1, value2, value3] OR [{v1}, {v2}]
//            JSON.stringify() = converts a JS object to a JSON string.
//            JSON.parse() = converts a JSON string to a JS object  


/*
const names = ["Fidel", "Fabian", "Gordon"]
const person = {
    "name": "Fidel",
    "age": 18,
    "isEmployed": true,
    "Hobbies": ["coding", "watching movies", "nature walks"]
}
const people = [
    {
        "name": "Fidel",
        "age": 18,
        "isEmployed": true,
        "Hobbies": ["coding", "watching movies", "nature walks"]
    },
    {
        "name": "Fabian",
        "age": 16,
        "isEmployed": true,
        "Hobbies": ["reading", "house chores", "playing video games"]
    },
    {
        "name": "Gordon",
        "age": 11,
        "isEmployed": false,
        "Hobbies": ["football", "riding bikes"]
    }
]

const jsonString = JSON.stringify(people);
console.log(people);         //JS object
console.log(jsonString);    //JSON string
*/

//======================================================================================================================================



const JSONNames = `["Fidel", "Fabian", "Gordon"]`;
const jsonPerson = `{"name": "Fidel","age": 18,"isEmployed": true,"Hobbies": ["coding", "watching movies", "nature walks"]}`;
const jsonPeople = `[{"name": "Fidel","age": 18,"isEmployed": true,"Hobbies": ["coding", "watching movies", "nature walks"]},
                    {"name": "Fabian","age": 16,"isEmployed": true,"Hobbies": ["reading", "house chores", "playing video games"]},
                    {"name": "Gordon","age": 11,"isEmployed": false,"Hobbies": ["football", "riding bikes"]}]`;


const parsedData = JSON.parse(jsonPeople);
console.log(parsedData);