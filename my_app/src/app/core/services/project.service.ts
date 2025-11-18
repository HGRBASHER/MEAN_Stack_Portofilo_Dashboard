import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Iproject } from '../models/project.models';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
private api = 'http://localhost:3000/api/projects';

  constructor(private http: HttpClient) {}

  getProjects(): Observable<Iproject[]> {
    return this.http.get<Iproject[]>(this.api);
  }

  addProject(data: any): Observable<Iproject> {
    return this.http.post<Iproject>(this.api, data);
  }

  updateProject(id: string, data: any): Observable<Iproject> {
    return this.http.put<Iproject>(`${this.api}/${id}`, data);
  }

  deleteProject(id: string): Observable<any> {
    return this.http.delete<any>(`${this.api}/${id}`);
  }

  deleteAllProjects(): Observable<any> {
    return this.http.delete(`${this.api}`);
  }
}
