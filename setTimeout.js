// ======SetTimeout()====== //
//setTimeout       = A JS function that allows you to schedule the execution of a function after a certain amount of time(milliseconds)
// SYNTAX ->      setTimeOut(callBack, delay);

//===========EXAMPLES=============


//  setTimeout(() => {console.log("Hello User!!");}, 3000);

//clearTimeout(timeoutId) = can cancel tha timeout before it triggers
//   const timeoutId = setTimeout(() => {console.log("Hello User!!");}, 3000);
//   clearTimeout(timeoutId);

let timeoutId;
function startTimer(){
    timeoutId = setTimeout(() => {window.alert("Hello User")}, 3000);
    console.log("STARTED");
}

function endTimer(){
    clearTimeout(timeoutId);
    console.log("STOPPED");
}



