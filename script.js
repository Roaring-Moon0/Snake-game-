// all the constant elem 
// all the constan is your love for her

const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const menu = document.querySelector(".menu");
const startGame = document.querySelector(".start-game");
const gameOver = document.querySelector(".game-over");
const restartButton = document.querySelector(".btn-restart");
const blockH = 50;
const blockW = 50;
const cols = Math.floor(board.clientWidth / blockW);
const rows = Math.floor(board.clientHeight / blockH);
const blocks = {};
const scoreElem = document.getElementById("score");
const highScoreElem = document.getElementById("high-score");
const timeElem = document.getElementById("time");


// all the let elems
 // and all the let is her love

let snake = [{ x: 1, y: 3 }];
let direction = "bottom";
let intervalId = null;
let timerId = null;
let score = 0;
let highScore = parseInt(localStorage.getItem("highScore")) || 0;
let seconds = 0;

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};
   // for loop to print blcoks 
for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}
// function to render the snake well even humens can be snake
function render() {
  Object.values(blocks).forEach((b) => b.classList.remove("fill", "food"));
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
  blocks[`${food.x}-${food.y}`].classList.add("food");
  scoreElem.innerText = score;
  highScoreElem.innerText = highScore;
  timeElem.innerText = formatTime(seconds);
}
// to add the time that she dosent have for you
function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}
 // to start the same time
function startTimer() {
  clearInterval(timerId);
  timerId = setInterval(() => {
    seconds++;
    timeElem.innerText = formatTime(seconds);
  }, 1000);
}
 // to start the game even though you are  a gamer you can never understand the game she played with you
function startGameLoop() {
  clearInterval(intervalId);
  intervalId = setInterval(() => {
    let head = null;

    if (direction === "left") head = { x: snake[0].x, y: snake[0].y - 1 };
    else if (direction === "right") head = { x: snake[0].x, y: snake[0].y + 1 };
    else if (direction === "up") head = { x: snake[0].x - 1, y: snake[0].y };
    else if (direction === "bottom")
      head = { x: snake[0].x + 1, y: snake[0].y };
 // to run the game over function or to apper the game over screen just liek she said after playing with you GAME OVER
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
      clearInterval(intervalId);
      clearInterval(timerId);
      menu.style.display = "flex";
      startGame.style.display = "none";
      gameOver.style.display = "flex";
      if (score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", highScore.toString());
      }
      return;
    }

    snake.unshift(head);
        //shows the score and also sets the high score but no matter how hard you try and make highscores she will still ignore you and your efforts
    if (head.x === food.x && head.y === food.y) {
      food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols),
      };
      score += 10;
      if (score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", highScore.toString());
      }
    } else {
      snake.pop();
    }

    render();
  }, 400);
}
 // to start the game and to make start buton working
startButton.addEventListener("click", () => {
  menu.style.display = "none";
  seconds = 0;
  startTimer();
  startGameLoop();
});
//same as start one but to restart 
function restartGame() {
  clearInterval(intervalId);
  clearInterval(timerId);
  direction = "bottom";
  snake = [{ x: 1, y: 3 }];
  score = 0;
  seconds = 0;
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };
  menu.style.display = "none";
  startGame.style.display = "none";
  gameOver.style.display = "none";
  render();
  startTimer();
  startGameLoop();
}

restartButton.addEventListener("click", restartGame);
 // to  let user contol the snake and use the snake just like she did
document.addEventListener("keydown", (event) => {
  if (event.key == "ArrowUp" && direction !== "bottom") direction = "up";
  else if (event.key == "ArrowRight" && direction !== "left")
    direction = "right";
  else if (event.key == "ArrowLeft" && direction !== "right")
    direction = "left";
  else if (event.key == "ArrowDown" && direction !== "up") direction = "bottom";
});

render();
