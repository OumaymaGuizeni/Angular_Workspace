import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/services/suggestion.service';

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

  ngOnInit(): void {
    this.suggestions = this.suggestionService.getSuggestions();
    this.filteredSuggestions = [...this.suggestions];
  }

  onSearch(): void {
    this.filteredSuggestions = this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      s.category.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  onLike(suggestion: Suggestion): void {
    suggestion.nbLikes++;
  }

  onAddToFavorites(suggestion: Suggestion): void {
    if (!this.favorites.find(f => f.id === suggestion.id)) {
      this.favorites.push(suggestion);
    }
  }

  onDetails(id: number): void {
    this.router.navigate(['/suggestions', id]);
  }

  isRefused(status: string): boolean {
    return status === 'refusée' || status === 'refusee' || status === 'refuse';
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'acceptée':
      case 'acceptee':
        return 'bg-success-subtle text-success border-success';
      case 'refusée':
      case 'refusee':
        return 'bg-danger-subtle text-danger border-danger';
      case 'en_attente':
        return 'bg-warning-subtle text-warning-emphasis border-warning';
      default:
        return 'bg-secondary-subtle text-secondary border-secondary';
    }
  }

  getStatusLabel(status: string): string {
    switch (status.toLowerCase()) {
      case 'acceptée':
      case 'acceptee': return 'ACCEPTÉE';
      case 'refusée':
      case 'refusee': return 'REFUSÉE';
      case 'en_attente': return 'EN ATTENTE';
      default: return status.toUpperCase();
    }
  }
}
