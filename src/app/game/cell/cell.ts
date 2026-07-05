import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import {Cells} from "../types"

@Component({
  selector: 'app-cell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './cell.html',
  styleUrl: './cell.css',
})
export class Cell {
  readonly value = input.required<Cells>();
  readonly playable = input.required<boolean>();
  readonly clicked = output<void>();

  onClick(): void {
    if (this.playable()) {
      this.clicked.emit();
    }
  }
}
