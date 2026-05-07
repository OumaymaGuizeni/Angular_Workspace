import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router'; // ✅ Added ActivatedRoute
import { SuggestionService } from '../../../Core/Services/suggestion.service';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent implements OnInit {
  suggestionForm!: FormGroup;
  id!: number; // ✅ Added to store the id from URL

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
    private router: Router,
    private actR: ActivatedRoute // ✅ Added ActivatedRoute
  ) { }

  ngOnInit(): void {
    const today = new Date();
    const formattedDate = today.toLocaleDateString('fr-FR');
    this.suggestionForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5), Validators.pattern('^[A-Z][a-zA-Z]*$')]],
      description: ['', [Validators.required, Validators.minLength(30)]],
      category: ['', [Validators.required]],
      date: [formattedDate],
      status: ['en attente']
    });

    this.id = this.actR.snapshot.params['id'];
    if (this.id) {
      this.suggestionService.getSuggestionById(this.id).subscribe({
        next: (data) => this.suggestionForm.patchValue(data),
        error: (err) => console.error('Error loading suggestion:', err)
      });
    }
  }

  onSubmit(): void {
    if (this.suggestionForm.valid) {
      const [day, month, year] = this.suggestionForm.value.date.split('/');
      const parsedDate = new Date(+year, +month - 1, +day);
      const suggestion: Suggestion = {
        ...this.suggestionForm.value,
        date: parsedDate,
        nbLikes: this.suggestionForm.value.nbLikes ?? 0
      };

      if (this.id) {
        this.suggestionService.updateSuggestion(this.id, suggestion).subscribe({
          next: () => this.router.navigate(['/suggestions']),
          error: (err) => console.error('Error updating suggestion:', err)
        });
      } else {
        this.suggestionService.addSuggestion(suggestion).subscribe({
          next: () => this.router.navigate(['/suggestions']),
          error: (err) => console.error('Error adding suggestion:', err)
        });
      }
    }
  }

  get f() {
    return this.suggestionForm.controls;
  }
}