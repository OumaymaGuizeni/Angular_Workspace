import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../Core/Services/suggestion.service';

@Component({
  selector: 'app-suggestion-list',
  templateUrl: './suggestion-list.component.html',
  styleUrl: './suggestion-list.component.css'
})
export class SuggestionListComponent implements OnInit {
  suggestions: Suggestion[] = [];
  filteredSuggestions: Suggestion[] = [];
  searchTerm: string = '';
  favorites: Suggestion[] = [];

  constructor(
    private router: Router,
    private suggestionService: SuggestionService
  ) { }

  // Step 5: Load suggestions from HTTP service
  ngOnInit(): void {
    this.loadSuggestions();
  }

  loadSuggestions(): void {
    this.suggestionService.getSuggestionsList().subscribe({
      next: (data) => {
        this.suggestions = data;
        this.filteredSuggestions = [...this.suggestions];
      },
      error: (err) => console.error('Erreur chargement:', err)
    });
  }

  onSearch(): void {
    this.filteredSuggestions = this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      s.category.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  // Step 15: Increment likes via HTTP
  onLike(suggestion: Suggestion): void {
    this.suggestionService.incrementLikes(suggestion.id).subscribe({
      next: () => suggestion.nbLikes++,
      error: (err) => console.error('Erreur like:', err)
    });
  }

  onAddToFavorites(suggestion: Suggestion): void {
    if (!this.favorites.find(f => f.id === suggestion.id)) {
      this.favorites.push(suggestion);
    }
  }

  // Step 9: Delete suggestion then reload
  onDelete(id: number): void {
    this.suggestionService.deleteSuggestion(id).subscribe({
      next: () => this.loadSuggestions(),
      error: (err) => console.error('Erreur suppression:', err)
    });
  }

  isRefused(status: string): boolean {
    return status === 'refusée' || status === 'refusee' || status === 'refuse';
  }

  getStatusClass(status: string): string {
    switch (status?.toLowerCase()) {
      case 'acceptée':
      case 'acceptee':
        return 'bg-success-subtle text-success border-success';
      case 'refusée':
      case 'refusee':
        return 'bg-danger-subtle text-danger border-danger';
      case 'en_attente':
      case 'en attente':
        return 'bg-warning-subtle text-warning-emphasis border-warning';
      default:
        return 'bg-secondary-subtle text-secondary border-secondary';
    }
  }

  getStatusLabel(status: string): string {
    switch (status?.toLowerCase()) {
      case 'acceptée':
      case 'acceptee': return 'ACCEPTÉE';
      case 'refusée':
      case 'refusee': return 'REFUSÉE';
      case 'en_attente':
      case 'en attente': return 'EN ATTENTE';
      default: return status?.toUpperCase() || '';
    }
  }
}
