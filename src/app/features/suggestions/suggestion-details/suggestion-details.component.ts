import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../Core/Services/suggestion.service';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrl: './suggestion-details.component.css'
})
export class SuggestionDetailsComponent implements OnInit {
  suggestion: Suggestion | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private suggestionService: SuggestionService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.suggestionService.getSuggestionById(id).subscribe({
      next: (data) => this.suggestion = data,
      error: (err) => console.error('Error fetching suggestion:', err)
    });
  }

  backToList(): void {
    this.router.navigate(['/suggestions']);
  }

  updateSuggestion(): void {
    if (this.suggestion) {
      this.router.navigate(['/suggestions/edit', this.suggestion.id]);
    }
  }

  deleteSuggestion(): void {
    if (this.suggestion) {
      this.suggestionService.deleteSuggestion(this.suggestion.id).subscribe({
        next: () => this.router.navigate(['/suggestions']),
        error: (err) => console.error('Error deleting suggestion:', err)
      });
    }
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