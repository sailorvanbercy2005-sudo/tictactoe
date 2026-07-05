import {Board, Move} from "./types";

// Crée une matrice size x size remplie de null
export function createEmptyBoard(size : number): Board {
    return Array.from({ length:size}, () => Array.from({length:size}, () => null));
}

// Construit le tableau en rejouant l'historique
export function buildBoard(moves : Move[], size:number):Board {
    const board = createEmptyBoard(size);
    for (const move of moves) {
        board[move.row][move.col] = move.player;
    }
    return board;
}
