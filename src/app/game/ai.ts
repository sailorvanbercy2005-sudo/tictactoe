// Type de la source d'aléatoire injectée
import { Board } from './types';

export type RandomFn = () => number;

// Représente une position sur le plateau
interface Position {
  row : number;
  col : number;
}

// Choisi une case vide au hasard
// Retourne null si aucune case vide
export function pickRandomEmptyCell(
  board: Board,
  size : number,
  random : RandomFn,
): Position | null{
  // 1. Recenser toutes les cases vides
  const emptyCells : Position[] = [];
  for(let row =0; row < size; row++){
    for(let col =0; col < size; col++){
      if(board[row][col] === null){
        emptyCells.push({row,col});
      }
    }
  }

  if(emptyCells.length === 0){
    return null;
  }

  const index = Math.floor(random() * emptyCells.length);
  return emptyCells[index];
}
