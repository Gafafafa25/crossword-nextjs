export type Direction = "across" | "down"

export interface Word {
    answer: string; //правильное слово
    clue: string; //подсказка
    // row: string; // number =>
    row: number; // number =>
    col: number; //number =>
    // col: string; //number =>
    direction: Direction;
}

export interface Puzzle {
    id: number;
    title: string;
    rows: number;
    cols: number;
    words: Word[];
}