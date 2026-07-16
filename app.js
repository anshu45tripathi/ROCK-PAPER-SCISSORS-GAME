let playerScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const Message= document.querySelector("#msg");

const userScorepara = document.querySelector("#player-score");
const computerScorepara = document.querySelector("#computer-score");

const gencomputerchoice =() =>
{ 
    const options = ["rock", "paper", "scissors"];

    // rock ,paper, scissors;

   const randomidx= Math.floor(Math.random() * 3);
   return options[randomidx]
}

const drawgame = () =>
{
    console.log("It's a tie");
    Message.innerText = "Game was Draw.play Again";
      Message.style.backgroundColor = "green";
}
const showWinner = (userwin) =>
{
  if(userwin)
  {
    playerScore++;
    userScorepara.innerText = playerScore;
    console.log("you win");
    Message.innerText = "you win";
    Message.style.backgroundColor = "blue";
  }else{
    computerScore++;
    computerScorepara.innerText = computerScore;
    console.log("you loos");
    Message.innerText = "you loos";
    Message.style.backgroundColor = "red";
  }
}

const playgame =(userChoice ) =>
{
    console.log ("User choice =", userChoice);
    // generat compuetr choice:
    const compchoice = gencomputerchoice();
    console.log ("computer choice =", compchoice);
  if(userChoice === compchoice)
  {
    //console.log("It's a tie");
    drawgame();
  } else{
    let userwin=true;
    if(userChoice === "rock" ){
      userwin = compchoice === "paper" ? false : true;
    } else if(userChoice === "paper" ){
      userwin = compchoice === "scissors" ? false : true;
    } 
    else{
     userwin = compchoice === "rock" ? false : true;
    }
    showWinner(userwin);
  }
}

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userchoice = choice.getAttribute("id");
   // console.log("choice clicked", userchoice);
    playgame( userchoice )
  });
  
  });