import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SuggestionService } from '../../../core/services/suggestion.service';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent implements OnInit {
  suggestionForm!: FormGroup;
  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  constructor(
    private fb: FormBuilder,
    private suggestionService: SuggestionService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const today = new Date();
    const formattedDate = today.toLocaleDateString('fr-FR'); // Produces DD/MM/YYYY
    this.suggestionForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5), Validators.pattern('^[A-Z][a-zA-Z]*$')]],
      description: ['', [Validators.required, Validators.minLength(30)]],
      category: ['', [Validators.required]],
      date: [formattedDate],
      status: ['en attente']
    });
  }

  onSubmit(): void {
    if (this.suggestionForm.valid) {
      // Parse the DD/MM/YYYY date back to a Date object if needed
      const [day, month, year] = this.suggestionForm.value.date.split('/');
      const parsedDate = new Date(+year, +month - 1, +day);

      const newSuggestion: Suggestion = {
        ...this.suggestionForm.value,
        date: parsedDate,
        nbLikes: 0
      };
      this.suggestionService.addSuggestion(newSuggestion);
      this.router.navigate(['/suggestions']);
    }
  }

  get f() {
    return this.suggestionForm.controls;
  }
}
