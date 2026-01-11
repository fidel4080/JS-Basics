//How to hide a html element.//


const myButton = document.getElementById("myButton");
const myPic = document.getElementById("myPic");
const myP = document.getElementById("myP");

myButton.addEventListener("click", (event) => {

    if(myPic.style.visibility === "hidden"){
        myPic.style.visibility = "visible";
        myButton.textContent = "hide";
        myP.textContent = "";
    }
    else{
        myPic.style.visibility = "hidden"
        myButton.textContent = "Show";
        myP.textContent = "There is no pic now, click the button to reveal the pic"
    }
    
})