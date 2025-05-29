import { Injectable } from '@angular/core';
import { Article } from '../interface/article';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { switchMap, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ArticleServiceService {
  private articleUrl = 'http://localhost:3000/api/articles';
  private articlesSubject = new BehaviorSubject<Article[]>([]);
  public articles$ = this.articlesSubject.asObservable();

  constructor(private httpClient: HttpClient) {}

  private  normalizeArticles(articles: Article[]) {
    return articles.map(article => ({
      ...article,
      quantityInCart: article.quantityInCart ?? 0
    }));
  }

  getArticles(term: string = ''): Observable<Article[]> {
    let params = new HttpParams();
    if (term.length > 0) {
      params = params.set('q', term);
    }

    return this.httpClient.get<Article[]>(this.articleUrl, { params }).pipe(
      tap((articles) => {
        // Asignar 0 si quantityInCart es null
        const normalized = this.normalizeArticles(articles);
        this.articlesSubject.next(normalized);
      })
    );
  }

  create(article: Article): Observable<Article> {
    const articleExists = this.articlesSubject.getValue().some(a => a.id === article.id);
    if(!articleExists){
      return this.httpClient.post<Article>(this.articleUrl, article).pipe(
        tap(newArticle => {
          const updated = this.normalizeArticles([...this.articlesSubject.getValue(), newArticle]);
          this.articlesSubject.next(updated);
        })
      );
    } else {
      return throwError(() => new Error('Artículo ya existe'));
    }
  }

  quantityChange(articleID: number, changeInQuantity: number): Observable<Article[]> {
    const url = `${this.articleUrl}/${articleID}`;
    return this.httpClient.patch<Article>(url, { changeInQuantity }).pipe(
      switchMap(() => this.getArticles())
    );
  
  }  
}
