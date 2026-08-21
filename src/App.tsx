import Board from "./features/game/board";
import './App.css';
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "./app/store";
import { newGame, moveLeft, moveRight, moveUp, moveDown } from "./features/game/gameSlice";
function App() {

  const dispatch = useDispatch<AppDispatch>();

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
      <h1>2048</h1>
      <p>Join the numbers and get to 2048!</p>
      <Board />
    </main>
  )
}

export default App;