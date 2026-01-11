// ELEMENT SELECTORS //

// element selectors = Methods used to target and manipulate HTML documents
//                     Allow you to select 1 or multiple items from the DOM

// ======EXAMPLES=======

// 1. document.getElementById();         //Returns(ELEMENT  OR  NULL)
// 2. document.getElementsByClassName(); //Returns( HTML COLLECTION)
// 3. document.getElementsByTagName();   //Returns( HTML COLLECTION)
// 4. document.querySelector();         //Returns(first ELEMENT  OR  NULL)
// 5. document.querySelectorAll();      //NODELIST   


/*
let display = document.getElementById("myH1");
display.textContent = "Hello";
display.style.backgroundColor = "purple";
display.style.textAlign = "center"

console.log(display); */    //returns the elements of that Id if it finds it,  but when an error is caught when assigning the ID to display it will return null

//----------------------------------------------------------------------------------------------------------

/*
const myFruits = document.getElementsByClassName("fruits");
// work as arrays
myFruits[1].style.backgroundColor = "red";

for(let fruit of myFruits){
    fruit.style.color = "blue";
}

//----if you want to use array methods, type cast it i.e , Array.from(className)
Array.from(myFruits).forEach((fruits) => {
    fruits.style.backgroundColor = 'black'
})

//============================================================================================================
//document.getElementsByTagName() is similar to document.getElementsByClassName()

  //   TagName  is e.g h1, h2, ul, li.


//============================================================================================================================
//document.querySelector() returns the first element, class, or tagName on the html
const matunda = document.querySelector(".fruits");
matunda.style.color = "yellow"
*/
//==========================================================================================================================================
//document.querySelectorAll() => returns a node list. the node list has built in arraymethods, you do not have to type cast it as className

const items = document.querySelectorAll("li");
items.forEach((ul) =>{
    ul.style.backgroundColor = "blue";
})



   