import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Suggestion } from '../../models/suggestion';
import { SuggestionService } from '../services/suggestion.service';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrls: ['./suggestion-details.component.css']
})
export class SuggestionDetailsComponent implements OnInit {
  suggestion?: Suggestion;

  constructor(
    private route: ActivatedRoute,
    private suggestionService: SuggestionService
  ) {}

 ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    const id = Number(params.get('id'));

    this.suggestionService.getSuggestionsList().subscribe((list: Suggestion[]) => {
      this.suggestion = list.find((s: Suggestion) => s.id === id);
    });
  });
}
}
