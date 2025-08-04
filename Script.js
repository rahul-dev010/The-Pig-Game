"use Strict";
// the active player -----------
let activePlayer = 1;

// adding and removing the classes
document.querySelector(".game-container").classList.toggle("hidden");

// element selecter to manipulate in dom-------------

const currentScore1El = document.querySelector(".current-score1");
const currentScore2El = document.querySelector(".current-score2");

const diceRollBtnEl = document.querySelector(".roll-dice");
const diceNumberEl = document.querySelector(".dice-Number");

const holdBtnEl = document.querySelector(".hold");
const newBtnEl = document.querySelector(".new-game");

// varible to hold main Score------------
const mainScore = [0, 0];
// Assigning the value to points or score--------------------
let currentScore = 0;

// Colour class - removing initially from p2
document.querySelector(".player-2").classList.remove("colour");

// for Dice roll Btn-------------------------------
diceRollBtnEl.addEventListener("click", function () {
  //1. generate a number
  const dice = Math.floor(Math.random() * 6) + 1;
  //2. display it
  diceNumberEl.textContent = dice;
  // 3. check for 1 if yes switch player
  if (dice !== 1) {
    //if not 1 adding to current score
    currentScore += dice;
    document.querySelector(`.current-score${activePlayer}`).textContent =
      currentScore;
  } else {
    // if dice is 1
    currentScore = 0;
    document.querySelector(`.current-score${activePlayer}`).textContent =
      currentScore;
    activePlayer = activePlayer == 1 ? 2 : 1;
    document.querySelector(".player-2").classList.toggle("colour");
    document.querySelector(".player-1").classList.toggle("colour");
  }
});

// for hold Btn----------------
holdBtnEl.addEventListener("click", function () {
  // 1. adding current score to main Score
  mainScore[activePlayer - 1] += currentScore;
  // 2. displaying main score of active player
  document.querySelector(`.score${activePlayer}`).textContent =
    mainScore[activePlayer - 1];
  //3. cs = 0 and check for winner
  currentScore = 0;
  diceNumberEl.textContent = 0;
  document.querySelector(`.current-score${activePlayer}`).textContent = 0;

  // for winnerrrrrrrrrrr-----------
  const winner = mainScore[activePlayer - 1];
  if (winner >= 100) {
    document.querySelector(".game-container").classList.toggle("hidden");

    document.querySelector(
      ".winner"
    ).innerHTML = `🥳🥳..CONGRATULATION..🥳🥳<br>PLAYER..${activePlayer} WON`;
    document.querySelector(".winner").classList.toggle("hidden");

    // restarting game
    document.querySelector(".restart").classList.toggle("hidden");
  }

  // 4. player swiching
  activePlayer = activePlayer == 1 ? 2 : 1;
  document.querySelector(".player-2").classList.toggle("colour");
  document.querySelector(".player-1").classList.toggle("colour");
});

//for btn new game------------
newBtnEl.addEventListener("click", function () {
  resetGame();
});

// for restart btn-------------

document.querySelector(".restart").addEventListener("click", function () {
  document.querySelector(".game-container").classList.toggle("hidden");
  document.querySelector(".restart").classList.toggle("hidden");
  document.querySelector(".winner").classList.toggle("hidden");

  resetGame();
});

function resetGame() {
  // putting 0 in varibles..
  mainScore[0] = 0;
  mainScore[1] = 0;
  activePlayer = 1;
  currentScore = 0;

  // putting 0  in game
  currentScore1El.textContent = 0;
  currentScore2El.textContent = 0;
  diceNumberEl.textContent = 0;
  document.querySelector(".score1").textContent = 0;
  document.querySelector(".score2").textContent = 0;

  // colour switching
  document.querySelector(".player-2").classList.remove("colour");
  document.querySelector(".player-1").classList.add("colour");
}
