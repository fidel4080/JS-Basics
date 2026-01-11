//STEP 1 :CREATE THE ELEMENT
const newList = document.createElement("li");

//STEP 2: ADD ATTRIBUTES / PROPERTIES
newList.textContent  = "Coconut";
newList.id = "coconut";
newList.style.fontWeight = "bold";
newList.style.backgroundColor = "blue";
//STEP 3: APPEND or PREPEND ELEMENT TO DOM
// document.getElementById("fruits").append(newList);
//const banana = document.getElementById("Banana");
//document.getElementById("fruits").insertBefore(newList, banana );
const lists = document.querySelectorAll("#fruits li");
document.getElementById("fruits").insertBefore(newList,lists[0]);

// STEP 4: REMOVE HTML 

document.getElementById("fruits").removeChild(newList);
