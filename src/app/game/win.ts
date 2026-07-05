import {Board, Player, Move} from './types';

function countDirection(
  board: Board,
  size : number,
  row : number,
  col : number,
  dr : number,
  dc : number,
  player : Player
) : number{
  let count = 0;
  let r = row + dr;
  let c = col + dc;

  while(r >= 0 && r < size && c >= 0 && c < size && board[r][c] === player) {
    count++;
    r+=dr;
    c+=dc;
  }
  return count;
}

// les 4 axes qui servent de pas
const DIRECTIONS : ReadonlyArray<readonly [number, number]> = [
  [0,1],
  [1,0],
  [1,1],
  [1,-1],
];

// Vérifie si le dernier coup crée un alignement et retourne la liste des cases gagnantes ou null
export function findWinningLine(
  board: Board,
  size : number,
  winLength : number,
  lastMove: Move,
): Move[] | null{
  const {row, col, player} = lastMove;
  for(const [dr, dc] of DIRECTIONS){
    const forward = countDirection(board, size, row, col, dr, dc, player);
    const backward = countDirection(board, size, row, col, -dr, -dc, player);

    // +1 pour la case jouée

    const total = forward + backward +1;

    if(total >= winLength){
      return buildLine(row, col, dr, dc, forward, backward, player);
    }
  }
  return null;
}

//Reconstruit les cases de l'alignement gagnant
function buildLine(
  row: number,
  col: number,
  dr : number,
  dc : number,
  forward: number,
  backward: number,
  player: Player
): Move[]{
  const line : Move[] = [];

  // Case de départ
  let r = row -dr * backward;
  let c = col - dc * backward;

  // Nombre total de cases alignées
  const length = forward + backward +1;

  for(let i =0; i< length; i++){
    line.push({row:r, col:c, player});
    r+=dr;
    c+=dc;
  }
  return line;
}



