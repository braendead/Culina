import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RecipeCardComponent } from '../recipe-card/recipe-card';
import { RecipeService } from '../../services/recipe.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RecipeCardComponent, RouterLink],
  template: `
    <!-- 1. Der Hero-Bereich (War vorher ausgeblendet) -->
    <div class="hero">
      <h1>Entdecke köstliche Rezepte</h1>
      <p>Teile deine Lieblingsrezepte mit der Community und entdecke neue kulinarische Kreationen</p>
    </div>

    <!-- 2. Das Raster für die Rezepte -->
    <div class="recipe-grid">
      <!-- Wir loopen durch die Rezepte aus dem Service -->
      <a *ngFor="let recipe of recipeService.recipes()"
         [routerLink]="['/recipe', recipe.id]"
         class="card-link">

         <app-recipe-card [recipe]="recipe"></app-recipe-card>

      </a>
    </div>
  `,
  styles: [`
    .hero { text-align: center; padding: 60px 20px; background-color: #fffbf7; margin-bottom: 40px; }
    .hero h1 { color: #ea580c; font-size: 2.5rem; margin-bottom: 10px; }
    .hero p { color: #555; font-size: 1.2rem; max-width: 600px; margin: 0 auto; }

    .recipe-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 30px;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px 60px 20px;
    }

    /* Damit der Link um die Karte herum das Design nicht kaputt macht */
    .card-link { text-decoration: none; color: inherit; display: block; height: 100%; }
  `]
})
export class HomeComponent {
  constructor(public recipeService: RecipeService) {}
}
