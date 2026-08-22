import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../app/store";
import { newGame } from "./gameSlice";

interface GameOverlayProps {
  status: "won" | "gameOver";
  score: number;
}

function GameOverlay({ status, score }: GameOverlayProps) {
  const dispatch = useDispatch<AppDispatch>();
  const isWon = status === "won";

  return (
    <div className="game-overlay">
      <div className="game-overlay-content">
        <h2>{isWon ? "You Win! 🎉" : "Game Over!"}</h2>
        <p>
          {isWon
            ? "You reached 2048!"
            : "No more moves available."}
        </p>
        <div className="overlay-score">
          Score: {score}
        </div>
        <button className="new-game-button" onClick={() => dispatch(newGame())}>
          New Game
        </button>
      </div>
    </div>
  );
}

export default GameOverlay;