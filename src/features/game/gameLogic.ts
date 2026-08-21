import {
  EMPTY_BOARD,
  type Board,
} from "./types";

export function addRandomTile(board: Board): Board {
  const emptyCells: [number, number][] = [];
  board.forEach((row, rowIndex) => {
    row.forEach((value, colIndex) => {
      if (value === 0) {
        emptyCells.push([rowIndex, colIndex]);
      }
    });
  });

  if (emptyCells.length === 0) {
    return board;
  }

  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  const [row, col] = emptyCells[randomIndex];
  const newBoard = board.map((row) => [...row]);
  newBoard[row][col] = Math.random() < 0.9 ? 2 : 4;
  return newBoard;
}

export function createInitialBoard(): Board {
  let board = EMPTY_BOARD.map((row) => [...row]);
  board = addRandomTile(board);
  board = addRandomTile(board);
  return board;
}

export function moveRow(row: number[]) : number[] {
  const tiles = row.filter((value) => value !=0);
  const merged: number[] = [];
  for(let i=0; i<tiles.length; i++){
    if(tiles[i] === tiles[i+1]){
      merged.push(tiles[i]*2);
      i++;
    }
    else {
      merged.push(tiles[i]);
    }
  }
  while(merged.length < 4){
    merged.push(0);
  }
  return merged;
}

export function moveRowRight(row: number[]) : number[]{
  return moveRow([...row].reverse()).reverse();
}

export function moveBoard(
  board: Board, direction: "left" | "right" | "up" | "down"
) : Board {
  
  const newBoard = board.map((row) => [...row]);
  if(direction == "left" || direction == "right") {
    return newBoard.map((row) => direction == "left" ? moveRow(row) : moveRowRight(row));
  }

  for(let col=0; col<4; col++){
    const column = newBoard.map((row) => row[col]);
    const movedColumn = direction == "up" ? moveRow(column) : moveRowRight(column);

    for(let row=0; row<4; row++){
      newBoard[row][col] = movedColumn[row];
    }
  }
  return newBoard;
}

export function boardEquals(boardA: Board, boardB: Board) : boolean {
  return boardA.every((row, rowIndex) => 
    row.every((value, colIndex) => 
      value === boardB[rowIndex][colIndex]
    )
  );
}

export function makeMove(
  board: Board,
  direction: "left" | "right" | "up" | "down"
): Board {
  const movedBoard = moveBoard(board, direction);
  if(boardEquals(board, movedBoard)){
    return board;
  }
  return addRandomTile(movedBoard);
}