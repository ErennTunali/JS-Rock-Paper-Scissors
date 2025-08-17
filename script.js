function getComputerChoice(){
    let randomChoice = Math.random()
    let choice;
    if (randomChoice < 0.33){
        choice = "rock";
    }
    else if (randomChoice < 0.66){
        choice = "paper";

    }
    else if (randomChoice < 1){
        choice = "scissors";
    }
    return choice;


}


function playRound(event){
    human = event.target.innerText.toLowerCase();
    computer = getComputerChoice();

    



    if(human == "rock" && computer == "rock"){
        console.log("Draw");
    }
    else if(human == "rock" && computer == "paper"){
        console.log("You lose");
        computerScore ++;
    }
    else if (human == "rock" && computer == "scissors"){
        console.log("you win");
        humanScore ++;
    }
    else if (human == "paper" && computer == "paper"){
        console.log("draw");
    }
    else if (human == "paper" && computer == "rock"){
        console.log("you win");
        humanScore++;
    }
    else if (human == "paper" && computer == "scissors"){
        console.log("you lose");
        computerScore++;
    }
    else if (human == "scissors" && computer == "scissors"){
        console.log("draw");
    }
    else if (human == "scissors" && computer == "rock"){
        console.log("you lose");
        computerScore++;
    }
    else if (human == "scissors" && computer == "paper"){
        console.log("you win");
        humanScore++;
    }

    let rockButton = document.querySelector("rock-button");
    let paperButton = document.querySelector("paper-button");
    let scissorsButton = document.querySelector("scissors-button");

    let playerScoreDisplay = document.querySelector("player-score-display");
    let computerScoreDisplay = document.querySelector("computer-score-display");

    rockButton.addEventListener("click", playRound(event));
    paperButton.addEventListener("click", playRound(event));
    scissorsButton.addEventListener("click", playRound(event));

    






}








