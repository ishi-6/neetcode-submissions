class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */

    isValidSudoku(board) {
        const rows = Array.from({ length: 9 }, () => new Set())
        const cols = Array.from({ length: 9 }, () => new Set())
        const squares = Array.from({ length: 9 }, () => new Set())

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                let val = board[r][c];

                if (val == `.`) {
                    continue
                }

                let box = Math.floor(r / 3) * 3 + Math.floor(c / 3)

                if (rows[r].has(val)
                    || cols[c].has(val)
                    || squares[box].has(val)
                ) {
                    return false
                }

                rows[r].add(val)
                cols[c].add(val)
                squares[box].add(val)
            }
        }

        return true
    }

    /*
    isValidSudoku(board) {
        // check row
        for (let r = 0; r < 9; r++) {
            let temp = new Set()
            if (!this.checkLine(r, temp, board, "row")) return false
        }

        // check col
        for (let c = 0; c < 9; c++) {
            let temp = new Set()
            if (!this.checkLine(c, temp, board, "col")) return false
        }

        // check square
        for (let sR = 0; sR < 9; sR += 3) {
            for (let sC = 0; sC < 9; sC += 3) {
                let temp = new Set()
                if (!this.checkSq(sR, sC, temp, board)) return false
            }
        }

        return true
    }

    checkSq(sR, sC, temp, board) {
        for (let r = sR; r < sR + 3; r++) {
            for (let c = sC; c < sC + 3; c++) {
                const val = board[r][c];

                if (val === ".") {
                    continue;
                } else if (temp.has(val)) {
                    return false
                } else {
                    temp.add(val)
                }

            }
        }
        return true
    }

    checkLine(r, temp, board, type) {
        for (let i = 0; i < 9; i++) {

            let val = (type == "row") ? board[r][i] : board[i][r]

            if (val === ".") {
                continue;
            } else if (temp.has(val)) {
                return false
            } else {
                temp.add(val)
            }
        }
        return true
    }
    */
}
