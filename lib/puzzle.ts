export type Board = (number | null)[];

export const BOARD_SIZE = 4;
export const TOTAL_TILES = BOARD_SIZE * BOARD_SIZE;

export function createSolvedBoard(): Board {
  const board: Board = [];
  for (let i = 1; i < TOTAL_TILES; i++) {
    board.push(i);
  }
  board.push(null);
  return board;
}

export function countInversions(board: Board): number {
  const tiles = board.filter((t): t is number => t !== null);
  let inversions = 0;
  for (let i = 0; i < tiles.length; i++) {
    for (let j = i + 1; j < tiles.length; j++) {
      if (tiles[i] > tiles[j]) {
        inversions++;
      }
    }
  }
  return inversions;
}

export function getEmptyRowFromBottom(board: Board): number {
  const emptyIndex = board.indexOf(null);
  const row = Math.floor(emptyIndex / BOARD_SIZE);
  return BOARD_SIZE - row;
}

export function isSolvable(board: Board): boolean {
  const inversions = countInversions(board);
  const emptyRowFromBottom = getEmptyRowFromBottom(board);

  // For a 4x4 board:
  // - If empty is on even row from bottom, inversions must be odd
  // - If empty is on odd row from bottom, inversions must be even
  if (emptyRowFromBottom % 2 === 0) {
    return inversions % 2 === 1;
  } else {
    return inversions % 2 === 0;
  }
}

export function shuffleBoard(): Board {
  let board: Board;

  do {
    board = createSolvedBoard();
    // Fisher-Yates shuffle
    for (let i = board.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [board[i], board[j]] = [board[j], board[i]];
    }
  } while (!isSolvable(board) || isWon(board));

  return board;
}

export function getEmptyIndex(board: Board): number {
  return board.indexOf(null);
}

export function canMove(board: Board, tileIndex: number): boolean {
  const emptyIndex = getEmptyIndex(board);
  const tileRow = Math.floor(tileIndex / BOARD_SIZE);
  const tileCol = tileIndex % BOARD_SIZE;
  const emptyRow = Math.floor(emptyIndex / BOARD_SIZE);
  const emptyCol = emptyIndex % BOARD_SIZE;

  // Check if tile is adjacent to empty space
  const rowDiff = Math.abs(tileRow - emptyRow);
  const colDiff = Math.abs(tileCol - emptyCol);

  return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
}

export function moveTile(board: Board, tileIndex: number): Board {
  if (!canMove(board, tileIndex)) {
    return board;
  }

  const newBoard = [...board];
  const emptyIndex = getEmptyIndex(board);

  newBoard[emptyIndex] = newBoard[tileIndex];
  newBoard[tileIndex] = null;

  return newBoard;
}

export function isWon(board: Board): boolean {
  for (let i = 0; i < TOTAL_TILES - 1; i++) {
    if (board[i] !== i + 1) {
      return false;
    }
  }
  return board[TOTAL_TILES - 1] === null;
}
