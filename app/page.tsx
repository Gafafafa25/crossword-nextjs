import Image from "next/image";
import ScanwordCanvas from "@/app/components/ScanwordCanvas";
import {Direction, Puzzle, Word} from "@/app/lib/types";

export default function Home() {


    const puzzle1: Puzzle = {
        id: 1,
        title: "Сканворд1",
        rows: 5,
        cols: 5,
        words: [{
            answer: "лето",
            clue: "теплое время года",
            row: "1",
            col: "5",
            direction: "across"
        }]
    }


    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <main
                className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
                <ScanwordCanvas puzzle={puzzle1}/>
            </main>
        </div>
    );
}
