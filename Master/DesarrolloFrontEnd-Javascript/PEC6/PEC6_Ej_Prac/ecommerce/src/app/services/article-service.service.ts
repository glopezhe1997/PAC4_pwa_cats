import { Injectable } from '@angular/core';
import { Article } from '../interface/article';
import { Observable, of } from 'rxjs';
import { throwError } from 'rxjs';
import { of as ObservableOf } from 'rxjs'
import { ArticleQuantityChange } from '../interface/article-quantity-change';

@Injectable({
  providedIn: 'root'
})
export class ArticleServiceService {

  private articles: Article[];

  constructor() { 
    this.articles = [
      {
        id: 1,
        name: 'Fender Standard Tele', 
        imageUrl: '../../../assets/img/telecaster.jpg', 
        price: 609,
        isOnSale: true,
        quantityInCart: 1
      }, 
      {
        id: 2,
      name: 'Harley Benton MultiScale-7 BBB', 
      imageUrl: '../../../assets/img/Ibanez.jpg', 
      price: 299,
      isOnSale: false,
      quantityInCart: 1
      }, 
      {
        id: 3,
      name: 'Leaper Tone - Deep Sea', 
      imageUrl: '../../../assets/img/Leapertone.webp', 
      price: 1.899,
      isOnSale: true,
      quantityInCart: 1
      }
    ];
  }

  // Obtener los datos
  getArticles(): Observable<Article[]>{ 
    return ObservableOf(this.articles);
  }

  // Crear artículo
  create(article: Article): Observable<any>{
    const articleValidation = this.articles.some(a => a.id === article.id);
    let articles = this.articles;
    if(!articleValidation) {
      this.articles.push(article);
    }
    return of({ msg: 'Artículo creado correctamente', article });
  }

  //Quantity Change
  quantityChange(articleID: number, changeInQuantity: number): Observable<Article>{
    const article = this.articles.find(a => a.id === articleID);
    if (!article) {
      return throwError(() => new Error('Article not found'));
    }
    if (!article.isOnSale) {
      return throwError(() => new Error('Article is not on sale'));
    }
    article.quantityInCart += changeInQuantity;
    return of(article);
  }
}
          // if(event.article.isOnSale){
      //   this.articles = this.articles.map(article => {
      //     if(article.id === event.article.id) {
      //       return{
      //         ...article,
      //           quantityInCart: article.quantityInCart + event.quantity
      //       };
      //     }
      //     return article;
      //   });
      // }