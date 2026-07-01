const board = document.querySelector('.board');
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('reset-btn');

let currentPlayer = "X";
let gameState = ["", "", "", "", "", "", "", "", ""];
let isGameActive = true;

// Winning combinations (rows, columns, diagonals)
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

// Handle cell clicks
cells.forEach(cell => {
    cell.addEventListener('click', () => {
        const index = cell.getAttribute('data-index');

        // Agar cell pehle se bhari hai ya game khatam ho chuka hai, toh kuch mat karo
        if (gameState[index] !== "" || !isGameActive) {
            return;
        }

        // Cell update karo
        gameState[index] = currentPlayer;
        cell.innerText = currentPlayer;

        // Result check karo
        checkResult();
    });
});

function checkResult() {
    let roundWon = false;

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusText.innerText = `Player ${currentPlayer} Wins! 🎉`;
        isGameActive = false;
        return;
    }

    // Tie check karo
    if (!gameState.includes("")) {
        statusText.innerText = "It's a Tie! 🤝";
        isGameActive = false;
        return;
    }

    // Player switch karo
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.innerText = `${currentPlayer}'s Turn`;
}

// Restart game logic
resetBtn.addEventListener('click', () => {
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    isGameActive = true;
    statusText.innerText = "X's Turn";
    cells.forEach(cell => cell.innerText = "");
});