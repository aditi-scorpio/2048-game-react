export type Tile = number;
export type Board = Tile[][];
export type GameStatus = "won" | "playing" | "game over";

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
    bestScore: 0,
    status: 'playing',
    previousBoard: null,
    previousScore: 0
}