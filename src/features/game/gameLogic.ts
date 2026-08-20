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