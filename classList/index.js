//classList//

// class list  = Element property in JS used to interact with an element's list of classes (CSS classes)
//               Allows you to make reusable classes for many elements accross your webpage

// add()
// remove()
// toggle (remove if present , Add if not)
// replace(oldClass, newClass)
// contains()

let myButtons = document.querySelectorAll(".myButtons");

myButtons.forEach(buttons => {
    buttons.classList.add("enabled");
})

myButtons.forEach((buttons) => {
    buttons.addEventListener("mouseover", (event) => {
        event.target.classList.add("hover");
    })
})

myButtons.forEach((buttons) => {
    buttons.addEventListener("mouseout", (event) => {
        event.target.classList.remove("hover");
    })
})

myButtons.forEach((buttons) => {
    buttons.addEventListener("click", (event) => {
        if(event.target.classList.contains("disabled")){
            event.target.textContent += "😒";   
        }

        else{
            event.target.classList.replace("enabled", "disabled");
        }
    })
})








 