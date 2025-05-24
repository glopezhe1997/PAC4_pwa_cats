import { Injectable } from '@angular/core';
import { Article } from '../interface/article';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { throwError } from 'rxjs';
import { of as ObservableOf } from 'rxjs'
import { ArticleQuantityChange } from '../interface/article-quantity-change';

@Injectable({
  providedIn: 'root'
})
export class ArticleServiceService {
  private articles = [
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

  private articlesSubject = new BehaviorSubject<Article[]>(this.articles);


  // Obtener los datos
  getArticles(): Observable<Article[]>{ 
    return this.articlesSubject.asObservable();
  }

  // Crear artículo
  create(article: Article): Observable<any>{
    const articleValidation = this.articles.some(a => a.id === article.id);
    if(!articleValidation) {
      this.articles.push(article);
      this.articlesSubject.next([...this.articles]); // Nueva lista
      return of({ msg: 'Artículo creado correctamente', article })
    }else{
      return of({msg: 'Este artículo ya existe'});
    }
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
    this.articlesSubject.next([...this.articles]); //Para emitir los cambios
    return of(article);
  }
}