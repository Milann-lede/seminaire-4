(function () {
    class ConnectFour {
        constructor(rows = 6, columns = 7) {
            this.rows = rows;
            this.columns = columns;
            this.resetBoard();
        }

        resetBoard() {
            this.grid = Array.from({ length: this.rows }, () =>
                Array.from({ length: this.columns }, () => null)
            );
        }

        dropToken(column, playerId) {
            if (!this.#isValidColumn(column)) {
                return null;
            }

            const row = this.#getAvailableRow(column);
            if (row === null) {
                return null;
            }

            this.grid[row][column] = playerId;
            const winCells = this.#detectWin(row, column, playerId);
            const winner = winCells ? playerId : null;
            const isDraw = !winner && this.#isBoardFull();

            return {
                row,
                column,
                winner,
                winCells,
                isDraw,
            };
        }

        #isValidColumn(column) {
            return Number.isInteger(column) && column >= 0 && column < this.columns;
        }

        #getAvailableRow(column) {
            for (let row = this.rows - 1; row >= 0; row -= 1) {
                if (this.grid[row][column] === null) {
                    return row;
                }
            }
            return null;
        }

        #detectWin(row, column, playerId) {
            const directions = [
                { dr: 0, dc: 1 }, // Horizontal
                { dr: 1, dc: 0 }, // Vertical
                { dr: 1, dc: 1 }, // Diagonal /
                { dr: 1, dc: -1 }, // Diagonal \
            ];

            for (const { dr, dc } of directions) {
                const sequence = [
                    ...this.#collectCells(row - dr, column - dc, -dr, -dc, playerId).reverse(),
                    [row, column],
                    ...this.#collectCells(row + dr, column + dc, dr, dc, playerId),
                ];

                if (sequence.length >= 4) {
                    return sequence;
                }
            }

            return null;
        }

        #collectCells(row, column, dr, dc, playerId) {
            const cells = [];

            while (this.#isInside(row, column) && this.grid[row][column] === playerId) {
                cells.push([row, column]);
                row += dr;
                column += dc;
            }

            return cells;
        }

        #isInside(row, column) {
            return row >= 0 && row < this.rows && column >= 0 && column < this.columns;
        }

        #isBoardFull() {
            return this.grid.every((row) => row.every((cell) => cell !== null));
        }
    }

    window.ConnectFour = ConnectFour;
})();
