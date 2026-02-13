import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './core/header/header.component';
import { FooterComponent } from './core/footer/footer.component';
import { ListSuggestionComponent } from './core/list-suggestion/list-suggestion.component';
import { HomeComponent } from './core/home/home.component';
import { NotfoundComponent } from './core/notfound/notfound.component';
import { SuggestionsModule } from './features/suggestions/suggestions.module';

import { SuggestionDetailsComponent } from './core/suggestion-details/suggestion-details.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    ListSuggestionComponent,
    HomeComponent,
    NotfoundComponent,
    SuggestionDetailsComponent
  ],
  imports: [
  BrowserModule,
  AppRoutingModule,
  FormsModule,
  SuggestionsModule
],

  providers: [],
  bootstrap: [AppComponent]
  
})
export class AppModule { }
