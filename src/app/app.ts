import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { GameStore } from './game/game-store';
import { Board } from './game/board/board';
import { Controls } from './game/controls/controls';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Board, Controls],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly store = inject(GameStore);
  readonly started = this.store.started;

  choose(player: 'X' | 'O'): void {
    this.store.chooseHuman(player);
  }
}
