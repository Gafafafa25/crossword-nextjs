"use client"

import {useEffect, useRef, useState} from "react";
import {Puzzle} from "@/app/lib/types";

const CELL = 44


export default function ScanwordCanvas({puzzle}: { puzzle: Puzzle }) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [grid, setGrid] = useState<(string | null)[][]>(
        () => Array.from({length: 5}, () => Array(5).fill(null))
    )
    const [cursor, setCursor] = useState({r: 0, c: 0})

    //размер и масштаб canvas
    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')! //точно не null
        const dpr = window.devicePixelRatio || 1
        canvas.width = puzzle.cols * CELL * dpr
        canvas.height = puzzle.rows * CELL * dpr
        ctx.scale(dpr, dpr)
    }, [puzzle])

    //перерисовка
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

    const handleClick = (e: React.MouseEvent) => {
        //todo:

    }

    const handleKey = (e: React.KeyboardEvent) => {
        //todo:
    }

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