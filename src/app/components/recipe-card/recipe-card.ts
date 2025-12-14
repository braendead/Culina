import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-recipe-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <div class="image-container">
        <img [src]="recipe.image" [alt]="recipe.title">
        <span class="badge">{{ recipe.difficulty }}</span>
      </div>
      <div class="content">
        <h3>{{ recipe.title }}</h3>
        <p class="description">{{ recipe.description }}</p>
        <div class="meta-info">
          <span>🕒 {{ recipe.prepTime }} Min</span>
          <span>⭐ {{ recipe.rating }}</span>
        </div>
        <div class="author">
          <img [src]="recipe.author.avatar" alt="Avatar">
          <span>{{ recipe.author.name }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card { border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); background: white; height: 100%; display: flex; flex-direction: column; }
    .image-container { position: relative; height: 200px; }
    .image-container img { width: 100%; height: 100%; object-fit: cover; }
    .badge { position: absolute; top: 10px; right: 10px; background: white; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 0.8rem; }
    .content { padding: 16px; flex-grow: 1; display: flex; flex-direction: column; }
    .description { color: #666; margin-bottom: auto; }
    .meta-info { display: flex; gap: 15px; color: #666; margin: 10px 0; font-size: 0.9rem; }
    .author { display: flex; align-items: center; gap: 10px; margin-top: 15px; }
    .author img { width: 30px; height: 30px; border-radius: 50%; }
  `]
})
export class RecipeCardComponent {
  @Input({ required: true }) recipe!: Recipe;
}
