import { Component, OnInit } from '@angular/core';
import { Todo } from '../../interface/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})

export class TodoListComponent implements OnInit{
  public todos: Todo[];

  constructor() {

  }

  ngOnInit(): void {
    this.todos = [{
      id: "123",
      text: "hola",
      completed: false
    },
    {
      id: "143",
      text: "hacer cafe",
      completed: true
    }
  ]
}

  todoIsCompleted(id: string) {
    let todo = this.todos.find(todo => todo.id === id);
    if(todo) {
      todo.completed = todo.completed === true ? false : true;
    }
    console.log(todo.completed);
  }
}
