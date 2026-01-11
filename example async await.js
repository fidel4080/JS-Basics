function internetConnection(){

    return new Promise((resolve, reject) => {

        setTimeout(() => {
            const internetConnected = true;

            if(internetConnected){
                resolve("You are connected to the internet");
            }
            else{
                reject("You have no internet connection. Please connect and try again!");
            }
        }, 2000);
    });
}

function joinClass(){

    return new Promise((resolve, reject) => {

        setTimeout(() => {
            const classJoined = false;
            
            if(classJoined){
                resolve("You have joined the online class");
            }
            else{
                reject("You DID NOT join the online class!");
            }
        }, 3000);
    })
}

function submitAttendance(){

    return new Promise((resolve, reject) => {

        setTimeout(() => {
            const attendanceSubmitted = true;

            if(attendanceSubmitted){
                resolve("You have submitted the attendance");
            }
            else{
                reject("You HAVE NOT submitted the attendance!!");
            }
        }, 4000)
        

    
    })
}
/*
internetConnection().then(value => {console.log(value); return joinClass()})
                    .then(value => {console.log(value); return submitAttendance()})
                    .then(value => {console.log(value); console.log("Completed!!")})
                    .catch(error => console.log(error))   */

//async and await

async function classRoutine(){

    try{
        const connectionToInternet = await internetConnection();
        console.log(connectionToInternet);

        try{
            const classWasJoined = await joinClass();
            console.log(classWasJoined);
        }
        catch(error){
            console.error(error);
        }
        
        const attendanceWasSubmitted = await submitAttendance();
        console.log(attendanceWasSubmitted);
    }
    catch(error){
        console.error(error);
    }

    finally{
        console.log("Routine Finished!!");
    }
    
}

classRoutine();