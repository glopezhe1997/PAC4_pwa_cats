import { Component, OnInit } from '@angular/core';
import { Article } from '../../interface/article';
import { ArticleQuantityChange } from '../../interface/article-quantity-change';
import { ArticleServiceService } from '../../services/article-service.service';
import { NavbarComponent } from '../../navbar/navbar/navbar.component';
import { Observable } from 'rxjs';
import { error } from 'node:console';

@Component({
  selector: 'app-article-list',
  template: `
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
    
    constructor(private articleService: ArticleServiceService) {
    }

    ngOnInit() {
      this.articles$ = this.articleService.getArticles();
    }
    trackById(index: number, item: Article ): number{
      return item.id;
    }

    handleQuantity({article, quantity}: ArticleQuantityChange) {
      this.articleService.quantityChange(article.id, quantity).subscribe({
        error: err => console.log(err.message)
      });
    }
  }
  