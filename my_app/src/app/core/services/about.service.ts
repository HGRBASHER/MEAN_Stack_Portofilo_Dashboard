import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iabout } from '../models/about.models';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AboutService {
private api = 'http://localhost:3000/api/about';

  constructor(private http: HttpClient) {}

  getAbout(): Observable<Iabout[]> {
    return this.http.get<Iabout[]>(this.api);
  }

 addAbout(data: FormData): Observable<Iabout> {
    return this.http.post<Iabout>(this.api, data);
  }

  updateAbout(id: string, data: FormData): Observable<Iabout> {
    return this.http.put<Iabout>(`${this.api}/${id}`, data);
  }

  deleteAbout(id: string): Observable<any> {
    return this.http.delete<any>(`${this.api}/${id}`);
  }
}
