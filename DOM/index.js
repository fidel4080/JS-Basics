// ===============DOM==================//
// DOM      = Document Object Model
//          = Object{} that represents the page that you see in the browser and provides you with an API to interact with it.
//            Web browsers constructs the DOM when it loads an HTML document, and structures all the elements in a tree-like representation
//            JS can access the DOM to dynamically change the content , structure and style of a web page    

//======================================================================================================================================

document.title = "My Website";
document.body.style.backgroundColor = "grey"

const welcomeMsg = document.getElementById("message");
let username = " Fidel Catro";

welcomeMsg.textContent += username == "" ? " Guest" : username;
