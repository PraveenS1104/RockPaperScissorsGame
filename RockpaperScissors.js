
const choices=["rock","paper","scissors"];
const playerDisplay = document.getElementById("playerdisplay");
const computerDisplay = document.getElementById("computerdisplay");
const resultDisplay = document.getElementById("resultdisplay");
const PlayerscoreDisplay=document.getElementById("PlayerscoreDisplay");
const ComputerscoreDisplay=document.getElementById("ComputerscoreDisplay");
let playerscore=0;
let computerscore=0;
function playGame(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    let result="";

    if(playerChoice===computerChoice){
        result="IT's A TIE";
    }
    else{
        switch(playerChoice){
            case "rock":
                result=(computerChoice==="scissors")? "YOU WIN!":"YOU LOSE!";
                break;
            case "scissors":
                result=(computerChoice==="paper")? "YOU WIN!":"YOU LOSE!";
                break;
            case "paper":
                result=(computerChoice==="rock")? "YOU WIN!":"YOU LOSE!";
                break;
        }
    }
    playerDisplay.textContent=`Player: ${playerChoice}`;
    computerDisplay.textContent=`Computer: ${computerChoice}`; 
    resultDisplay.textContent=result;
    resultDisplay.classList.remove("greenText","redText");
    switch(result){
            case "YOU WIN!":
                resultDisplay.classList.add("greenText");
                playerscore++;
                PlayerscoreDisplay.textContent=playerscore;
                break;
            case "YOU LOSE!":
                resultDisplay.classList.add("redText");
                computerscore++;
                ComputerscoreDisplay.textContent=computerscore;
                break;
           
    }

}
