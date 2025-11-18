import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Ihome } from  '../../core/models/home.models';

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  private apiUrl = 'http://localhost:3000/api/home';

  constructor(private http: HttpClient) { }

  getHome(): Observable<Ihome[]> {
    return this.http.get<Ihome[]>(this.apiUrl);
  }

  addHome(data: FormData): Observable<Ihome> {
    return this.http.post<Ihome>(this.apiUrl, data);
  }

  updateHome(id: string, data: FormData): Observable<Ihome> {
    return this.http.put<Ihome>(`${this.apiUrl}/${id}`, data);
  }

  deleteHome(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  getFirstHome(): Observable<Ihome | null> {
    return this.http.get<Ihome[]>(this.apiUrl).pipe(
      map(homes => homes.length > 0 ? homes[0] : null)
    );
  }
}
