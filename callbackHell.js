// CallBack Hell//
// Callback hell = Situation in JS where callbacks are nested within other callbacks to the degree where the code is difficult to read
//                  Old pattern to handle asynchronous functions
//                 To avoid them, use promises + async/ await 

//=========EXAMPLE==================//

/*
function task1(){
    console.log("Task 1 complete!");
}

function task2(){
    console.log("Task 2 complete!");
}

function task3(){
    console.log("Task 3 complete!");
}

function task4(){
    console.log("Task 4 complete!");
}

task1();
task2();
task3();
task4();

console.log("All tasks complete");                       */

//


function task1(callback){
    setTimeout(() => {
        console.log("Task 1 complete!");
        callback();
    } ,3000)
}

function task2(callback){
    setTimeout(() => {
        console.log("Task 2 complete!");
        callback();
    } ,1000)
}


function task3(callback){
    setTimeout(() => {
        console.log("Task 3 complete!");
        callback();
    } ,4500)
}

function task4(callback){
    setTimeout(() => {
        console.log("Task 4 complete!");
        callback();
    } ,2000)
}

///Now this is callback hell
task1(() => {
    task2(() => {
        task3(() => {
            task4(() => {
                console.log("All tasks complete");
            })
        })
    })
});




