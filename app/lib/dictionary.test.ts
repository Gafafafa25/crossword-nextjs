import {describe, expect, it} from "vitest";
import {getDictionary, getWord, getWordsFileName} from "@/app/lib/dictionary";


describe("dictionary", () => {
    let filename: string;
    let dictionary: string[]

    it("returns the correct words file name", () => {
        filename = getWordsFileName(2, 24)
        expect(filename)
        // expect(getWordsFileName(2, 24))
        console.log(filename)
    })

    it("returns the correct dictionary", () => {
        dictionary = getDictionary(filename)
        // expect(getDictionary(filename))
        // console.log(dictionary.length)
        // console.log(typeof dictionary)
        expect(dictionary)
    })

    it("returns the random word", () => {
        const word = getWord(dictionary)
        // console.log(word)
        expect(word)
    })
})