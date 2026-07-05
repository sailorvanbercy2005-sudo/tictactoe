//Détermine à qui c'est le tour, d'apres l'historique et la config
import { GameStatus, Move, Player } from './types';
import { GameConfig } from './config';
import { buildBoard } from './board';
import { findWinningLine } from './win';

function currentPlayer(moves: Move[], firstPlayer : Player){
  const second : Player = firstPlayer === 'X' ? 'O' : 'X';

  //Pair ==> tour du premier joueur, Impair ==> tour du 2eme joueur
  return moves.length %2 ===0 ? firstPlayer : second;
}

// Le statut complet de la partie dérivé de l'historique

export function getStatus(moves: Move[], config: GameConfig, firstPlayer : Player): GameStatus{
  const board = buildBoard(moves, config.size);

  // Victoire ? On teste autour du dernier coup
  const lastMove = moves[moves.length - 1];
  if(lastMove){
    const line = findWinningLine(board, config.size,config.winLength, lastMove);
    if(line){
      return {kind: 'won', winner:lastMove.player, line};
    }
  }

  // Nul ? Plateau plein et pas de victoire
  if(moves.length === config.size * config.size){
    return {kind: 'draw'};
  }

  // Si aucun des 2, la partie continue
  return {kind:'playing', currentPlayer: currentPlayer(moves, firstPlayer)};

}
