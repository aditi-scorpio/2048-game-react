import { createSlice } from "@reduxjs/toolkit";
import { initialGameState } from "./types";
import { createInitialBoard } from "./gameLogic";
import { makeMove } from "./gameLogic";

const gameSlice = createSlice({
    name: "game",
    initialState: initialGameState,
    reducers: {
        newGame: (state) => ({
            ...initialGameState,
            board: createInitialBoard(),
            bestScore: state.bestScore,
        }),
        moveLeft: (state) => {
            const result = makeMove(state.board, "left");
            state.board = result.board;
            state.score += result.score;
            if (state.score > state.bestScore) {
                state.bestScore = state.score;
            }
        },
        moveRight: (state) => {
            const result = makeMove(state.board, "right");
            state.board = result.board;
            state.score += result.score;
            if (state.score > state.bestScore) {
                state.bestScore = state.score;
            }
        },
        moveUp: (state) => {
            const result = makeMove(state.board, "up");
            state.board = result.board;
            state.score += result.score;
            if (state.score > state.bestScore) {
                state.bestScore = state.score;
            }
        },
        moveDown: (state) => {
            const result = makeMove(state.board, "down");
            state.board = result.board;
            state.score += result.score;
            if (state.score > state.bestScore) {
                state.bestScore = state.score;
            }
        },
    }
});

export const { newGame, moveLeft, moveRight, moveDown, moveUp } = gameSlice.actions;
export default gameSlice.reducer;