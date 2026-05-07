import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Suggestion } from '../../models/suggestion';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {
  private suggestionUrl = 'http://localhost:3000/suggestions';

  constructor(private http: HttpClient) { }

  getSuggestionsList(): Observable<Suggestion[]> {
    return this.http.get<Suggestion[]>(this.suggestionUrl);
  }

  getSuggestionById(id: number): Observable<Suggestion> {
    return this.http.get<{ success: boolean, suggestion: Suggestion }>(`${this.suggestionUrl}/${id}`)
      .pipe(map(response => response.suggestion));
  }

  addSuggestion(suggestion: Suggestion): Observable<Suggestion> {
    return this.http.post<{ success: boolean, suggestion: Suggestion }>(this.suggestionUrl, suggestion)
      .pipe(map(response => response.suggestion));
  }

  updateSuggestion(id: number, suggestion: Suggestion): Observable<Suggestion> {
    return this.http.put<{ success: boolean, suggestion: Suggestion }>(`${this.suggestionUrl}/${id}`, suggestion)
      .pipe(map(response => response.suggestion));
  }

  deleteSuggestion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.suggestionUrl}/${id}`);
  }

  incrementLikes(id: number): Observable<Suggestion> {
    return this.http.post<{ success: boolean, suggestion: Suggestion }>(`${this.suggestionUrl}/${id}/like`, {})
      .pipe(map(response => response.suggestion));
  }
}