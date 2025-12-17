import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CatsInterface } from '../../models/cats.interface';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CatsService {
  private apiUrl = 'https://api.thecatapi.com/v1/images/search';
  private apiKey = 'live_VyuArDVRWViBwcmOTgcMswqIV37LChtHb5CnG1bMjwlDiHUKrJBW6fZegHgBeHvm';

  constructor(private http: HttpClient) {}

  private get headers() {
    return { 'x-api-key': this.apiKey };
  }

  getCats(limit: number = 10): Observable<CatsInterface[]> {
    return this.http.get<CatsInterface[]>(
      `${this.apiUrl}?limit=${limit}&has_breeds=1`,
      { headers: this.headers }
    );
  }

  getCatById(id: string): Observable<CatsInterface> {
    return this.http.get<CatsInterface>(
      `https://api.thecatapi.com/v1/images/${id}`,
      { headers: this.headers }
    );
  }
}
