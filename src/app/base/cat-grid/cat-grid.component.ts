import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CatsInterface } from '../../models/cats.interface';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cat-grid',
  standalone: true,
  imports: [MatTableModule, CommonModule],
  templateUrl: './cat-grid.component.html',
  styleUrl: './cat-grid.component.scss'
})
export class CatGridComponent {
  @Input() cats: CatsInterface[] = [];
  @Output() selectCat = new EventEmitter<CatsInterface>();
  displayedColumns: string[] = ['id', 'breed'];

  onRowClick(cat: CatsInterface) {
    this.selectCat.emit(cat);
  }
}