//How to add and change HTML

//STEP 1 CREATE THE ELEMENT
const newH1 = document.createElement("h1");

//STEP 2 ADD ATTRIBUTES / PROPERTIES
newH1.textContent = "This h1 was built by JS"
newH1.id = "myH1"
newH1.style.color = "red";
newH1.style.textAlign = "center";

//STEP 3 APPEND or PREPEND ELEMENT TO DOM
//document.body.prepend(newH1); //puts the element as first child
//document.body.append(newH1) ; //puts as last child 
document.getElementById("box1").append(newH1);
// document.getElementById("box1").prepend(newH1);
const box3 = document.getElementById("box3");
// document.body.insertBefore(newH1, box3);   //insertBefore(new element, current element)
 
//STEP 3 REMOVE HTML ELEMENT
document.getElementById("box1").removeChild(newH1);