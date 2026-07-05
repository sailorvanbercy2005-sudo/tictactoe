import { computed, Injectable, signal } from '@angular/core';
import { DEFAULT_CONFIG, GameConfig } from './config';
import { Move, Player } from './types';
import { buildBoard } from './board';
import { getStatus } from './status';
import { pickRandomEmptyCell } from './ai';

@Injectable({providedIn: 'root'})
export class GameStore {
  // Config modifiable au démarrage (choix du pion) ensuite figée pendant la partie
  private readonly config = signal<GameConfig>(DEFAULT_CONFIG);

  private readonly humanPlayer = signal<Player>('X');

  // Seul état stocké : historique de coups
  private readonly history = signal<Move[]>([]);

  // La partie a-t-elle démarré (pion choisi)
  private readonly _started = signal<boolean>(false);
  readonly started = this._started.asReadonly();

  // Le bot est en train de "réfléchir" --> délai avant son coup
  private readonly _thinking = signal<boolean>(false);
  readonly thinking = this._thinking.asReadonly();

  private computerTimer: ReturnType<typeof setTimeout> | null = null;

  private readonly COMPUTER_DELAY_MS = 1000;


  // Dérivés.
  readonly board = computed(() =>
    buildBoard(this.history(), this.config().size),
    );

  readonly status = computed(() =>
    getStatus(this.history(), this.config(), this.humanPlayer()),
  );

  readonly canUndo = computed( () => this.history().length >0 && this.status().kind === 'playing');
  readonly size = computed(() => this.config().size);

  // Choix du pion avant le début du jeu
  chooseHuman(player : 'X' | 'O') : void{
    this.humanPlayer.set(player);
    this.history.set([]);
    this._started.set(true);
  }

  // Fonction appelé pour faire jouer le joueur humain
  playHuman(row : number, col: number) {
    if(this._thinking()){
      throw new Error("Coup impossible : le bot est en train de jouer")
    }
    this.applyMove(row, col);

    // Si le coup humain n'a pas terminé la partie, on programme le bot
    if(this.status().kind === 'playing'){
      this.scheduleComputerMove();
    }
  }

  undo():void{
    if(!this.canUndo){
      throw new Error('Annulation impossible : aucun coup à annuler ou partie terminée');
    }
    // Si le bot réfléchis, on annule son coup et on redonne la main à l'humain
    if(this._thinking()){
      this.cancelComputerMove();
      this.history.update((moves) => moves.slice(0,-1));
      return;
    }

    // Sinon on annule le coup du bot et le coup humain
    this.history.update((moves) => moves.slice(0,-2));
  }

  reset():void{
    this.cancelComputerMove(); // si le bot est en attente ça annule son coup
    this.history.set([]);
  }

  changePlayer():void{
    this.cancelComputerMove(); // pareil, on abandonne le coup en attente
    this.history.set([]);
    this._started.set(false);
  }

  private applyMove(row: number, col: number) {
    const status = this.status();
    if(status.kind !== 'playing'){
      throw new Error(`Coup impossible : partie terminée (${status.kind}).`);
    }
    if(this.board()[row][col] !== null){
      throw new Error(`Coup illégal : case (${row}, ${col}) occupée.`);
    }
    const move:Move = {row, col, player : status.currentPlayer};
    this.history.update(moves => ([...moves, move]));
  }

  private playComputerIfNeeded():void{
    if(this.status().kind !== 'playing'){
      return; // le coup du joueur a terminé la partie
    }
    const cell = pickRandomEmptyCell(this.board(), this.config().size, Math.random);
    if(cell)
      this.applyMove(cell.row, cell.col);
  }

  private scheduleComputerMove() {
    this._thinking.set(true);
    this.computerTimer = setTimeout(() => {
      this.playComputerIfNeeded();
      this._thinking.set(false);
      this.computerTimer = null;
    }, this.COMPUTER_DELAY_MS)
  }

  // Annule proprement le coup du bot
  private cancelComputerMove():void{
    if(this.computerTimer !== null){
      clearTimeout(this.computerTimer);
      this.computerTimer = null;
    }
    this._thinking.set(false);
  }
}
