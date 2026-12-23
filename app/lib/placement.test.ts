import {describe, expect, it} from "vitest";
import {canPlace, createGrid} from "@/app/lib/placement";
import {Word} from "@/app/lib/types";

describe("placement", () => {
    let grid: string[][] | null[][];


    it('returns created grid', () => {
        grid = createGrid(5, 5)
        console.log(grid)
        expect(grid)
    })

    // it('should generate random point', () => {
    //
    // })

    // it('returns boolean could we place the word here', () => {
    //     const word: Word = {
    //         answer: "зал",
    //         clue: "актовый ...",
    //         row: 2,
    //         col: 1,
    //         direction: "across"
    //     }
    //     const canPlaceLetter = canPlace(grid, word, 2, 2)
    //     console.log(canPlaceLetter, "canPlaceLetter")
    //     expect(canPlaceLetter)
    // })

})