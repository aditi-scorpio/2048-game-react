import { createSlice } from "@reduxjs/toolkit";
import { initialGameState } from "./types";
import { createInitialBoard } from "./gameLogic";
import { makeMove } from "./gameLogic";

const gameSlice = createSlice({
    name: "game",
    initialState: initialGameState,
    reducers: {
        newGame: () => ({
            ...initialGameState,
            board: createInitialBoard(),
        }),
        moveLeft: (state) => {
            state.board = makeMove(state.board, "left");
        },
        moveRight: (state) => {
            state.board = makeMove(state.board, "right");
        },
        moveUp: (state) => {
            state.board = makeMove(state.board, "up");
        },
        moveBottom: (state) => {
            state.board = makeMove(state.board, "down");
        }

    }
});

export const { newGame, moveLeft, moveRight, moveBottom, moveUp } = gameSlice.actions;
export default gameSlice.reducer;