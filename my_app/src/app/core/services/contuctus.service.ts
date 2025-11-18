import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Icontuctus } from '../models/contuctus.models';
@Injectable({
  providedIn: 'root',
})
export class ContuctusService {
  private apiUrl = 'http://localhost:3000/api/messages';
constructor(private http: HttpClient) { }

  sendMessage(message: { name: string; email: string; message: string }): Observable<any> {
    return this.http.post(this.apiUrl, message);
  }

  getMessages(): Observable<Icontuctus[]> {
    return this.http.get<Icontuctus[]>(this.apiUrl);
  }

  markAsRead(messageId: string): Observable<Icontuctus> {
    return this.http.put<Icontuctus>(`${this.apiUrl}/${messageId}/read`, {});
  }

  deleteMessage(messageId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${messageId}`);
  }

  deleteAllMessages(): Observable<any> {
    return this.http.delete(this.apiUrl);
  }

}
