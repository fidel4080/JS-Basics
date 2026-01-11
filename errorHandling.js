//========ERROR===========//


//ERROR     = An object that is created to represent a problem that occurs
//When to use error handling: - User input Validation
//                            - API requests 
//                            - File operations 
//                            - Database calls  
//                            -(Anything unpredictable)  
//  When uncaught interrupt the normal flow of the program

//-----------------------------------------------------------------------------------------------

// HOW TO HANDLE ERRORS WHEN THEY OCCUR   :- we use: -try{} -> Encloses the code that might potentially cause an error
//                                                   -catch{} -> Catch and handle any thrown errors from try {}
//                                                   -finally{} -> (optional) Always executes. Used for cleanup (closing files, close connections, release resources)  


//==================Examples===========================
/*
try {
    console.log("There is no error");//enclose a code that mat cause an error
}
catch(error){
    console.error(error); //get the error
}
finally{
    console.log("This always excecutes"); //close files
}

console.log("You have reached the end!"); //the program continues even if there was any error

*/


try{
    const dividend = Number(window.prompt("Enter a dividend"));
    const divisor = Number(window.prompt("Enter a divisor"));

    if(divisor == 0){
        throw new Error("You can not divide by zero");
    }  
    
    if(isNaN(dividend) || isNaN(divisor)){
        throw new Error("Values must be a number!!");
    }
    const quotient = dividend / divisor;
    console.log(quotient);
}
catch(error){
    console.error(error);
}



console.log("You have reached the end!");