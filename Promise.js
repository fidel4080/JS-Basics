//Promise //
// Promise  = An object that represents the future result of an asynchronous operation
//            The 3 states of a Promise : = Pending – still working
//                                        = Fulfilled (resolved) – success
//                                        = Rejected – failed  
// SYNTAX  =  new Promise((resolve, reject) => {asynchronous code}) 

function wakeUp(){
    
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const wokeUp = true;

            if(wokeUp){
                resolve("You woke up");
            }
            else{
                reject("You DID NOT wake up!!")
            }
            
        }, 3000);
    })
}

function brushTeeth(){
    
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const Brushed = false;

            if(Brushed){
                resolve("You Brushed your teeth");
            }
            else{
                reject("You DID NOT brush your teeth!");
            }

        }, 4000);
    })
}

function eatBreakfast(){
    
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const ate = true;

            if(ate){
                resolve("You ate breakfast");
            }
            else{
                reject("You DID NOT eat breakfast!");
            }
            
        }, 1500);
    })
}

//Promise chaining
wakeUp().then(value => {console.log(value); return brushTeeth()})    // The value is the one inside the resolve of wakeup fn
        .then(value => {console.log(value); return eatBreakfast()})
        .then(value => {console.log(value); console.log("Good Morning")})
        .catch(error => console.error(error));



  