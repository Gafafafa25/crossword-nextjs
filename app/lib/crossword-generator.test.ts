import {describe, it} from "vitest";
import {canPlace, createGrid, placeLetters} from "@/app/lib/placement";
import {Word} from "@/app/lib/types";
import {createWord, findWordIntersecting, getDictionary, getWord, getWordsFileName} from "@/app/lib/dictionary";

describe("Crossword Generator", () => {
    const rows = 10
    const cols = 10
    let grid: string[][] | null[][] = createGrid(rows, cols)
    const placedWords: Word[] = []
    const usedWords = new Set<string>()
    const emptyWord: Word = {
        answer: "", //правильное слово
        clue: "", //подсказка
        row: 0,  // number =>
        col: 0, //number =>
        direction: "across"
    }
    let centerWord: Word = emptyWord
    let newWord: Word = emptyWord
    let centerRow: number = 0
    let centerCol: number = 0
    //отдельные переменные minLength, maxLength

    it('returns grid ', () => {
        grid = createGrid(rows, cols)
        console.table(grid)
    })

    it('returns center Word ', () => {
        const fileName = getWordsFileName(2, 5) //rename fileWordsName
        // const fileName = getWordsFileName(2, rows) //rename fileWordsName
        const dictionary = getDictionary(fileName) //rename wordsDictionary
        const wordFromDictionary = getWord(dictionary)
        // if (!wordFromDictionary) return {grid, words: []}

        centerRow = Math.floor(rows / 2)
        // const centerCol = Math.floor(6 / centerWord.length)
        // centerCol = Math.floor(cols - (wordFromDictionary.length / 2))
        centerCol = Math.floor((cols - wordFromDictionary.length) / 2)
        // centerCol = Math.floor(cols  / 2)
        centerWord = createWord(wordFromDictionary, centerRow, centerCol, "across") //row, col??
        console.log(centerWord, "centerWord")
        if (!centerWord) return
        console.log("+")
    })

    it('returns placed center word', () => {
        // const place = canPlace(grid, newWord, centerRow, centerCol)
        // console.log(place, "can place")
        usedWords.add(centerWord.answer)
        // if (!place) return //todo: eslint !
        // grid = placeLetters(grid, newWord) //test по правилу сетка должна поменяться по ссылке
        grid = placeLetters(grid, centerWord) //test по правилу сетка должна поменяться по ссылке
        placedWords.push(centerWord)

        console.table(grid)
    })

    it('returns new words', () => {
        for (let i = 0; i < centerWord.answer.length; i++) {
            let currentLetter = centerWord.answer[i]
            let attempts = 0
            const maxAttempts = 50
            let dictionaryWithIntersection: string[] = []
            let curCol = centerWord.col + i

            while (attempts < maxAttempts || curCol < centerWord.answer.length) {

                // if (smth.length > 0) break
                attempts++
                const fileName = getWordsFileName(2, 5) //rename fileWordsName
                // const fileName = getWordsFileName(2, rows) //rename fileWordsName
                const dictionary = getDictionary(fileName) //rename wordsDictionary
                // const wordFromDictionary = getWord(dictionary)

                dictionaryWithIntersection = findWordIntersecting(dictionary, currentLetter, i, usedWords, 2, 5)
                // console.log(dictionaryWithIntersection, "dictionaryWithIntersection")
                const wordFromIntersectionDictionary = getWord(dictionaryWithIntersection)
                console.log(wordFromIntersectionDictionary)
                if(!wordFromIntersectionDictionary) continue

                newWord = createWord(wordFromIntersectionDictionary, centerWord.row - i, curCol, "down")
                // newWord = createWord(wordFromIntersectionDictionary, centerWord.row - i, centerWord.col, "down")
                console.log(newWord, " newWord")

                usedWords.add(newWord.answer)
                grid = placeLetters(grid, newWord)
                placedWords.push(newWord)
                // dictionaryWithIntersection = []
                console.table(grid)
                break
                // return
                // i++
            }
        }
    }
    )

})