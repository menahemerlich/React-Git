
export function creatBoard(rows, cols, randomIndex) {
    const board = []
    for (let i = 0; i < rows * cols; i++) {
        if (i === randomIndex) {
            board.push({ className: "selected" })
        } else {
            board.push({ className: "none" })
        }
    }
    return board
}