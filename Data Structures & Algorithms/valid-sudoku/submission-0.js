class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        // check row
        for (let r = 0; r < 9; r++) {
            let temp = new Set()
            if (!this.checkRow(r, temp, board)) return false
        }

        // check col
        for (let c = 0; c < 9; c++) {
            let temp = new Set()
            if (!this.checkCol(c, temp, board)) return false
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

    checkRow(r, temp, board) {
        for (let i = 0; i < 9; i++) {
            let val = board[r][i]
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

    checkCol(c, temp, board) {
        for (let i = 0; i < 9; i++) {
            let val = board[i][c]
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
}
