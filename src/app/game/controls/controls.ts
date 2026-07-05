import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { GameStore } from '../game-store';

@Component({
  selector: 'app-controls',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './controls.html',
  styleUrl: './controls.css',
})
export class Controls {
  private readonly store = inject(GameStore);

  readonly status = this.store.status;
  readonly canUndo = this.store.canUndo;

  // Message de statut lisible, dérivé du statut brut

  readonly message = computed(() => {
    const s = this.status();
    switch (s.kind) {
      case 'won':
        return `Victoire de ${s.winner} !`;
      case 'draw':
        return 'Match nul.';
      case 'playing':
        return `Au tout de ${s.currentPlayer}.`;
    }
  });

  choose(player : 'X' | 'O'):void{
    this.store.chooseHuman(player);
  }

  undo():void{
    this.store.undo();
  }

  reset():void{
    this.store.reset();
  }

  changePlayer():void{
    this.store.changePlayer();
  }

}
