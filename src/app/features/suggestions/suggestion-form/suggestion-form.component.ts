import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrls: ['./suggestion-form.component.css']
})
export class SuggestionFormComponent implements OnInit {

  suggestionForm!: FormGroup;

  // ✅ si editId existe => mode UPDATE
  editId: number | null = null;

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
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // ✅ construire le form (même chose que toi)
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

      date: [{ value: new Date(), disabled: true }],
      status: [{ value: 'en_attente', disabled: true }]
    });

    // ✅ détecter si on est en mode update
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.editId = Number(idParam);

      // ✅ Workshop 5 : pré-remplir le formulaire avec patchValue
      this.suggestionService.getSuggestionById(this.editId).subscribe((data: Suggestion) => {
        this.suggestionForm.patchValue({
          title: data.title,
          description: data.description,
          category: data.category,
          date: new Date(data.date),
          status: data.status
        });
      });
    }
  }

  onSubmit(): void {
    if (this.suggestionForm.invalid) return;

    const raw = this.suggestionForm.getRawValue();

    // ⚠️ nbLikes ne figure pas dans le form => si update, on doit le garder
    if (this.editId !== null) {
      // ✅ MODE UPDATE (PUT)
      this.suggestionService.getSuggestionById(this.editId).subscribe((old: Suggestion) => {
        const updated: Suggestion = {
          id: this.editId!,
          title: raw.title,
          description: raw.description,
          category: raw.category,
          date: raw.date,
          status: raw.status,
          nbLikes: old.nbLikes // garder l'ancien nbLikes
        };

        this.suggestionService.updateSuggestion(this.editId!, updated).subscribe(() => {
          this.router.navigate(['/listSuggestion']);
        });
      });

    } else {
      // ✅ MODE ADD (POST)
      const newSuggestion: Suggestion = {
        id: 0,
        title: raw.title,
        description: raw.description,
        category: raw.category,
        date: raw.date,
        status: raw.status,
        nbLikes: 0
      };

     this.suggestionService.addSuggestion(newSuggestion).subscribe(() => {
  this.router.navigate(['/listSuggestion']);
});
    }
  }

  get f() {
    return this.suggestionForm.controls;
  }
}