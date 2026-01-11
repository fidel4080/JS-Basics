// NodeList  //

//Node list   = Statis collection of HTML elements by (id, class, element).
//              Created by using .querySelectorAll
//              Similar to an array, but no map(), filter(), reduce()
//              They won't update to automatically reflect changes


let buttons = document.querySelectorAll(".myButtons");

buttons.forEach(button => {
    button.textContent += "😎";
})



buttons.forEach(button => {
    button.addEventListener("mouseover", (event) => {
        event.target.style.backgroundColor = "lightblue";
    })
})

buttons.forEach(button => {
    button.addEventListener("mouseout", (event) => {
        event.target.style.backgroundColor = "green";
    })
})

//ADD AN ELEMENT TO NODELIST

let newBtn = document.createElement("button");   //step 1

newBtn.textContent = "Button 5"; //step 2
newBtn.classList = "myButtons";

document.body.appendChild(newBtn);  //step3 
// to add new element to node list...

buttons = document.querySelectorAll(".myButtons");
console.log(buttons);

//REMOVE AN ELEMENT

buttons.forEach(button => {
    button.addEventListener("click", (event) => {
        event.target.remove();
        buttons = document.querySelectorAll(".myButtons");  //to update the nodelist
        console.log(buttons);
    })
})





