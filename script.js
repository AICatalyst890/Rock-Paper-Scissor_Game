let computerScore = 0;
let userScore = 0;

let userScore_div = document.querySelector("#userScore");
userScore_div.innerText=userScore;
userScore_div.style.fontSize="30px";

let computerScore_div = document.querySelector("#computerScore");
computerScore_div.innerText=computerScore;
computerScore_div.style.fontSize="30px";

let choiceArr = ["Rock","Paper","Scissor"];
let computerChoice;
let userChoice;

let rock_btn = document.querySelector("#rock");
let paper_btn = document.querySelector("#paper");
let scissor_btn = document.querySelector("#scissor");

let result = document.querySelector("#response");

function play(userChoice){
    computerChoice = choiceArr[Math.floor(Math.random() * choiceArr.length)];

    if(computerChoice===userChoice){
        result.innerText = "It is a Tie!";
        result.style.color = "black";
    }
    else if(computerChoice==="Rock" && userChoice==="Paper"){
        result.innerText = "You Win! Paper beats Rock";
        result.style.color="green";
        userScore++;
    }
    else if(computerChoice==="Rock" && userChoice==="Scissor"){
        result.innerText="You Lose! Rock beats Scissor";
        result.style.color="red";
        computerScore++;
    }
    else if(computerChoice==="Paper" && userChoice==="Scissor"){
        result.innerText="You Win! Scissor beats Paper";
        result.style.color="green";
        userScore++;
    }
    else if(computerChoice==="Paper" && userChoice==="Rock"){
        result.innerText="You Lose! Paper beats Rock";
        result.style.color="red";
        computerScore++;
    }
    else if(computerChoice==="Scissor" && userChoice==="Rock"){
        result.innerText = "You Win! Rock beats Scissor";
        result.style.color="green";
        userScore++;
    }
    else{
        result.innerText="You Lose! Scissor beats Paper";
        result.style.color="red";
        computerScore++;
    }

    // update scores in DOM
    userScore_div.innerText = userScore;
    computerScore_div.innerText = computerScore;
}

// attach proper event listeners to image elements
rock_btn.addEventListener("click", ()=> play("Rock"));
paper_btn.addEventListener("click", ()=> play("Paper"));
scissor_btn.addEventListener("click", ()=> play("Scissor"));

let reset_btn = document.querySelector("#reset");
reset_btn.addEventListener("click", resetGame);

function resetGame(){
    userScore = 0;
    computerScore = 0;
    userScore_div.innerText = userScore;
    computerScore_div.innerText = computerScore;
    result.innerText = "Game reset. Play again!";
    result.style.color = "black";
}
