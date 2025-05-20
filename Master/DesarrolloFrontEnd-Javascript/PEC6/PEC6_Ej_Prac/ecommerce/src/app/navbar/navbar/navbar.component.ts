import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  public links: string[] = ["Inicio", "Artículos", "Nuevo artículo template", "Nuevo artículo reactivo"];

  @Output() selectedOptionByUserChanged = new EventEmitter<string>();
  constructor(){
  }

  selectedOptionByUser(option: string): void{
    this.selectedOptionByUserChanged.emit(option);
  }
}
