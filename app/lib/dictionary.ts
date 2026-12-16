// import {join} from "path";
import * as fs from "node:fs";
import path from "node:path";
import {Word} from "@/app/lib/types";


export function parseDictionary(text: string) {
    return text.split('\n').map((line) => line.trim()).filter(line => line.length > 0)
    //todo: тест что возвращает
}


// export function getDictionary(fileName = "2+letters.txt") { //для значения по умолчанию
export function getDictionary(fileName: string) {
    const filePath = path.join(process.cwd(), "public/words", fileName) //проверить папку
    const text = fs.readFileSync(filePath, "utf8")
    return parseDictionary(text)
}

//поиск слова с нужным пересечением
// export function findWordIntersecting(dictionary: Word[], letter: string, ) {
//
// }

export function getWordsFileName(minLength: number, maxLength: number): string {
    return `${Math.floor(Math.random() * maxLength + minLength)}_letters.txt`
}

export function getWord(dictionary: Word[], minLength: number, maxLength: number): Word | null {
    const filteredDictionary = dictionary.filter(word =>
        word.answer.length >= minLength && word.answer.length <= maxLength)

    if (filteredDictionary.length === 0) return null
    return filteredDictionary[Math.floor(Math.random() * filteredDictionary.length)] //это если общий файл
}

