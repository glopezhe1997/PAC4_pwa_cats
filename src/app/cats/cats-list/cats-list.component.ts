import { Component, Input, signal } from '@angular/core';
import { CatsInterface } from '../../models/cats.interface';
import { CatsService } from '../services/cats.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CatCardComponent } from '../../base/cat-card/cat-card.component';
import { CatGridComponent } from '../../base/cat-grid/cat-grid.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cats-list',
  standalone: true,
  imports: [MatProgressSpinnerModule, CatCardComponent, CatGridComponent],
  templateUrl: './cats-list.component.html',
  styleUrl: './cats-list.component.scss'
})
export class CatsListComponent {
  cats = signal<CatsInterface[]>([]);
  showContent = signal(false);
  @Input() viewMode: 'cards' | 'table' = 'cards';
  
  constructor(
    private catsService: CatsService,
    private router: Router
  ) {}

  ngOnInit() {
    this.catsService
      .getCats(10)
      .subscribe((cats) => {
        this.cats.set(cats);
        setTimeout(() => this.showContent.set(true), 50);
      }); 
  }

  navigateTo(cat: CatsInterface) {
    this.router.navigate(['/cats', cat.id]);
  }
}