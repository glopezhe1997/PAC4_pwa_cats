import { Component, signal } from '@angular/core';
import { CatsListComponent } from "../cats/cats-list/cats-list.component";
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-home',
  imports: [CatsListComponent, MatButtonModule, MatIconModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  viewMode = signal<'cards' | 'table'>('cards');
}
