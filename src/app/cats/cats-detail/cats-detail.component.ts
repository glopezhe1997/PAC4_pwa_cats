import { Component, signal } from '@angular/core';
import { CatsInterface } from '../../models/cats.interface';
import { CatsService } from '../services/cats.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cats-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatExpansionModule,
    MatCardModule
  ],
  templateUrl: './cats-detail.component.html',
  styleUrl: './cats-detail.component.scss'
})
export class CatsDetailComponent {
  cat = signal<CatsInterface | null>(null);
  showDetails = signal<boolean>(false);

  constructor(
    private catsService: CatsService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const catId = this.route.snapshot.paramMap.get('id');
    if (catId) {
      this.catsService
        .getCatById(catId)
        .subscribe((cat) => this.cat.set(cat));
    }
  }

  toggleDetails() {
    this.showDetails.set(!this.showDetails());
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}