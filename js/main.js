console.log("Hello, World!")

log=console.log;
let humanScore;
let computerScore;

function fetchComputerChoice(){
    let randomNumber=Math.random();
    
    if (randomNumber<=0.33){
        return log("Rock");
    }
    else if(randomNumber>0.33 && randomNumber<=0.66){
        return log("Paper");
    }
    else{
        return log("Scissor");
    }
}

function getHumanChoice(){
    let humanChoice=prompt("Choose between Rock, Paper and Scissors.");
    return log(HumanChoice);
}
getHumanChoice();
fetchComputerChoice();
