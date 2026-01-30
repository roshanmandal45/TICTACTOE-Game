let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let newGamebtn = document.querySelector(".new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");


let turnO = true;
let showCount = 0;
let player1 = "";
let player2 = "";

const resetGame = () => {
   turnO = true;
   eableboxes();
   msgContainer.classList.add("hide");
   //getPlayerNames();
};

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const getPlayerNames = () => {
    player1 = prompt("Enter your name for Player 1 (O):");
    player2 = prompt("Enter your name for Player 2 (X):");
}

boxes.forEach((box)   => {
    box.addEventListener("click", ()  =>{
        if(turnO){
            box.innerText = "0";
            turnO = false;
        }
        else{
            box.innerText = "X";  
            turnO = true;
        }
        box.disabled = true;
    
        showCount++;
        
        let isWinner = checkWinner();

        if(!isWinner && showCount === 9){
            showDraw();
        }
    });
});



const disableboxes = () => {
    for (let box of boxes ){
        box.disabled = true;
    }
};

const eableboxes = () => {
    for (let box of boxes ){
        box.disabled = false;
        box.innerText = "";
    }
    showCount = 0;
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations 😂, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableboxes();
};

const showDraw = () => {
  msg.innerText = "😐 It's a Draw!";
  msgContainer.classList.remove("hide");
  disableboxes();
};

const checkWinner = () => {
    for (let pattern of winPatterns){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
            let winnerName = pos1Val === "0" ? player1 : player2;
                showWinner(winnerName);
               
            }
        }
    }
};

newGamebtn.addEventListener("click", resetGame);
reset.addEventListener("click",resetGame);
getPlayerNames();