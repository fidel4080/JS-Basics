//DOM Navigation  = The process of navigation through the structure of an html document using javascript

// .firstElementChild
// .lastElementChild
// .nextElementSibling
// .previousElementSibling
// .parentElement
// .children

/*
    //firstElementChild
const ulElement1 = document.getElementById("fruits");
const firstChild  =  ulElement1.firstElementChild;
firstChild.style.color = "blue"

    //lastElementChild
const ulElement2 = document.getElementById("vegetables");
const lastChild = ulElement2.lastElementChild;
lastChild.style.color = "green"
*/
/*
const ulElements = document.querySelectorAll("ul");

ulElements.forEach((elements) => {
    const lastElements = elements.lastElementChild;
    lastElements.style.color = "blue"
})
*/


//====================================================================

//nextElementSibling / previousElementSibling
/*
const element = document.getElementById("Mango");
const prevElement = element.previousElementSibling;
prevElement.style.backgroundColor = "pink";  */

//=======================================================================
//parentElement
/*
const element = document.getElementById("Cabbage");
const parent = element.parentElement;
parent.style.backgroundColor = "blue"; */


//=======================================================================================
//children
const element = document.getElementById("colors");
const child = element.children;

Array.from(child).forEach((children) => {
    children.style.backgroundColor = "green";
})








