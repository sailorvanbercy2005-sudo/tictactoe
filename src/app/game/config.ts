import {Player} from "./types";

export interface GameConfig {
    size : number; // plateau size*size --> toujours carré
    winLength : number; // Nombre de symboles identiques alignés pour gagner
}

export const DEFAULT_CONFIG: GameConfig = {
    size :3,
    winLength:3,
};

export function computerOf(humanPlayer: Player) {
  return humanPlayer === 'X' ? 'X' : 'O';
}
