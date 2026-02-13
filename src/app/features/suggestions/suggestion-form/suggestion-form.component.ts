import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrls: ['./suggestion-form.component.css']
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
  ) {}

  ngOnInit(): void {
    this.suggestionForm = this.fb.group({
      title: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('^[A-Za-zÀ-ÿ ]+$')
      ]],
      description: ['', [
        Validators.required,
        Validators.minLength(30)
      ]],
      category: ['', Validators.required],

      // readonly (affichés) + inclus à la soumission via getRawValue()
      date: [{ value: new Date(), disabled: true }],
      status: [{ value: 'en_attente', disabled: true }]

    });
  }

  onSubmit(): void {
    if (this.suggestionForm.invalid) return;

    const raw = this.suggestionForm.getRawValue();

    const newSuggestion: Suggestion = {
      id: this.suggestionService.getNextId(),  // auto-incrément
      title: raw.title,
      description: raw.description,
      category: raw.category,
      date: raw.date,                          // date système
      status: raw.status,                      // en attente
      nbLikes: 0                               // non affiché dans le form
    };

    this.suggestionService.addSuggestion(newSuggestion);

    // redirection vers la liste
    this.router.navigate(['/listSuggestion']);
  }

  get f() {
    return this.suggestionForm.controls;
  }
}
