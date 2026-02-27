import { Injectable } from '@angular/core';
import { Suggestion } from '../../models/suggestion';

import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class SuggestionService {

  suggestionUrl = 'http://localhost:3000/suggestions';

  // ✅ GARDER ta liste statique
  private suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: "Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l'équipe.",
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 10
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: "Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.",
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: "Mise en place d'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.",
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 4,
      title: "Moderniser l'interface utilisateur",
      description: "Refonte complète de l'interface utilisateur pour une meilleure expérience utilisateur.",
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 0
    }
  ];

  constructor(private http: HttpClient) {}

  // =========================
  // ✅ TES MÉTHODES (statique)
  // =========================

  getAll(): Suggestion[] {
    return this.suggestions;
  }

  getById(id: number): Suggestion | undefined {
    return this.suggestions.find(s => s.id === id);
  }

  // ✅ Renommée pour ne pas entrer en conflit avec addSuggestion() API
  addSuggestionLocal(s: Suggestion): void {
    this.suggestions.push(s);
  }

  getNextId(): number {
    if (this.suggestions.length === 0) return 1;
    return Math.max(...this.suggestions.map(x => x.id)) + 1;
  }

  // =========================
  // ✅ WORKSHOP 5 CRUD (API)
  // =========================

  getSuggestionsList(): Observable<Suggestion[]> {
    return this.http.get<Suggestion[]>(this.suggestionUrl);
  }

  getSuggestionById(id: number): Observable<Suggestion> {
    return this.http
      .get<{ success: boolean; suggestion: Suggestion }>(`${this.suggestionUrl}/${id}`)
      .pipe(map(res => res.suggestion));
  }

  deleteSuggestion(id: number): Observable<any> {
    return this.http.delete(`${this.suggestionUrl}/${id}`);
  }

  // POST (API) - ton ancienne méthode
  addSuggestionApi(s: Suggestion): Observable<Suggestion> {
    return this.http.post<Suggestion>(this.suggestionUrl, s);
  }

  // ✅ PARTIE C : Alias pour coller au workshop (POST)
  addSuggestion(s: Suggestion): Observable<Suggestion> {
    return this.addSuggestionApi(s);
  }

  updateSuggestion(id: number, s: Suggestion): Observable<Suggestion> {
    return this.http.put<Suggestion>(`${this.suggestionUrl}/${id}`, s);
  }

  updateLikes(s: Suggestion): Observable<Suggestion> {
    const currentLikes = (s.nbLikes ?? 0);
    const updated: Suggestion = { ...s, nbLikes: currentLikes + 1 };
    return this.http.put<Suggestion>(`${this.suggestionUrl}/${s.id}`, updated);
  }
}