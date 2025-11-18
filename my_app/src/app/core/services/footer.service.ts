// footer.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ifooter } from '../models/footer.models';

@Injectable({
  providedIn: 'root'
})
export class FooterService {
  private apiUrl = 'http://localhost:3000/api/footrec';

  constructor(private http: HttpClient) { }

  getFirstFooter(): Observable<Ifooter> {
    return this.http.get<Ifooter>(`${this.apiUrl}`);
  }


  getAllFooters(): Observable<Ifooter[]> {
    return this.http.get<Ifooter[]>(this.apiUrl);
  }

  addFooter(data: any): Observable<Ifooter> {
    return this.http.post<Ifooter>(this.apiUrl, data);
  }

  updateFooter(id: string, data: any): Observable<Ifooter> {
    return this.http.put<Ifooter>(`${this.apiUrl}/${id}`, data);
  }

  deleteFooter(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}${id}`);
  }
}
