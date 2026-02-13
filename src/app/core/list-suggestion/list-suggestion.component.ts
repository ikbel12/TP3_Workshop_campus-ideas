import { Component, OnInit } from '@angular/core';
import { Suggestion } from '../../models/suggestion';
import { SuggestionService } from '../services/suggestion.service';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css']
})
export class ListSuggestionComponent implements OnInit {

  searchText = '';
  suggestions: Suggestion[] = [];
  favorites: Suggestion[] = [];

  constructor(private suggestionService: SuggestionService) {}

  ngOnInit(): void {
    // ✅ utilise la même référence => les ajouts du form apparaissent directement
    this.suggestions = this.suggestionService.getAll();
  }

  like(s: Suggestion): void {
    s.nbLikes++;
  }

  addToFavorites(s: Suggestion): void {
    if (!this.favorites.some(f => f.id === s.id)) {
      this.favorites.push(s);
    }
  }

  get filteredSuggestions(): Suggestion[] {
    const q = this.searchText.toLowerCase().trim();
    if (!q) return this.suggestions;

    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q)
    );
  }

  getStatusLabel(status: string): string {
    if (status === 'acceptee') return 'ACCEPTÉE';
    if (status === 'refusee') return 'REFUSÉE';
    return 'EN ATTENTE';
  }
}
