import { Component, OnInit } from '@angular/core';
import { Article } from '../../interface/article';
import { ArticleQuantityChange } from '../../interface/article-quantity-change';
import { ArticleServiceService } from '../../services/article-service.service';
import { Observable } from 'rxjs';
import { map, switchMap, filter, debounceTime, distinctUntilChanged, tap, startWith } from 'rxjs/operators'
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-article-list',
  template: `
    <div>
      <label>Search</label>
      <input 
        type="search" 
        placeholder="Type article name here" 
        [formControl]="searchControl"
      >
    </div> 
    <ul class="ulLists">
      <li *ngFor = "let article of articles$ | async; let i=index; trackBy: trackById">
        <app-article-item 
          [article]="article" 
          (quantityChange)="handleQuantity($event)"
          >
        </app-article-item>
      </li>
    </ul>
  `,
  styles: `ul {
  list-style:none;
      display: flex;

  }

  li {
    margin: 0 5px;
}
.ulLists{
  display: flex;
    justify-content: center;
    align-items: center;
}
  `
})

  export class ArticleListComponent implements OnInit{

    public articles$: Observable<Article[]>
    public searchControl = new FormControl('', Validators.minLength(3));

    constructor(private articleService: ArticleServiceService) {

    }

    ngOnInit() {
      // this.articleService.getArticles().subscribe(); // carga inicial
      this.articles$ = this.articleService.articles$; // observable 

      this.searchName();
    }

    trackById(index: number, item: Article ): number{
      return item.id;
    }

    handleQuantity({ article, quantity }: ArticleQuantityChange) {
      this.articleService.quantityChange(article.id, quantity).subscribe({
        error: err => console.error('Error al actualizar:', err)
      });
    }

    //Búsqueda
    private searchName() {
      this.searchControl.valueChanges.pipe(
        startWith(''),
        debounceTime(300),
        distinctUntilChanged(),
        switchMap(q => this.articleService.getArticles(q))
      ).subscribe();
    }
  }
  