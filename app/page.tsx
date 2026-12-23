import ScanwordCanvas from "@/app/components/ScanwordCanvas";
import {Direction, Puzzle, Word} from "@/app/lib/types";
import {getDictionary} from "@/app/lib/dictionary";
import {generateCrossword} from "@/app/lib/crossword-generator";

export default function Home() {
    const crossword = generateCrossword(10, 10)
    if (!crossword) return

    const puzzle1: Puzzle = {
        id: 1,
        title: "Сканворд1",
        rows: 5,
        cols: 5,
        words: [{
            answer: "лето",
            clue: "теплое время года",
            row: 1,
            col: 5,
            direction: "across"
        }]
    }

    const puzzle0 = {crossword: crossword, rows: 10, cols: 10}


    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <main
                className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
                <ScanwordCanvas puzzle={puzzle0}/>
                {/*<ScanwordCanvas puzzle={puzzle1}/>*/}
            </main>
        </div>
    );
}
