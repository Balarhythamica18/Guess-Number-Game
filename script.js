let secretNumber;
let attemptCount;
let startTime;
let gameOver = false;

const guessInput = document.getElementById("guessInput");
const resultMsg = document.getElementById("resultMsg");
const logTable = document.getElementById("logTable");
const gameInfo = document.getElementById("gameInfo");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");

// Start a new game
function startGame() {
  secretNumber = Math.floor(Math.random() * 50) + 1;
  attemptCount = 0;
  startTime = new Date();
  gameOver = false;

  resultMsg.textContent = "";
  logTable.innerHTML = "";
  gameInfo.innerHTML = "";

  guessInput.value = "";
  guessInput.disabled = false;
  guessBtn.disabled = false;
  restartBtn.classList.add("hidden");
  guessInput.focus();
}

function makeGuess() {
  if (gameOver) return;

  const guessValue = parseInt(guessInput.value);

  // Validate input
  if (!guessValue || guessValue < 1 || guessValue > 50) {
    resultMsg.textContent = "⚠️ Please enter a valid number between 1 and 50.";
    return;
  }

  attemptCount++;
  let result = "";

  if (guessValue === secretNumber) {
    result = "Correct 🎉";
    resultMsg.textContent = `🎉 Correct! You guessed it in ${attemptCount} tries.`;

    let endTime = new Date();
    gameInfo.innerHTML = `
      <p>Game Started: ${startTime.toLocaleString()}</p>
      <p>Game Finished: ${endTime.toLocaleString()}</p>
      <p>Total Attempts: ${attemptCount}</p>
    `;

    gameOver = true;
    guessInput.disabled = true;
    guessBtn.disabled = true;
    restartBtn.classList.remove("hidden");
  } else if (guessValue < secretNumber) {
    result = "Too Low ❌";
    resultMsg.textContent = "📉 Too Low!";
  } else {
    result = "Too High ❌";
    resultMsg.textContent = "📈 Too High!";
  }

  // Log the attempt
  let logRow = document.createElement("tr");
  logRow.innerHTML = `
    <td>${attemptCount}</td>
    <td>${guessValue}</td>
    <td>${result}</td>
    <td>${new Date().toLocaleTimeString()}</td>
  `;
  logTable.appendChild(logRow);

  // Clear input for next guess
  guessInput.value = "";
  guessInput.focus();
}

// Event Listeners
guessBtn.addEventListener("click", makeGuess);
restartBtn.addEventListener("click", startGame);

// Start the game on page load
startGame();

