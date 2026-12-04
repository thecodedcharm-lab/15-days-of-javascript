const cells = document.querySelectorAll(".cell");

const turnText = document.getElementById("turnText");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");

const playerX = document.getElementById("playerX");
const playerO = document.getElementById("playerO");

const modal = document.getElementById("resultModal");
const winnerText = document.getElementById("winnerText");
const winnerIcon = document.getElementById("winnerIcon");

let board = Array(9).fill("");

let currentPlayer = "X";

let moves = {
    X: [],
    O: []
};

let scores = {
    X: 0,
    O: 0
};

let gameOver = false;

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Play Game

cells.forEach(cell => {

    cell.addEventListener("click", () => {

        let index = cell.dataset.index;

        if (board[index] !== "" || gameOver) {
            return;
        }

        // Remove oldest move

        if (moves[currentPlayer].length === 3) {

            let oldest = moves[currentPlayer].shift();

            board[oldest] = "";

            cells[oldest].textContent = "";
            cells[oldest].classList.remove("x", "o");

        }

        // Place new move

        board[index] = currentPlayer;

        moves[currentPlayer].push(Number(index));

        cell.textContent = currentPlayer;

        cell.classList.add(currentPlayer.toLowerCase());

        // Check winner

        if (checkWinner()) {
            endGame();
            return;
        }

        // Change turn

        currentPlayer = currentPlayer === "X" ? "O" : "X";

        updateUI();

    });

});


// Check Winner

function checkWinner() {

    return winningPatterns.some(pattern => {

        return pattern.every(index => {

            return board[index] === currentPlayer;

        });

    });

}


// End Game

function endGame() {

    gameOver = true;

    scores[currentPlayer]++;

    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;

    winnerText.textContent = currentPlayer + " WINS!";

    winnerIcon.textContent = currentPlayer;

    winnerIcon.style.color =
        currentPlayer === "X" ? "#9161e8" : "#4bbeb8";

    modal.classList.add("show");

}


// Update UI

function updateUI() {

    turnText.textContent = "PLAYER " + currentPlayer + "'S TURN";

    playerX.classList.toggle("active", currentPlayer === "X");

    playerO.classList.toggle("active", currentPlayer === "O");

    document.querySelector(".turn-dot").style.background =
        currentPlayer === "X" ? "#9161e8" : "#4bbeb8";

}


// Reset Game

function resetGame() {

    board = Array(9).fill("");

    moves = {
        X: [],
        O: []
    };

    currentPlayer = "X";

    gameOver = false;

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove("x", "o");

        cell.disabled = false;

    });

    modal.classList.remove("show");

    updateUI();

}


// Buttons

document.getElementById("restart").addEventListener("click", resetGame);

document.getElementById("playAgain").addEventListener("click", resetGame);

updateUI();
