import { createSlice } from "@reduxjs/toolkit";
import { initialGameState } from "./types";
import { createInitialBoard } from "./gameLogic";

const gameSlice = createSlice({
    name: "game",
    initialState: initialGameState,
    reducers: {
        newGame: () => ({
            ...initialGameState,
            board: createInitialBoard(),
        })
    }
});

export const { newGame } = gameSlice.actions;
export default gameSlice.reducer;