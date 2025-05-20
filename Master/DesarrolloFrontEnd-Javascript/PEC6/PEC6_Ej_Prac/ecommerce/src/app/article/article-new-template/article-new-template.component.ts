import { Component } from '@angular/core';
import { Article } from '../../interface/article';

@Component({
  selector: 'app-article-new-template',
  templateUrl: './article-new-template.component.html',
  styleUrls: ['./article-new-template.component.css']
})
export class ArticleNewTemplateComponent {
  public article: Article;

  constructor(){
  
  }

  onSubmit(articleForm: any) {
    if(articleForm.valid) {
      const article = articleForm.value.article;
      // Asegurar valor booleano correcto
      article.articleisOnSale = article.articleisOnSale === true;
      console.log("Data correctly submitted", articleForm.value.article);
    }else{
      console.log("Empty required fields or invalid values for fields")
    }
  }
}
