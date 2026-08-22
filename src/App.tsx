import Board from "./features/game/board";
import './App.css';
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./app/store";
import { newGame, moveLeft, moveRight, moveUp, moveDown } from "./features/game/gameSlice";
import GameOverlay from "./features/game/gameOverlay";

function App() {

  const dispatch = useDispatch<AppDispatch>();
  const score = useSelector((state: RootState) => state.game.score);
  const bestScore = useSelector((state: RootState) => state.game.bestScore);
  const status = useSelector((state: RootState) => state.game.status);

  useEffect(() => {
  dispatch(newGame());

  const handleKeyDown = (event: KeyboardEvent) => {
    switch (event.key) {
      case "ArrowLeft":
        dispatch(moveLeft());
        break;
      case "ArrowRight":
        dispatch(moveRight());
        break;
      case "ArrowUp":
        dispatch(moveUp());
        break;
      case "ArrowDown":
        dispatch(moveDown());
        break;
    }
  };

  window.addEventListener("keydown", handleKeyDown);
  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [dispatch]);

  return (
    <main className="game">
    <div className="header">
      <h1>2048</h1>
      <div className="scores">
        <div className="score">
          <span>SCORE</span>
          <strong>{score}</strong>
        </div>

        <div className="score">
          <span>BEST</span>
          <strong>{bestScore}</strong>
        </div>
      </div>
    </div>
    <p>Join the numbers and get to 2048!</p>
    <Board />
    <button className="new-game-button" onClick={() => dispatch(newGame())}>New Game</button>
    { status !== "playing" && (
      <GameOverlay status={status} score={score}/>
    )}
  </main>
  )
}

export default App;