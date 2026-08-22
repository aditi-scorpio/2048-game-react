import { createSlice } from "@reduxjs/toolkit";
import { initialGameState, type GameState } from "./types";
import { createInitialBoard, makeMove, canMove, hasWon } from "./gameLogic";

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
            updateGameState(state, "left");
        },
        moveRight: (state) => {
            updateGameState(state, "right");
        },
        moveUp: (state) => {
            updateGameState(state, "up");
        },
        moveDown: (state) => {
            updateGameState(state, "down");
        },
    }
});

const updateGameState = (
  state: GameState,
  direction: "left" | "right" | "up" | "down"
) => {
  
  if (state.status !== "playing") return;

  const result = makeMove(state.board, direction);
  state.board = result.board;
  state.score += result.score;

  if (state.score > state.bestScore) {
    state.bestScore = state.score;
    localStorage.setItem("2048-best-score", String(state.bestScore));
  }

  if (hasWon(state.board)) {
    state.status = "won";
  } else if (!canMove(state.board)) {
    state.status = "gameOver";
  }
};

export const { newGame, moveLeft, moveRight, moveDown, moveUp } = gameSlice.actions;
export default gameSlice.reducer;