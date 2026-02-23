
export function creatBoard(rows, cols) {
    const board = []
    const randomIndex = Math.floor(Math.random() * (rows * cols));
    for (let i = 0; i < rows * cols; i++) {
        if (i === randomIndex) {
            board.push({ className: "selected" })
        } else {
            board.push({ className: "none" })
        }
    }
}