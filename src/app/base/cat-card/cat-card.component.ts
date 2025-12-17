import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CatsInterface } from '../../models/cats.interface';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-cat-card',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './cat-card.component.html',
  styleUrl: './cat-card.component.scss'
})
export class CatCardComponent {
  @Input() cat!: CatsInterface;
  @Output() selectCat = new EventEmitter<CatsInterface>();

  onCardClick() {
    this.selectCat.emit(this.cat);
  }
}