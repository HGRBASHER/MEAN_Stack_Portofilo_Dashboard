import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Iskill } from '../models/skill.models';

@Injectable({
  providedIn: 'root',
})
export class SkillsService {
  private api = 'http://localhost:3000/api/skills';

  constructor(private http: HttpClient) {}

 getSkills(): Observable<Iskill[]> {
    return this.http.get<Iskill[]>(this.api);
  }

  addSkill(data: any): Observable<Iskill> {
    return this.http.post<Iskill>(this.api, data);
  }

  updateSkill(id: string, data: any): Observable<Iskill> {
    return this.http.put<Iskill>(`${this.api}/${id}`, data);
  }

  deleteSkill(id: string): Observable<any> {
    return this.http.delete<any>(`${this.api}/${id}`);
  }

  deleteAllSkills(): Observable<any> {
    return this.http.delete(`${this.api}`);
  }
}
