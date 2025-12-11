/*-------------------------------- Constants --------------------------------*/
const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

/*---------------------------- Variables (state) ----------------------------*/
let board;
let turn;
let winner;
let tie;
/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll(".sqr");
const messageEl = document.querySelector("#message");
const resetButtonEl = document.querySelector("button")
/*-------------------------------- Functions --------------------------------*/
const render = () => {
  console.log("Render function");
  updateBoard();
  updateMessage();
};
const updateBoard = () => {
  board.forEach((cellValue, index) => {
    const square = squareEls[index];
    square.textContent = cellValue;
  });
};
const updateMessage = () => {
  if (winner === false && tie === false) {
    messageEl.textContent = `${turn}'s turn!`;
  } else if (winner === false && tie === true) {
    messageEl.textContent = "it's a tie!";
  } else {
    messageEl.textContent = `${turn} has won!`;
  }
};
const handleClick = (event) => {
  const squareIndex = Number(event.target.id);
  if (board[squareIndex] || winner) {
    return;
  }
  placePiece(squareIndex);
  checkForWinner();
  checkForTie();
  switchPlayerTurn();
  render();
};
const placePiece = (index) => {
  board[index] = turn;
};
const checkForWinner = () => {
  //TBU code
  winningCombos.forEach(combo => {
    const firstIndex = combo[0]
    const secondIndex = combo[1]
    const thirdIndex = combo[2]
    const firstValue = board[firstIndex]
    const secondValue = board[secondIndex]
    const thirdValue = board[thirdIndex]
    if(firstValue && firstValue === secondValue && firstValue === thirdValue){
        winner = true
        return
    }
  }) 
};

const checkForTie = () => {
  if (winner === true) {
    return;
  } else if (!board.includes("")) {
    tie = true;
  }
};

const switchPlayerTurn = () => {
  if (winner) {
    return;
  }
  if (turn === "X") {
    turn = "O";
  } else {
    turn = "X";
  }
};

const init = () => {
  board = ["", "", "", "", "", "", "", "", ""];
  turn = "X";
  winner = false;
  tie = false;
  render();
};

init();
/*----------------------------- Event Listeners -----------------------------*/
squareEls.forEach(function (squareEl) {
  squareEl.addEventListener("click", handleClick);
});
resetButtonEl.addEventListener("click", init)