import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RecipeService } from '../../services/recipe.service';
import { Recipe, Review } from '../../models/recipe.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="container" *ngIf="recipe">

      <!-- Back Button -->
      <a routerLink="/" class="back-link">← Zurück zu allen Rezepten</a>

      <!-- 1. Hero Section (Bild & Info) -->
      <div class="hero-section">
        <div class="image-col">
          <img [src]="recipe.image" [alt]="recipe.title">
        </div>
        <div class="info-col">
          <h1 class="title">{{ recipe.title }}</h1>
          <p class="description">{{ recipe.description }}</p>

          <div class="badges">
            <span class="badge difficulty">{{ recipe.difficulty }}</span>
            <span class="meta">🕒 {{ recipe.prepTime }} Min</span>
            <span class="meta star">⭐ {{ recipe.rating }} ({{ recipe.ratingCount }} Bewertungen)</span>
          </div>

          <div class="author-box">
            <img [src]="recipe.author.avatar" alt="Author">
            <div>
              <small>Erstellt von</small>
              <strong>{{ recipe.author.name }}</strong>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. Inhalt (Zutaten & Schritte) -->
      <div class="content-grid">
        <!-- Zutaten Karte -->
        <div class="card ingredients-card">
          <h3>Zutaten</h3>
          <ul class="ingredient-list">
            <li *ngFor="let ing of recipe.ingredients">
              <span class="bullet">•</span>
              <span class="amount" *ngIf="ing.amount">{{ ing.amount }}</span>
              {{ ing.name }}
            </li>
          </ul>
        </div>

        <!-- Zubereitung Karte -->
        <div class="card steps-card">
          <h3>Zubereitung</h3>
          <div class="step-list">
            <div class="step-item" *ngFor="let step of recipe.steps; let i = index">
              <div class="step-number">{{ i + 1 }}</div>
              <p>{{ step }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Bewertungen -->
      <div class="reviews-section">
        <h3>Bewertungen & Kommentare</h3>

        <!-- Bewertungs Formular (Nur wenn eingeloggt) -->
        <div class="review-form card" *ngIf="authService.currentUser(); else loginHint">
          <h4>Rezept bewerten</h4>

          <div class="star-rating-input">
            <span *ngFor="let star of [1,2,3,4,5]"
                  (click)="newRating = star"
                  [class.filled]="star <= newRating">★</span>
          </div>

          <textarea [(ngModel)]="newComment" placeholder="Teile deine Erfahrung mit diesem Rezept..." rows="3"></textarea>

          <button class="btn-primary" (click)="submitReview()">Bewertung abgeben</button>
        </div>

        <ng-template #loginHint>
          <div class="login-hint">Bitte melde dich an, um eine Bewertung abzugeben.</div>
        </ng-template>

        <!-- Liste der Bewertungen -->
        <div class="review-list">
          <div class="review-item" *ngFor="let review of recipe.reviews">
            <img [src]="review.avatar" class="review-avatar">
            <div class="review-content">
              <div class="review-header">
                <strong>{{ review.username }}</strong>
                <div class="stars">
                  <span *ngFor="let s of [1,2,3,4,5]" [class.filled]="s <= review.rating">★</span>
                </div>
                <span class="date">{{ review.date | date:'dd.MM.yyyy' }}</span>
              </div>
              <p>{{ review.comment }}</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  `,
  styles: [`
    .container { max-width: 1000px; margin: 0 auto; padding: 20px; }
    .back-link { display: inline-block; margin-bottom: 20px; color: #333; text-decoration: none; font-weight: 500; }
    .back-link:hover { color: #ea580c; }

    /* Hero */
    .hero-section { display: flex; gap: 40px; margin-bottom: 40px; align-items: center; }
    .image-col { flex: 1; height: 350px; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
    .image-col img { width: 100%; height: 100%; object-fit: cover; }
    .info-col { flex: 1; }
    .title { color: #ea580c; font-size: 2.2rem; margin-bottom: 10px; line-height: 1.2; }
    .description { color: #555; font-size: 1.1rem; line-height: 1.6; margin-bottom: 20px; }
    .badges { display: flex; gap: 20px; align-items: center; margin-bottom: 30px; }
    .badge { padding: 6px 12px; border-radius: 6px; font-weight: bold; }
    .difficulty { background: #f3f4f6; color: #333; }
    .meta { display: flex; align-items: center; font-weight: 500; color: #666; }
    .star { color: #333; }

    .author-box { background: #fffbf7; padding: 15px 25px; border-radius: 12px; display: inline-flex; align-items: center; gap: 15px; }
    .author-box img { width: 40px; height: 40px; border-radius: 50%; }

    /* Content Grid */
    .content-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 30px; margin-bottom: 50px; }
    .card { background: white; padding: 30px; border-radius: 12px; border: 1px solid #eee; box-shadow: 0 4px 10px rgba(0,0,0,0.02); }
    h3 { margin-top: 0; margin-bottom: 20px; font-size: 1.3rem; }

    .ingredient-list { list-style: none; padding: 0; }
    .ingredient-list li { margin-bottom: 12px; display: flex; gap: 10px; font-size: 1.05rem; }
    .bullet { color: #ea580c; font-weight: bold; }
    .amount { font-weight: bold; }

    .step-item { display: flex; gap: 15px; margin-bottom: 20px; }
    .step-number { background: #ea580c; color: white; width: 30px; height: 30px; border-radius: 50%; display: flex; justify-content: center; align-items: center; font-weight: bold; flex-shrink: 0; }

    /* Reviews */
    .review-form { background: #fffbf7; border: none; margin-bottom: 30px; }
    .star-rating-input { font-size: 2rem; color: #ddd; cursor: pointer; margin-bottom: 15px; }
    .star-rating-input .filled { color: #fbbf24; }
    textarea { width: 100%; padding: 15px; border: 1px solid #ddd; border-radius: 8px; margin-bottom: 15px; font-family: inherit; }
    .btn-primary { background: #ea580c; color: white; border: none; padding: 12px 24px; border-radius: 6px; font-weight: bold; cursor: pointer; }

    .review-item { display: flex; gap: 15px; margin-bottom: 25px; border-bottom: 1px solid #eee; padding-bottom: 25px; }
    .review-avatar { width: 40px; height: 40px; border-radius: 50%; background: #eee; }
    .review-header { display: flex; align-items: center; gap: 10px; margin-bottom: 5px; }
    .stars { color: #ddd; font-size: 0.9rem; }
    .stars .filled { color: #fbbf24; }
    .date { color: #999; font-size: 0.85rem; margin-left: auto; }
    .login-hint { padding: 20px; text-align: center; background: #f3f4f6; border-radius: 8px; color: #666; margin-bottom: 20px; }
  `]
})
export class RecipeDetailComponent implements OnInit {
  recipe: Recipe | undefined;

  // Für das Formular
  newRating = 0;
  newComment = '';

  constructor(
    private route: ActivatedRoute,
    private recipeService: RecipeService,
    public authService: AuthService
  ) {}

  ngOnInit() {
    // ID aus der URL lesen (z.B. /recipe/1)
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.recipe = this.recipeService.getRecipeById(id);
    }
  }

  submitReview() {
    if (!this.recipe || this.newRating === 0) return;

    const currentUser = this.authService.currentUser();
    if (!currentUser) return;

    const review: Review = {
      username: currentUser.name,
      avatar: currentUser.avatar || '',
      rating: this.newRating,
      comment: this.newComment,
      date: new Date()
    };

    this.recipeService.addReview(this.recipe.id, review);

    // Rezept neu laden, damit die neuen Stats angezeigt werden
    this.recipe = this.recipeService.getRecipeById(this.recipe.id);

    // Formular resetten
    this.newRating = 0;
    this.newComment = '';
  }
}
