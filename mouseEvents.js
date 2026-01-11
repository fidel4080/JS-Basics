//EVENT LISTENER//


//eventListener  = Listen for specific events to create interactive web pages
//                 some of the events are: click, mouseover and mouseout
//SYNTAX         => .addEventListener(event, callback);

// =========EXAMPLE===========//
const myBox = document.getElementById("myBox");
const myButton = document.getElementById("myButton");

myButton.addEventListener("click", (event) => {
    myBox.style.backgroundColor = "red";
    myBox.textContent = "OUCH!! 😥"
})

myButton.addEventListener("mouseover", (event) => {
    myBox.style.backgroundColor = "yellow";
    myBox.textContent = "What are you waiting for 🤦‍♂️"
})

myButton.addEventListener("mouseout", (event) => {
    myBox.style.backgroundColor = "rgb(16, 239, 16)";
    myBox.textContent = "Click me bana😁"
})
