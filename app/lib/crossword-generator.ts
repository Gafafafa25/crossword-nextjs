import {Word} from "@/app/lib/types";
import {getDictionary, getWord, getWordsFileName} from "@/app/lib/dictionary";

export function generateCrossword(grid: string[][] | null[][], rows: number, cols: number, limit: number) {
    //const placed ?
    const usedWords = new Set<string>()

    const fileName = getWordsFileName(2, 24)
    const dictionary = getDictionary(fileName)
    const word = getWord(dictionary)
    if (word) usedWords.add(word)



    //todo: add function
    // const word = getWord(dictionary, 2, 24)




}