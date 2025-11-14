const cells = document.querySelectorAll(".cell");
const message = document.getElementById("message");
const scoreBoard = document.getElementById("score");
const resetBtn = document.getElementById("reset");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

let scoreX = 0;
let scoreO = 0;

const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

function updateScore() {
    scoreBoard.textContent = `Player X: ${scoreX} | Player O: ${scoreO}`;
}

cells.forEach(cell => {
    cell.addEventListener("click", () => {
        const index = cell.getAttribute("data-index");

        if (board[index] !== "" || !gameActive) return;

        board[index] = currentPlayer;
        cell.textContent = currentPlayer;

        checkWinner();
        switchPlayer();
    });
});

function switchPlayer() {
    if (!gameActive) return;
    currentPlayer = (currentPlayer === "X") ? "O" : "X";
    message.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWinner() {
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;

        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            message.textContent = `Player ${board[a]} Wins! 🎉`;
            gameActive = false;

            if (board[a] === "X") scoreX++;
            else scoreO++;

            updateScore();
            return;
        }
    }

    if (!board.includes("")) {
        message.textContent = "It's a Draw!";
        gameActive = false;
    }
}

resetBtn.addEventListener("click", () => {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    message.textContent = "Player X's turn";

    cells.forEach(cell => cell.textContent = "");
});
