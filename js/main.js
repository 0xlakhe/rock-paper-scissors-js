console.log("Hello, World!");

log = console.log;
let humanScore = 0;
let computerScore = 0;

function fetchComputerChoice() {
  let randomNumber = Math.random();
  let computerChoice;

  if (randomNumber <= 0.33) {
    computerChoice = "Rock";
    log(computerChoice);
    return computerChoice;
  } else if (randomNumber > 0.33 && randomNumber <= 0.66) {
    computerChoice = "Paper";
    log(computerChoice);
    return computerChoice;
  } else {
    computerChoice = "Scissor";
    log(computerChoice);
    return computerChoice;
  }
}

function getHumanChoice() {
  let humanChoice = prompt("Choose between Rock, Paper and Scissor.");
  log(humanChoice);
  return humanChoice;
}

/* function playRound(humanChoice, computerChoice) {
  hChoice = humanChoice.toUpperCase();
  cChoice = computerChoice.toUpperCase();
  let human = false;

  if (hChoice == "ROCK" && cChoice == "PAPER") {
    log("You lose! Paper beats Rock");
  } else if (hChoice == "SCISSOR" && cChoice == "ROCK") {
    log("You lose! Rock beats Scissor");
  } else if (hChoice == "PAPER" && cChoice == "SCISSOR") {
    log("You lose! Scissor beats Paper");
  } else if (hChoice == "PAPER" && cChoice == "ROCK") {
    log("You win! Paper beats Rock");
    human = true;
  } else if (hChoice == "ROCK" && cChoice == "SCISSOR") {
    log("You win! Rock beats Scissor");
    human = true;
  } else if (hChoice == "SCISSOR" && cChoice == "PAPER") {
    log("You win! Scissor beats Paper");
    human = true;
  }

  if (human == true) {
    humanScore++;
    log("human score:", humanScore);
  } else {
    computerScore++;
    log("computer score:", computerScore);
  }
}
 */

function playGame() {
  function playRound(humanChoice, computerChoice) {
    hChoice = humanChoice.toUpperCase();
    cChoice = computerChoice.toUpperCase();
    let human = false;

    if (hChoice == cChoice) {
      tie = "Its a tie";
      log(tie);
      return tie;
    } else if (hChoice == "ROCK" && cChoice == "PAPER") {
      log("You lose! Paper beats Rock");
    } else if (hChoice == "SCISSOR" && cChoice == "ROCK") {
      log("You lose! Rock beats Scissor");
    } else if (hChoice == "PAPER" && cChoice == "SCISSOR") {
      log("You lose! Scissor beats Paper");
    } else if (hChoice == "PAPER" && cChoice == "ROCK") {
      log("You win! Paper beats Rock");
      human = true;
    } else if (hChoice == "ROCK" && cChoice == "SCISSOR") {
      log("You win! Rock beats Scissor");
      human = true;
    } else if (hChoice == "SCISSOR" && cChoice == "PAPER") {
      log("You win! Scissor beats Paper");
      human = true;
    }

    if (human == true) {
      humanScore++;
      log("human score:", humanScore);
    } else {
      computerScore++;
      log("computer score:", computerScore);
    }
  }

  if (humanScore + computerScore == 5) {
    if (humanScore > computerScore) {
      log("You Win!!!");
    } else {
      log("You lose :(:(:(");
    }
  }
  if (humanScore + computerScore != 5) {
    playRound(getHumanChoice(), fetchComputerChoice());
    playGame();
  }
}

playGame();
