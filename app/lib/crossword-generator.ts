import {Word} from "@/app/lib/types";
import {createWord, findWordIntersecting, getDictionary, getWord, getWordsFileName} from "@/app/lib/dictionary";
import {createGrid, placeLetters} from "@/app/lib/placement";

const emptyWord: Word = {
    answer: "", //правильное слово
    clue: "", //подсказка
    row: 0,  // number =>
    col: 0, //number =>
    direction: "across"
}

export function generateCrossword(rows: number, cols: number) {
    let grid: string[][] | null[][] = createGrid(rows, cols)
    const placedWords: Word[] = []
    const usedWords = new Set<string>()

    const fileName = getWordsFileName(2, rows) //rename fileWordsName
    // const fileName = getWordsFileName(2, 24) //rename fileWordsName
    const dictionary =  getDictionary(fileName) //rename wordsDictionary
    // const dictionary = await getDictionary(fileName) //rename wordsDictionary
    const wordFromDictionary = getWord(dictionary)
    // if (!wordFromDictionary) return {grid, words: []}

    const centerRow = Math.floor(rows / 2)
    const centerCol = Math.floor((cols - wordFromDictionary.length) / 2)
    const centerWord = createWord(wordFromDictionary, centerRow, centerCol, "across") //row, col??
    console.log(centerWord, "newWord")
    if (!centerWord) return

    // const place = canPlace(grid, centerWord, centerRow, centerCol)
    usedWords.add(centerWord.answer)
    // if (!place) return //todo: eslint !
    grid = placeLetters(grid, centerWord)
    placedWords.push(centerWord)

    console.log(grid)

    let newWord: Word = emptyWord

    for (let i = 0; i < centerWord.answer.length; i++) {
        const currentLetter = centerWord.answer[i]
        let attempts = 0
        const maxAttempts = 50
        let dictionaryWithIntersection: string[] = []
        let curCol = centerWord.col + i

        while (attempts < maxAttempts) { // || curCol < centerWord.answer.length
            attempts++
            // const fileName = getWordsFileName(2, 5) //rename fileWordsName
            const fileName = getWordsFileName(2, rows) //rename fileWordsName
            const dictionary = getDictionary(fileName) //rename wordsDictionary

            dictionaryWithIntersection = findWordIntersecting(dictionary, currentLetter, i, usedWords, 2, 5)
            // console.log(dictionaryWithIntersection, "dictionaryWithIntersection")
            const wordFromIntersectionDictionary = getWord(dictionaryWithIntersection)
            console.log(wordFromIntersectionDictionary)
            if (!wordFromIntersectionDictionary) continue

            newWord = createWord(wordFromIntersectionDictionary, centerWord.row - i, curCol, "down")
            // newWord = createWord(wordFromIntersectionDictionary, centerWord.row - i, centerWord.col, "down")
            console.log(newWord, " newWord")

            usedWords.add(newWord.answer)
            grid = placeLetters(grid, newWord)
            placedWords.push(newWord)
            console.table(grid)
            break
        }
    }

    return grid

    //     //понять сколько свободного места слева и справа для слова - то есть какой длины файл взять
    //     //проверить учет клетки для подсказки
    //     //добавить ограничения для intersectionFileName = длину массива и ширину массива учитывая
}