import { createSlice } from "@reduxjs/toolkit";
import { initialGameState } from "./types";

const gameSlice = createSlice({
    name: "game",
    initialState: initialGameState,
    reducers: {
        newGame: () => initialGameState
    }
});

export const { newGame } = gameSlice.actions;
export default gameSlice.reducer;