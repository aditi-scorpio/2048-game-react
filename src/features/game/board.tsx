import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";

function Board() {
  const board = useSelector((state: RootState) => state.game.board);

  return (
    <div className="board">
      {board.flatMap((row: any, rowIndex: any) =>
        row.map((value: any, colIndex: any) => (
          <div className={`cell ${value ? `tile-${value}` : ""}`} 
            key={`${rowIndex}-${colIndex}`}>
            {value !== 0 && value}
          </div>
        ))
      )}
    </div>
  );
}

export default Board;