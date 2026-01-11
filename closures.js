// ======CLOSURES=====//

//closures    = A function defined inside of another function, the inner functiion has access to the variables and scopes of the outer function
//              They allow for private variables and state maintenance.
//              Used frequently in JS frameworks(angular, React, Vue).

//=======EXAMPLES========


function outer(){
    let message = "Hello";

    function inner(){
        console.log(message);
    }

    inner();
}

outer();



//=======================================================================================================================

function createCounter(){
    let count = 0;

    function increment(){
    count ++;
    console.log(`The count has been increased to ${count}`);
    }

    function getCount(){
        return count;
    }

    return {increment, getCount};
}


const myCounter = createCounter();
myCounter.increment();
myCounter.increment();
myCounter.increment();
myCounter.increment();
myCounter.increment();
console.log(`The current count is ${myCounter.getCount()}`);



//=========================================================================================================================================
//A program to find scores in a game



function game(){

    let score = 0;

    function increaseScore(points){
    score += points; 
    console.log(`+${points}pts`);
    }

    function decreaseScore(points){
    score -= points; 
    console.log(`-${points}pts`); 
    }

    function totalScore(){
    return score;
    }

    return{increaseScore, decreaseScore, totalScore};
}

const playerScore = game();

playerScore.increaseScore(8);
playerScore.increaseScore(5);
playerScore.decreaseScore(4);
console.log(`The player's final score is ${playerScore.totalScore()}pts`);
