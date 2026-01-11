// async / await //
//async = makes a function return a promise
//await = makes an async function wait for a promise.
// async/await  = makes you to write asynchronous code in a synchronous manner
//                async doesnt have resolve , reject parameter
//                Everything after await is placed in an event queue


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


async function dailyRoutine(){

    try{
        const awake = await wakeUp();
        console.log(awake);

        const teethBrushed = await brushTeeth();
        console.log(teethBrushed);

        const ateFood = await eatBreakfast();
        console.log(ateFood);

        console.log("Good Morning!");
    }
    catch(error){
        console.error(error);
    }
    

    
}

dailyRoutine();