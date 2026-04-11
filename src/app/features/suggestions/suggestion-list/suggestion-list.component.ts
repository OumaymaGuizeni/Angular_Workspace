import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-list',
  templateUrl: './suggestion-list.component.html',
  styleUrl: './suggestion-list.component.css'
})
export class SuggestionListComponent implements OnInit {
  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: 'Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l\'équipe.',
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptée',
      nbLikes: 12
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusée',
      nbLikes: 0
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: 'Mise en place d\'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.',
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusée',
      nbLikes: 0
    },
    {
      id: 4,
      title: 'Moderniser l\'interface utilisateur',
      description: 'Refonte complète de l\'interface utilisateur pour une meilleure expérience utilisateur.',
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 0
    }
  ];

  filteredSuggestions: Suggestion[] = [];
  searchTerm: string = '';
  favorites: Suggestion[] = [];

  constructor(private router: Router) { }

  ngOnInit(): void {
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
