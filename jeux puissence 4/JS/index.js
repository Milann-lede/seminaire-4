document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#player-form");
    const formSection = document.querySelector(".app__form");
    const gameArea = document.querySelector("#game-area");
    const boardEl = document.querySelector("#board");
    const statusMessage = document.querySelector("#status-message");
    const restartBtn = document.querySelector("#restart-btn");
    const resetBtn = document.querySelector("#reset-btn");
    const player1Label = document.querySelector("#player-1-label");
    const player2Label = document.querySelector("#player-2-label");
    const player1ScoreEl = document.querySelector("#player-1-score");
    const player2ScoreEl = document.querySelector("#player-2-score");

    const game = new ConnectFour();
    const rows = game.rows;
    const columns = game.columns;

    const tokens = [];

    let players = ["Joueur 1", "Joueur 2"];
    let scores = [0, 0];
    let roundOver = true;
    let currentPlayer = 0;
    let nextStartingPlayer = 0;

    buildBoard();

    form.addEventListener("submit", handleFormSubmit);
    boardEl.addEventListener("click", handleBoardClick);
    boardEl.addEventListener("keydown", handleBoardKeydown);
    restartBtn.addEventListener("click", () => startRound());
    resetBtn.addEventListener("click", handleResetScores);

    function buildBoard() {
        boardEl.innerHTML = "";
        tokens.length = 0;

        for (let row = 0; row < rows; row += 1) {
            const rowTokens = [];

            for (let column = 0; column < columns; column += 1) {
                const cell = document.createElement("div");
                cell.className = "cell";

                const token = document.createElement("div");
                token.className = "token";

                const button = document.createElement("button");
                button.type = "button";
                button.className = "cell-button";
                button.dataset.column = column;
                button.setAttribute("aria-label", `Colonne ${column + 1}`);

                cell.appendChild(token);
                cell.appendChild(button);
                boardEl.appendChild(cell);

                rowTokens.push(token);
            }

            tokens.push(rowTokens);
        }
    }

    function handleFormSubmit(event) {
        event.preventDefault();

        const player1Name = form.player1.value.trim() || "Joueur 1";
        const player2Name = form.player2.value.trim() || "Joueur 2";

        players = [player1Name, player2Name];
        scores = [0, 0];
        updateScoreboard();

        player1Label.textContent = players[0];
        player2Label.textContent = players[1];

        formSection.classList.add("is-hidden");
        gameArea.classList.remove("is-hidden");

        startRound({ resetStarter: true });
    }

    function handleBoardClick(event) {
        const button = event.target.closest(".cell-button");
        if (!button) {
            return;
        }

        dropInColumn(Number(button.dataset.column));
    }

    function handleBoardKeydown(event) {
        if (event.key !== "Enter" && event.key !== " ") {
            return;
        }

        const button = event.target.closest(".cell-button");
        if (!button) {
            return;
        }

        event.preventDefault();
        dropInColumn(Number(button.dataset.column));
    }

    function dropInColumn(column) {
        if (roundOver) {
            return;
        }

        const result = game.dropToken(column, currentPlayer);
        if (!result) {
            statusMessage.textContent = "Colonne pleine, choisis une autre colonne.";
            return;
        }

        applyMoveToBoard(result.row, result.column, currentPlayer);

        if (result.winner !== null) {
            highlightWinningTokens(result.winCells);
            scores[currentPlayer] += 1;
            updateScoreboard();
            statusMessage.textContent = `Victoire de ${players[currentPlayer]} !`;
            roundOver = true;
            return;
        }

        if (result.isDraw) {
            statusMessage.textContent = "Match nul !";
            roundOver = true;
            return;
        }

        currentPlayer = (currentPlayer + 1) % players.length;
        statusMessage.textContent = `Au tour de ${players[currentPlayer]}.`;
    }

    function applyMoveToBoard(row, column, playerId) {
        const token = tokens[row][column];
        token.classList.remove("token--player1", "token--player2", "token--win");
        token.classList.add(playerId === 0 ? "token--player1" : "token--player2");
    }

    function highlightWinningTokens(cells) {
        cells.forEach(([row, column]) => {
            tokens[row][column].classList.add("token--win");
        });
    }

    function handleResetScores() {
        scores = [0, 0];
        updateScoreboard();
        startRound({ resetStarter: true });
    }

    function startRound({ resetStarter = false } = {}) {
        if (resetStarter) {
            nextStartingPlayer = 0;
        }

        currentPlayer = nextStartingPlayer;
        nextStartingPlayer = (nextStartingPlayer + 1) % players.length;

        game.resetBoard();
        clearBoardTokens();
        roundOver = false;
        statusMessage.textContent = `Au tour de ${players[currentPlayer]}.`;
    }

    function clearBoardTokens() {
        tokens.forEach((row) => {
            row.forEach((token) => {
                token.classList.remove("token--player1", "token--player2", "token--win");
            });
        });
    }

    function updateScoreboard() {
        player1ScoreEl.textContent = String(scores[0]);
        player2ScoreEl.textContent = String(scores[1]);
    }
});
