console.log("hey");
let humanScore = 0
let computerScore = 0
let rounds = 0


function getComputerChoice(){
    let ind = Math.floor(Math.random() * 3)
    let choices = ["rock", "paper", "scissors"]
    return choices[ind]
}

function getHumanChoice(){
    let option = prompt("Enter your option")
    return option
}

function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase()
    computerChoice = computerChoice.toLowerCase()
    if(humanChoice === "rock"){
        if(computerChoice === "rock"){
            console.log("Draw");
        }
        else if(computerChoice === "paper"){
            console.log("You lose! Paper beats Rock");
            computerScore+=1
            return true
        }
        else if(computerChoice === "scissors"){
            console.log("You win! rock beats scissors");
            humanScore+=1
            return true
        }
    }
    else if(humanChoice === "paper"){
        if(computerChoice === "rock"){
            console.log("You win! paper beats rock");
            humanScore+=1
            return true
        }
        else if(computerChoice === "paper"){
            console.log("Draw");
        }
        else if(computerChoice === "scissors"){
            console.log("You lose! scissors beat paper");
            computerScore+=1
            return true
        }
    }
    else if(humanChoice === "scissors"){
        if(computerChoice === "rock"){
            console.log("You lose! rock beats scissors");
            computerScore+=1
            return true
        }
        else if(computerChoice === "paper"){
            console.log("You win! scissors beat paper");
            humanScore+=1
            return true
        }
        else if(computerChoice === "scissors"){
            console.log("Draw");
        }
    }
    else{
        console.log("Invalid option");
    }
    return false
}


function playGame(humanChoice,computerChoice){
    
    console.log(`Round: ${rounds+1}`);
    console.log(`Your option is: ${humanChoice}`);
    console.log(`Computer option: ${computerChoice}`);
    
    
    if(playRound(humanChoice,computerChoice)){
        rounds+=1
    }
    console.log("----");
}

while(rounds < 3){
    playGame(getHumanChoice(),getComputerChoice())
}
console.log(`Score human:${humanScore}, computer: ${computerScore}`);



