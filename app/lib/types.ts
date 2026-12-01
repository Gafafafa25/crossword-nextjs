export type Direction = "across" | "down"

export interface Word {
    answer: string; //правильное слово
    clue: string; //подсказка
    row: string;
    col: string;
    direction: Direction;
}

export interface Puzzle {
    id: number;
    title: string;
    rows: number;
    cols: number;
    words: Word[];
}