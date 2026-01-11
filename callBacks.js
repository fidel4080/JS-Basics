//------CALLBACKS------

function greet(name) {
  console.log("Hello " + name);
}

function processUser(callback) {
  const userName = "Fidel";
  callback(userName);   // calling the callback
}

processUser(greet); 

//----------------------------------------------------------------------------------------------------------------------


function done() {
  console.log("Finished waiting");
}

setTimeout(done, 2000); 


//========================================================================================================================




//A callback is a function that is passed as an argument to another function

//Used to handle asynchronous operations : -Reading a file
//                                         -Network request
//                                         -Interacting with databases




function hello(callback){
    console.log("Hello!!");
    callback();
}

function greeting(){
    console.log("How are you!");
}
hello(greeting);



//==========================================================================================================================


function sum(callback, x, y){
    let result = x + y;
    callback(result);
}

function display(result){
    console.log(result);
}

sum(display, 1, 9);







