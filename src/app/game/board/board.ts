import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Cell } from '../cell/cell';
import { GameStore } from '../game-store';

@Component({
  selector: 'app-board',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Cell],
  templateUrl: './board.html',
  styleUrl: './board.css',
})
export class Board {
  private readonly store = inject(GameStore);

  //Dérivés exposés au template
  readonly board = this.store.board;
  readonly size = this.store.size;

  // La partie est elle jouable
  readonly isPlaying = computed(() => this.store.status().kind === 'playing');

  // Une case est jouable si elle est vide et que la partie est en cours
  isPlayable(row : number, col: number):boolean{
    return (
      this.isPlaying() &&
        !this.store.thinking()&&
        this.board()[row][col] === null
    );
  }

  onCellClick(row: number, col: number):void{
    this.store.playHuman(row, col);
  }
}
