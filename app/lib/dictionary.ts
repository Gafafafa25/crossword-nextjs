import * as fs from "node:fs";
import path from "node:path";
import {Direction, Word} from "@/app/lib/types";

export function parseDictionary(text: string): string[] {
    return text.split('\n').map((line) => line.trim()).filter(line => line.length > 0)
}


// export function getDictionary(fileName = "2+letters.txt") { //для значения по умолчанию
export  function getDictionary(fileName: string) {
// export async function getDictionary(fileName: string) {
    const filePath = path.join(process.cwd(), "public/words", fileName) //проверить папку
    const text = fs.readFileSync(filePath, "utf8")
    return parseDictionary(text)
}

export function findWordIntersecting(dictionary: string[], letter: string, letterPosition: number,
                                     exclude: Set<string>, minLength: number, maxLength: number) {
    return dictionary.filter((text: string) => {
        if (exclude.has(text) || text.length < minLength || text.length > maxLength) return false
        return text[letterPosition] === letter
    })
}

export function getWordsFileName(minLength: number, maxLength: number): string {
    return `${Math.floor(Math.random() * (maxLength) + (minLength))}_letters.txt`
    // return `${Math.floor(Math.random() * (maxLength - 1) + (minLength + 2))}_letters.txt`
}

export function getWord(dictionary: string[]): string | null {
    // const filteredDictionary = dictionary.filter(word =>
    //     word.answer.length >= minLength && word.answer.length <= maxLength) //если общий файл

    // if (dictionary.length === 0) return null
    return dictionary[Math.floor(Math.random() * dictionary.length)]
}
//
export function createWord(text: string, row: number, col: number, dir: Direction ): Word | null {
    const newWord = {
        answer: text, //правильное слово
        clue: "string", //подсказка
        row:  row || 0,  // number =>
        col: col || 0, //number =>
        // col: string; //number =>
        direction: dir
    }
    return newWord
}