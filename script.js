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

let rockButton = document.querySelector(".rock-button");
let paperButton = document.querySelector(".paper-button");
let scissorsButton = document.querySelector(".scissors-button");

let playerScoreDisplay = document.querySelector(".player-score-display");
let computerScoreDisplay = document.querySelector(".computer-score-display");

let humanChoiceDisplay = document.querySelector(".human-choice-display");
let computerChoiceDisplay = document.querySelector(".computer-choice-display");

let roundStatusDisplay = document.querySelector(".round-status");
let gameStatusDisplay = document.querySelector(".game-status");

let displayContainer = document.querySelector(".score-display");


let humanScore = 0;
let computerScore = 0;





function playRound(event){
    human = event.target.innerText.toLowerCase();
    computer = getComputerChoice();
    
    humanChoiceDisplay.innerText = `Your choice: ${human}`;
    computerChoiceDisplay.innerText = `Computer choice: ${computer}`;



    



    if(human == "rock" && computer == "rock"){
        roundStatusDisplay.innerText = "Round Winner: Draw";

    }
    else if(human == "rock" && computer == "paper"){
        roundStatusDisplay.innerText = "Round Winner: Computer";
        computerScore ++;
    }
    else if (human == "rock" && computer == "scissors"){
        roundStatusDisplay.innerText = "Round Winner: Player";
        humanScore ++;
    }
    else if (human == "paper" && computer == "paper"){
        
        roundStatusDisplay.innerText = "Round Winner: Draw";

    }
    else if (human == "paper" && computer == "rock"){
        
        roundStatusDisplay.innerText = "Round Winner: Player";
        humanScore++;
    }
    else if (human == "paper" && computer == "scissors"){
        
        roundStatusDisplay.innerText = "Round Winner: Computer";
        computerScore++;
    }
    else if (human == "scissors" && computer == "scissors"){
        
        roundStatusDisplay.innerText = "Round Winner: Draw";

    }
    else if (human == "scissors" && computer == "rock"){
        roundStatusDisplay.innerText = "Round Winner: Computer";
        computerScore++;
    }
    else if (human == "scissors" && computer == "paper"){
        
        roundStatusDisplay.innerText = "Round Winner: Player";
        humanScore++;
    }

    playerScoreDisplay.innerText = `Player: ${humanScore}`;
    computerScoreDisplay.innerText = `Computer: ${computerScore}`;

    if (humanScore === 3 || computerScore === 3){
        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorsButton.disabled = true;
        if(humanScore === 3){
            gameStatusDisplay.innerText = "You win!";

        }
        else{
            gameStatusDisplay.innerText = "Computer wins the game.";
        }
        addRestartButton();








    }



    






}
function addRestartButton(){

    let restartButton = document.createElement("button");
    restartButton.innerText = "Restart";
    restartButton.style.backgroundColor = "lightblue";
    restartButton.style.height = "60px";
    restartButton.style.width = "200px";
    displayContainer.appendChild(restartButton);



    function restart(){
        humanScore = 0;
        computerScore = 0;
        humanChoiceDisplay.innerText = "Your choice: ";
        computerChoiceDisplay.innerText = "Computer choice: ";

        roundStatusDisplay.innerText = "Round Winner: ";
        computerScoreDisplay.innerText = "Computer: 0";
        playerScoreDisplay.innerText = "Player: 0";

        rockButton.disabled = false;
        paperButton.disabled = false;
        scissorsButton.disabled = false;

        restartButton.remove();



    }













    restartButton.addEventListener("click", restart);


}



rockButton.addEventListener("click", playRound);
paperButton.addEventListener("click", playRound);
scissorsButton.addEventListener("click", playRound);









