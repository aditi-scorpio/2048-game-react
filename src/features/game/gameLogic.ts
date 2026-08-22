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

export function moveRow(row: number[]) : { row: number[]; score: number } {
  const tiles = row.filter((value) => value !=0);
  const merged: number[] = [];
  let score = 0;
  for(let i=0; i<tiles.length; i++){
    if(tiles[i] === tiles[i+1]){
      const mergedValue = tiles[i] * 2
      merged.push(mergedValue);
      score += mergedValue;
      i++;
    }
    else {
      merged.push(tiles[i]);
    }
  }
  while(merged.length < 4){
    merged.push(0);
  }
  return { row: merged, score };
}

export function moveRowRight(row: number[]) : { row: number[]; score: number }{
  const result = moveRow([...row].reverse());
  return {
    row: result.row.reverse(),
    score: result.score,
  };
}

export function moveBoard(
  board: Board,
  direction: "left" | "right" | "up" | "down"
): { board: Board; score: number } {
  const newBoard = board.map((row) => [...row]);
  let score = 0;
  if (direction === "left" || direction === "right") {
    for (let row = 0; row < 4; row++) {
      const result =
        direction === "left"
          ? moveRow(newBoard[row])
          : moveRowRight(newBoard[row]);

      newBoard[row] = result.row;
      score += result.score;
    }
    return {
      board: newBoard,
      score,
    };
  }

  for (let col = 0; col < 4; col++) {
    const column = newBoard.map((row) => row[col]);
    const result =
      direction === "up"
        ? moveRow(column)
        : moveRowRight(column);
    score += result.score;
    for (let row = 0; row < 4; row++) {
      newBoard[row][col] = result.row[row];
    }
  }
  return {
    board: newBoard,
    score,
  };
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
): { board: Board; score: number } {
  const result = moveBoard(board, direction);
  if (boardEquals(board, result.board)) {
    return {
      board,
      score: 0,
    };
  }
  return {
    board: addRandomTile(result.board),
    score: result.score,
  };
}

export function hasWon(board: Board) : boolean {
  return board.some((row) => row.some((value) => value === 2048));
}

export function canMove(board: Board): boolean {
   for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      if (board[row][col] === 0) {
        return true;
      }
      if (
        col < 3 &&
        board[row][col] === board[row][col + 1]
      ) {
        return true;
      }
      if (
        row < 3 &&
        board[row][col] === board[row + 1][col]
      ) {
        return true;
      }
    }
  }
  return false;
}