import {Direction, Word} from "@/app/lib/types";


export function createGrid(rows: number, cols: number) {
    return Array.from({length: rows}, () => Array(cols).fill(null))
}

//функция для генерации рандомной строки => getFreeRandomPoint
// export function generateRandomPoint(rows: number, cols: number, count: number) {
//     //todo: if res <rows || res < cols
//
//     const cells = []
//     const used = new Set<string>()
//
//     while (cells.length < count) {
//         const r = Math.floor(Math.random() * rows)
//         const c = Math.floor(Math.random() * cols)
//         const key = `${r}_${c}`
//
//         if (used.has(key)) continue
//         used.add(key)
//
//         //todo:
//         // const texts = []
//         //api
//         cells.push({r: r, c: c}) //todo: change
//         //
//     }
//     return cells //adds useState?
// }

export function generateRandomPoint(rows: number, cols: number, count: number) {
    //todo: if res <rows || res < cols

    const cells = []
    const used = new Set<string>()

    while (cells.length < count) {
        const r = Math.floor(Math.random() * rows)
        const c = Math.floor(Math.random() * cols)
        const key = `${r}_${c}`

        if (used.has(key)) continue
        used.add(key)

        //todo:
        // const texts = []
        //api
        cells.push({r: r, c: c}) //todo: change
        //
    }
    return cells //adds useState?
}

export function canPlace(grid: string[][] | null[][], word: Word, crossRow: number, crossCol: number): boolean {
    const rows = grid.length
    const cols = grid[0].length
    const dirRow = word.direction === "down" ? 1 : 0
    const dirCol = word.direction === "across" ? 1 : 0

    //помещается ли слово в сетку
    const endRow = word.row + dirRow * (word.answer.length - 1)
    const endCol = word.col + dirCol * (word.answer.length - 1)
    if (endRow > rows || endCol > cols) return false

    //пустая клетка до и после слова
    const beforeRow = word.row - dirRow
    const beforeCol = word.col - dirCol
    if (beforeRow >= 0 && beforeCol >= 0 && grid[beforeRow]?.[beforeCol]) return false
    const afterRow = endRow + dirRow
    const afterCol = endCol + dirCol
    if (afterRow < rows && afterCol < cols && grid[afterRow]?.[afterCol]) return false

    //проверка еще раз
    for (let i = 0; i < word.answer.length; i++) {
        const r = word.row + dirRow * i
        const c = word.col + dirCol * i
        const cell = grid[r][c]

        const isCrossCell = r === crossRow && c === crossCol

        //если слово не пересекается
        if ((cell !== null && !isCrossCell && cell !== word.answer[i])
            || (isCrossCell && cell !== word.answer[i])) return false
    }
    return true
}

export function placeLetters(grid: string[][] | null[][], word: Word) {
    const dirRow = word.direction === "down" ? 1 : 0
    const dirCol = word.direction === "across" ? 1 : 0

    for (let i = 0; i < word.answer.length; i++) {
        grid[word.row + dirRow * i][word.col + dirCol * i] = word.answer[i]
    }

    return grid //сразу менять на поле?
}

