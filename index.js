const board = document.getElementById("board");
const boardWrapper = document.getElementById("board-wrapper");
const btn = document.getElementById("btn");
const time = document.getElementById("time");
const score = document.getElementById("score");
const highScore = document.getElementById("highScore");
const container = document.getElementById("game-container");
const initialHTML = container.innerHTML;
let startAgain = null;

let height;
let width;
const box = 30;
let rows;
let cols;
let direction = "left";
let foodPosition = null;
let initialTime = 0;
let gameTimer = null;
let initialScore = 0;
let gamerScore = null;
let initialHighScore = 0;
let gamerHighScore = null;
let gameLoop = null;
let snakePosition = [
  { x: 27, y: 7 },
  { x: 28, y: 7 },
  { x: 29, y: 7 },
  { x: 30, y: 7 },
];

//Start again if any keypress

function initGame() {
  if (board) {
    height = board.offsetHeight;
    width = board.offsetWidth;
    rows = Math.floor(height / box);
    cols = Math.floor(width / box);
  }

  gamerScore = 0;
  score.innerHTML = gamerScore;

  snakePosition = [
    { x: 27, y: 7 },
    { x: 28, y: 7 },
    { x: 29, y: 7 },
    { x: 30, y: 7 },
  ];
  calc();
  random();
}

document.addEventListener("DOMContentLoaded", () => {
  initGame();
  direction = "left";
});

//On button cliked start the game
btn.addEventListener("click", () => {
  if (gameLoop) return; // prevent multiple starts

  startTimer();
  gameLoop = setInterval(() => {
    move();
    calc(foodPosition);
  }, 200);
});

//For finding rows and cols
async function calc(foodPosition) {
  board.innerHTML = "";
  for (let i = 0; i < rows * cols; i++) {
    const x = i % cols;
    const y = Math.floor(i / cols);
    const div = document.createElement("div");
    div.classList.add("blocks");

    //for snake position
    const isSnake =
      Array.isArray(snakePosition) &&
      snakePosition.some((e) => e && e.x === x && e.y === y);

    //for Snake food
    if (isSnake) {
      div.style.backgroundColor = "white";
    } else {
      if (foodPosition && foodPosition.x === x && foodPosition.y === y) {
        div.style.backgroundColor = "pink";
        // console.log("the color is:- ", div.style.backgroundColor);
      } else {
        div.style.backgroundColor = "black";
      }
    }
    board.appendChild(div);
  }
}
function startTimer() {
  if (gameTimer) return; // prevent multiple timers

  gameTimer = setInterval(() => {
    initialTime++;

    const minutes = Math.floor(initialTime / 60);
    const seconds = initialTime % 60;

    time.innerHTML =
      String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
    time.style.cssText = `
    color: #22c55e;
    font-size: 15spx;
  font-weight: bold;
  `;
  }, 1000);
}

//move the snake
async function move() {
  const head = snakePosition[0];
  // const tail = snakePosition[3];
  let newHead;

  if (direction === "left") {
    newHead = { x: head.x - 1, y: head.y };
    // console.log("New Head:- ", newHead);
  }
  if (direction === "down") {
    newHead = { x: head.x, y: head.y + 1 };
    // console.log("New Head:- ", newHead);
  }
  if (direction === "up") {
    newHead = { x: head.x, y: head.y - 1 };
    // console.log("New Head:- ", newHead);
  }
  if (direction === "right") {
    newHead = { x: head.x + 1, y: head.y };
    // console.log("New Head:- ", newHead);
  }
  // if (direction === "") {
  //   // alert("game stop");
  // }
  if (head.x === foodPosition.x && head.y === foodPosition.y) {
    gamerScore = gamerScore + 1;
    gamerHighScore = Math.max(gamerHighScore, gamerScore);
    snakePosition.unshift(newHead);
    random();
    // console.log("Score is:- ", gamerScore);
    // console.log("High Score is:- ", gamerHighScore);
    calScore(gamerScore, gamerHighScore);
  }
  if (head.x < 0 || head.y < 0 || head.x >= cols || head.y >= rows) {
    gameOver();
    return;
  }
  snakePosition.unshift(newHead);
  snakePosition.pop();
}

//detect key function
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    direction = "right";
  }
  if (e.key === "ArrowLeft") {
    direction = "left";
  }
  if (e.key === "ArrowUp") {
    direction = "up";
  }
  if (e.key === "ArrowDown") {
    direction = "down";
  }
  if (e.code === "Enter") {
    initGame();
    initGame();
    direction = "left";
    startTimer();
    gameLoop;
  }
});

function random() {
  const x = Math.floor(Math.random() * cols);
  const y = Math.floor(Math.random() * rows);

  foodPosition = { x, y };
}

//calculate scores
function calScore(gamerScore, gamerHighScore) {
  score.innerHTML = gamerScore;
  score.style.cssText = `
    color: #22c55e;
    font-size: 15spx;
  font-weight: bold;
  `;
  // highScore.innerHTML = gamerHighScore;
}

function gameOver() {
  //stop game loop
  clearInterval(gameLoop);
  gameLoop = null;

  //stop timer
  clearInterval(gameTimer);
  gameTimer = null;
  initialTime = 0;
  // ✅ RESET TIMER UI TO ZERO
  time.innerHTML = "00:00";

  //update high score
  const ans = Math.max(gamerHighScore, gamerScore);
  highScore.innerHTML = ans;
  highScore.style.cssText = `
    color: #22c55e;
    font-size: 15px;
    font-weight: bold;
  `;

  // stop movement
  direction = "";

  //reset game state
  initGame();
}
