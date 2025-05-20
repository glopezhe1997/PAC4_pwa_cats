import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Todo } from '../../interface/todo';

@Component({
  selector: 'app-todo-item',
  templateUrl: './todo-item.component.html',
  styleUrls: ['./todo-item.component.css']
})
export class TodoItemComponent{
  // public todo: Todo;
  @Input() todo: Todo; // decorate the property with @Input()
  @Output() todoToggled = new EventEmitter<string>();
  constructor(){
  }

  toggleCompleted(): void{
    this.todoToggled.emit(this.todo.id);
  }

}
