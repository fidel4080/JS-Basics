// Key (keyboard)events => events are :keydown, keyup
//                         document.addEventListener(event, callback)

const myBox = document.getElementById("myBox")
const moveAmt = 50;
let x = 0;
let y = 0;
document.addEventListener("keydown", (event) => {
    myBox.style.backgroundColor = "lightgreen";
    myBox.textContent = "😁";

    event.preventDefault();

    if(event.key.startsWith("Arrow")){
        switch(event.key){
            case "ArrowUp":
                y -= moveAmt;
            break;

            case "ArrowDown":
                y += moveAmt;
            break;

            case "ArrowRight":
                x += moveAmt;
            break;

            case "ArrowLeft":
                x -= moveAmt;
            break;

        }

        myBox.style.top = `${y}px`;
        myBox.style.left = `${x}px`;
    }
})

document.addEventListener("keyup", (event) => {
    myBox.style.backgroundColor = "lightblue";
    myBox.textContent = "😎";
})