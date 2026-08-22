export type Tile = number;
export type Board = Tile[][];
export type GameStatus = "won" | "playing" | "gameOver";

export type GameState = {
    board: Board;
    score: number;
    bestScore: number;
    status : GameStatus;
    previousBoard : Board | null;
    previousScore: number;
}

export const EMPTY_BOARD = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0]
]

export const initialGameState: GameState = {
    board: EMPTY_BOARD,
    score: 0,
    bestScore: Number(localStorage.getItem("2048-best-score")) || 0,
    status: 'playing',
    previousBoard: null,
    previousScore: 0
}