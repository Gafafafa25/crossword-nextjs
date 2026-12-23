"use client"

import {useEffect, useRef, useState} from "react";
import {Puzzle, Word} from "@/app/lib/types";
import {createGrid} from "@/app/lib/placement";
import {generateCrossword} from "@/app/lib/crossword-generator";

const CELL = 44


// export default function ScanwordCanvas({puzzle}: { puzzle: Puzzle }) {
export default function ScanwordCanvas({puzzle}: { puzzle: {crossword: (string | null)[][], rows: number, cols: number } }) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [grid, setGrid] = useState<(string | null)[][]>(
        // () => Array.from({length: 5}, () => Array(5).fill(null))
        // () => Array.from({length: puzzle.rows}, () => Array(puzzle.cols).fill(null))
        // createGrid(puzzle.length, puzzle[0].length)
        createGrid(puzzle.rows, puzzle.cols)
    )
    const [cursor, setCursor] = useState({r: 0, c: 0})

    // const [wordsGrid, setWordsGrid] = useState<(string | null )[][] >(
    //     // () => Array.from({length: 5}, () => Array(5).fill(null))
    //     // () => Array.from({length: puzzle.rows}, () => Array(puzzle.cols).fill(null))
    //     // createGrid(puzzle.rows, puzzle.cols)
    //     // () => generateCrossword(puzzle.rows, puzzle.cols)
    //   generateCrossword(puzzle.rows, puzzle.cols)
    //   // generateCrossword(puzzle.rows, puzzle.cols)
    //     // () => generateCrossword(puzzle.rows, puzzle.cols)!
    // )


    //размер и масштаб canvas todo: переписать ком
    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')! //точно не null
        const dpr = window.devicePixelRatio || 1
        canvas.width = puzzle.cols * CELL * dpr
        canvas.height = puzzle.rows * CELL * dpr
        ctx.scale(dpr, dpr)
    }, [puzzle])

    //перерисовка todo: дописать ком

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')!

        ctx.clearRect(0, 0, canvas.width, canvas.height)

        for (let r = 0; r < puzzle.rows; r++) {
            for (let c = 0; c < puzzle.cols; c++) {
                const x = c * CELL
                const y = r * CELL

                ctx.strokeStyle = "#2b2b2b"
                ctx.strokeRect(x, y, CELL, CELL)

                if (r === cursor.r && c === cursor.c) {
                    ctx.fillStyle = "rgba(255, 210, 0, 0.35)"
                    ctx.fillRect(x, y, CELL, CELL)
                }

                const letter = grid[r]?.[c]
                if (letter) {
                    ctx.fillStyle = "#111"
                    ctx.font = "600 24px sans-serif"
                    ctx.textAlign = "center"
                    ctx.textBaseline = "middle"
                    ctx.fillText(letter.toUpperCase(), x + CELL / 2, y + CELL / 2 + 2)
                }
            }
        }
    }, [grid, cursor, puzzle])

    const cellFromEvent = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const rect = e.currentTarget.getBoundingClientRect()
        return {
            c: Math.floor(e.clientX / rect.left * CELL),
            r: Math.floor(e.clientY / rect.top * CELL)
        }
    }

    const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const {r, c} = cellFromEvent(e)

        if (r < puzzle.rows && c < puzzle.cols) setCursor({r, c})
    }

    const handleKey = (e: React.KeyboardEvent) => {
        // console.log("key ", e.key)

        if (e.key.length === 1 && /[а-яё]/i.test(e.key)) { //todo: test UpperCase letters
            const letter = e.key.toUpperCase()
            // console.log(letter, " letter")

            setGrid(prev =>
                prev.map((row, ri) =>
                    row.map((cell, ci) => ri === cursor.r && ci === cursor.c ? letter : cell
                    )
                )
            )
            //курсор двигаем от текущего значения
            setCursor(prev => ({
                    ...prev, c: prev.c + 1 < puzzle.cols ? prev.c + 1 : prev.c
                })
            )
        } else if (e.key === "Backspace") {
            setGrid(prev => prev.map((row, ri) =>
                    row.map((cell, ci) =>
                        ri === cursor.r && ci === cursor.c ? null : cell
                    )
                )
            )
        } else if (e.key === "ArrowRight") {

            //ограничение курсора границами сетки

            setCursor(prev => ({...prev, c: Math.min(prev.c + 1, puzzle.cols - 1)}))
        } else if (e.key === "ArrowLeft") {
            setCursor(prev => ({...prev, c: Math.min(prev.c - 1, 0)}))
        } else if (e.key === "ArrowDown") {
            setCursor(prev => ({...prev, r: Math.min(prev.r + 1, puzzle.rows - 1)}))
        } else if (e.key === "ArrowUp") {
            setCursor(prev => ({...prev, r: Math.min(prev.r - 1, 0)}))
        }

        //todo: test обработчики + понять как созранять и куда + функции для поиска слов в .txt
    }

    console.log(puzzle.crossword, " crossword")

    return (
        <canvas
            ref={canvasRef}
            tabIndex={0}
            onClick={handleClick}
            onKeyDown={handleKey}
            style={{
                width: puzzle.cols * CELL,
                height: puzzle.rows * CELL,
                cursor: "pointer"
            }}
        />


    )

}