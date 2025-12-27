let themebtn= document.querySelector("#theme");
let themeIcon = document.querySelector("#themeicon");

let currTheme="light";
let userScore=0;
let compScore=0;



const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const restartBtn = document.querySelector("#restart");

restartBtn.addEventListener("click",() => {
  userScore=0;
  compScore=0;

  userScorePara.innerText=0;
  compScorePara.innerText=0;

  msg.innerText="Play your Move";
  msg.style.backgroundColor="";
})



const genCompChoice = () => {
  const options = ["rock","paper","scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
}

const drawGame = () => {
  msg.innerText="Game was Draw, Play Again";
  msg.style.backgroundColor = "#283845";
}

const showWinner = (userWin, userChoice, compChoice) =>{
  if(userWin){
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText=`You win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "#568203";
    
    
  }else{
    compScore++;
    compScorePara.innerText = compScore;

    msg.innerText=`You Lost. ${compChoice} beats Your ${userChoice}`;
    msg.style.backgroundColor = "#C51E3A";
    
  }
}

const playGame = (userChoice) => {
  // console.log("User choice",userChoice);
  const compChoice = genCompChoice();
  // console.log("comp choice",compChoice);

  if(userChoice === compChoice){
    drawGame();
  }else{
    let userWin = true;

    if(userChoice === "rock"){
      userWin = compChoice === "paper" ? false:true;
    }else if(userChoice === "paper"){
      userWin = compChoice === "scissors" ? false : true;
    }else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
}

choices.forEach((choice) => {
  // console.log(choice);
  choice.addEventListener("click", () =>{
    const userChoice = choice.getAttribute("id")
    // console.log("choice was clicked",userChoice);
    playGame(userChoice);
  })
})

themebtn.addEventListener("click",() =>{
  if(currTheme==="light"){
    currTheme="dark";
    document.querySelector("body").classList.add("dark");
    
    document.querySelector("body").classList.remove("light");

    themeIcon.src="moon.png";
  }
  else{
    currTheme="light";
    document.querySelector("body").classList.add("light");
    // themebtn.innerText = "light";
    document.querySelector("body").classList.remove("dark");
    themeIcon.src="sun.png";
  }
  // console.log(currMode);
})