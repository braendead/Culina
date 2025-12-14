import { Injectable, signal } from '@angular/core';
import { Recipe, Review } from '../models/recipe.model';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private storageKey = 'culina_recipes';

  // Signal, damit sich die UI automatisch aktualisiert
  recipes = signal<Recipe[]>([]);

  constructor() {
    this.loadRecipes();
  }

  private loadRecipes() {
    const data = localStorage.getItem(this.storageKey);
    if (data) {
      this.recipes.set(JSON.parse(data));
    } else {
      // Start-Daten (Falls App zum ersten Mal geöffnet wird)
      this.recipes.set(this.getDummyRecipes());
      this.saveRecipes();
    }
  }

  private saveRecipes() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.recipes()));
  }

  // Ein einzelnes Rezept per ID holen
  getRecipeById(id: string): Recipe | undefined {
    return this.recipes().find(r => r.id === id);
  }

  // Neues Rezept hinzufügen (vom Upload)
  addRecipe(recipe: Recipe) {
    const currentRecipes = this.recipes();
    this.recipes.set([recipe, ...currentRecipes]); // Neues Rezept nach oben
    this.saveRecipes();
  }

  // Bewertung hinzufügen
  addReview(recipeId: string, review: Review) {
    const allRecipes = this.recipes();
    const recipeIndex = allRecipes.findIndex(r => r.id === recipeId);

    if (recipeIndex !== -1) {
      const recipe = allRecipes[recipeIndex];

      // Bewertung hinzufügen
      if (!recipe.reviews) recipe.reviews = [];
      recipe.reviews.unshift(review); // Neueste nach oben

      // Durchschnitt neu berechnen
      const totalStars = recipe.reviews.reduce((acc, r) => acc + r.rating, 0);
      recipe.rating = parseFloat((totalStars / recipe.reviews.length).toFixed(1));
      recipe.ratingCount = recipe.reviews.length;

      // Update im Array und Speichern
      allRecipes[recipeIndex] = recipe;
      this.recipes.set([...allRecipes]);
      this.saveRecipes();
    }
  }

  // Dummy Daten für den Erststart
  private getDummyRecipes(): Recipe[] {
    return [
      {
        id: '1',
        title: 'Klassische Pasta Carbonara',
        description: 'Cremige italienische Pasta mit Speck, Ei und Parmesan - ein zeitloser Klassiker!',
        image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800',
        prepTime: 25,
        difficulty: 'Mittel',
        rating: 4.5,
        ratingCount: 2,
        ingredients: [
          { amount: '400g', name: 'Spaghetti' },
          { amount: '200g', name: 'Guanciale oder Speck' },
          { amount: '4', name: 'Eigelb' },
          { amount: '100g', name: 'Pecorino Romano' },
          { name: 'Schwarzer Pfeffer' },
          { name: 'Salz' }
        ],
        steps: [
          'Pasta in Salzwasser al dente kochen',
          'Speck in Würfel schneiden und knusprig braten',
          'Eigelb mit geriebenem Käse vermischen',
          'Pasta mit Speck und Ei-Käse-Mischung vermengen (Herd aus!)',
          'Mit Pfeffer würzen und servieren'
        ],
        author: { name: 'Anna Schmidt', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anna' },
        reviews: [
          { username: 'Thomas Müller', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tom', rating: 5, comment: 'Absolut perfekt! Genau wie in Italien.', date: new Date() },
          { username: 'Lisa', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa', rating: 4, comment: 'Sehr lecker, aber Vorsicht mit dem Salz.', date: new Date() }
        ]
      },
      // ... hier könntest du deine anderen 2 Dummy Rezepte einfügen ...
    ];
  }
}
