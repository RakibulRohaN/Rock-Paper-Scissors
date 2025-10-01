
const userScore = document.querySelector(".you-score");
const computerScore = document.querySelector(".com-score");
const displayMsg =document.querySelector(".displayMsg")
const choices = document.querySelectorAll(".choice");

const comChoices = () => {
    let arr = ["rock", "paper", "scissors"];
    let ind = Math.floor(Math.random() * 3);
     return arr[ind]
}
let youScore = 0
let comScore = 0

const gameWin = (userGameWin) => {
    if(userGameWin){
        youScore++
        userScore.innerText = youScore
        displayMsg.innerText = "YOU WON!!";
         displayMsg.style.backgroundColor = "#1d9321";
    }else{
        comScore++
        computerScore.innerText = comScore
         displayMsg.innerText = "You lose.";
         displayMsg.style.backgroundColor = "#991210ff";
    }
}


const drowGame = () => {
    displayMsg.innerText = "Game was drow try again."
    displayMsg.style.backgroundColor = "#0e0032";
}

        
const playGame = (userChoice) => {
    console.log(`user choice ${userChoice}`)
    let compChoice = comChoices()

    if(userChoice === compChoice){
        drowGame()
    }
    else{
        userGameWin = false
        if(userChoice === "rock"){
            userGameWin = compChoice === "paper"? false: true
        }
         else if(userChoice === "paper"){
            userGameWin = compChoice === "scissors"? false: true
        }
         else if(userChoice === "scissors"){
            userGameWin = compChoice === "rock"? false: true
        }
        gameWin(userGameWin)
    }

}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id")
        playGame(userChoice)
    })
   
})