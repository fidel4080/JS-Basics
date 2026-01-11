//==== ASYNCHRONOUS CODE======//

//asynchronous    = allows multiple operations to be performed concurrently without waiting.
//                  allows JavaScript to perform long-running tasks without blocking the execution of other code.
//                  aids in (I/O opeartions, network requests, fetching data)
//                  Handled with Callbacks, Promises, async/await

//setTimeout is an example of asynchronous code

//==========EXAMPLE=============

setTimeout(() => {
    console.log("Task1");
}, 3000);

console.log("Task2");
console.log("Task3");
console.log("Task4");

//--------------------------------------------------------------------------------------------------------------------------------------


//If it is crucial that task 2-4 finishes right after task 1 , use a callback
function func1(callback){
    setTimeout(() => {
        console.log("Task1");
        callback();
    }, 4000)
}

function func2(){
    console.log("Task2");
    console.log("Task3");
    console.log("Task4");  
}

func1(func2);


