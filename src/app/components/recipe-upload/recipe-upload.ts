import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { RecipeService } from '../../services/recipe.service';
import { AuthService } from '../../services/auth.service';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-recipe-upload',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="upload-container">

      <a routerLink="/" class="back-link">← Abbrechen</a>

      <h1>Neues Rezept hochladen</h1>
      <p style="margin-bottom: 20px; color: #666;">Teile dein Lieblingsrezept mit der Culina-Community</p>

      <form [formGroup]="recipeForm" (ngSubmit)="onSubmit()">

        <label class="field-label">Rezeptbild *</label>

        <!--
          NEU: Drag & Drop Events und Klick-Event
          (click)="fileInput.click()" sorgt dafür, dass ein Klick auf die Box das versteckte Input öffnet
        -->
        <div class="upload-area"
             [class.dragging]="isDragging"
             (click)="fileInput.click()"
             (drop)="onDrop($event)"
             (dragover)="onDragOver($event)"
             (dragleave)="onDragLeave($event)">

          <!-- Falls noch kein Bild da ist: Zeige Icon und Text -->
          <div *ngIf="!previewImage">
            <p style="font-size: 2rem; margin: 0;">📤</p>
            <p>Klicke hier oder ziehe ein Bild hierher</p>
            <small>PNG, JPG bis zu 5MB</small>
          </div>

          <!-- Falls ein Bild gewählt wurde: Zeige Vorschau -->
          <img *ngIf="previewImage" [src]="previewImage" class="preview-img">

          <!--
            NEU: Das versteckte Input-Feld für die Datei
            #fileInput ist eine Referenz, damit wir sie vom Div aus klicken können
          -->
          <input
            type="file"
            #fileInput
            class="file-input"
            (change)="onFileSelected($event)"
            accept="image/png, image/jpeg, image/jpg">
        </div>

        <!-- Titel & Zeit -->
        <div class="row">
          <div class="col">
            <label class="field-label">Rezepttitel *</label>
            <input formControlName="title" placeholder="z.B. Spaghetti Carbonara">
          </div>
          <div class="col">
            <label class="field-label">Zubereitungszeit (Min) *</label>
            <input type="number" formControlName="prepTime" placeholder="z.B. 30">
          </div>
        </div>

        <label class="field-label">Schwierigkeitsgrad *</label>
        <select formControlName="difficulty">
          <option value="Einfach">Einfach</option>
          <option value="Mittel">Mittel</option>
          <option value="Schwer">Schwer</option>
        </select>

        <label class="field-label">Beschreibung *</label>
        <textarea formControlName="description" rows="3" placeholder="Beschreibe dein Rezept..."></textarea>

        <h3>Zutaten *</h3>
        <div formArrayName="ingredients">
          <div *ngFor="let ing of ingredients.controls; let i=index" class="dynamic-row">
            <input [formControlName]="i" placeholder="Zutat {{i+1}}" class="ing-input">
            <button type="button" class="btn-remove" (click)="removeIngredient(i)">🗑️</button>
          </div>
        </div>
        <button type="button" class="btn-outline" (click)="addIngredient()">+ Zutat hinzufügen</button>

        <h3>Zubereitungsschritte *</h3>
        <div formArrayName="steps">
          <div *ngFor="let step of steps.controls; let i=index" class="step-row">
            <span class="step-number">{{i+1}}</span>
            <textarea [formControlName]="i" placeholder="Schritt {{i+1}}"></textarea>
            <button type="button" class="btn-remove" (click)="removeStep(i)" style="margin-top: 5px;">🗑️</button>
          </div>
        </div>
        <button type="button" class="btn-outline" (click)="addStep()">+ Schritt hinzufügen</button>

        <div class="actions">
          <button type="button" class="btn-ghost" routerLink="/">Abbrechen</button>
          <button type="submit" class="btn-primary">Rezept veröffentlichen</button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .upload-container { max-width: 800px; margin: 0 auto; padding: 40px 20px; }
    .back-link { display: inline-block; margin-bottom: 20px; color: #333; text-decoration: none; font-weight: 500; cursor: pointer; }
    h1 { color: #ea580c; margin-bottom: 5px; }
    .field-label { display: block; margin-bottom: 5px; font-weight: 500; color: #333; }
    input, select, textarea { width: 100%; padding: 12px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 6px; background: #f9f9f9; font-size: 1rem; font-family: inherit; }
    input:focus, textarea:focus { outline: 1px solid #ea580c; background: white; }

    /* NEU: Styles für Upload Area */
    .upload-area {
      border: 2px dashed #ea580c;
      padding: 30px;
      text-align: center;
      color: #666;
      background: #fffbf7;
      margin-bottom: 25px;
      cursor: pointer;
      border-radius: 8px;
      position: relative;
      transition: background-color 0.2s;
      min-height: 150px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      overflow: hidden;
    }

    .upload-area:hover { background: #fff3e0; }
    .upload-area.dragging { background: #ffe0b2; border-style: solid; } /* Wenn Datei drüber gezogen wird */

    .file-input { display: none; } /* Versteckt das hässliche Standard-Input */

    .preview-img {
      max-height: 300px;
      max-width: 100%;
      object-fit: contain;
      border-radius: 4px;
    }

    .row { display: flex; gap: 20px; }
    .col { flex: 1; }
    .btn-primary { background: #ea580c; color: white; padding: 12px 24px; border: none; border-radius: 4px; font-weight: bold; cursor: pointer; font-size: 1rem; }
    .btn-outline { width: 100%; border: 1px solid #ddd; background: white; padding: 10px; margin-top: 5px; cursor: pointer; border-radius: 4px; color: #ea580c; font-weight: 500; }
    .btn-ghost { background: none; border: 1px solid #ddd; padding: 12px 24px; border-radius: 4px; cursor: pointer; margin-right: 10px; background: white; }
    .step-row { display: flex; gap: 10px; align-items: start; margin-bottom: 10px; }
    .step-number { background: #ea580c; color: white; width: 30px; height: 30px; display: flex; justify-content: center; align-items: center; border-radius: 50%; flex-shrink: 0; font-weight: bold; margin-top: 5px; }
    .dynamic-row { display: flex; gap: 10px; align-items: center; }
    .ing-input { margin-bottom: 10px; }
    .btn-remove { border: none; background: none; cursor: pointer; font-size: 1.2rem; padding: 5px; opacity: 0.6; }
    .actions { margin-top: 30px; display: flex; justify-content: flex-end; }
  `]
})
export class RecipeUploadComponent {
  recipeForm: FormGroup;

  // NEU: Variablen für das Bild
  previewImage: string | null = null;
  isDragging = false;

  constructor(
    private fb: FormBuilder,
    private recipeService: RecipeService,
    private authService: AuthService,
    private router: Router
  ) {
    this.recipeForm = this.fb.group({
      title: ['', Validators.required],
      prepTime: ['', Validators.required],
      difficulty: ['Mittel', Validators.required],
      description: ['', Validators.required],
      ingredients: this.fb.array([this.fb.control('')]),
      steps: this.fb.array([this.fb.control('')])
    });
  }

  get ingredients() { return this.recipeForm.get('ingredients') as FormArray; }
  get steps() { return this.recipeForm.get('steps') as FormArray; }

  addIngredient() { this.ingredients.push(this.fb.control('')); }
  removeIngredient(index: number) { this.ingredients.removeAt(index); }
  addStep() { this.steps.push(this.fb.control('')); }
  removeStep(index: number) { this.steps.removeAt(index); }

  // --- NEUE METHODEN FÜR BILD UPLOAD START ---

  // 1. Wird aufgerufen, wenn man klickt und eine Datei auswählt
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.processFile(file);
    }
  }

  // 2. Drag & Drop Events
  onDragOver(event: DragEvent) {
    event.preventDefault(); // Verhindert, dass der Browser das Bild einfach öffnet
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;

    if (event.dataTransfer && event.dataTransfer.files.length > 0) {
      const file = event.dataTransfer.files[0];
      this.processFile(file);
    }
  }

  // 3. Datei verarbeiten und in Base64 String umwandeln (für localStorage)
  processFile(file: File) {
    if (file.type.match(/image\/*/) == null) {
      alert("Nur Bilder sind erlaubt!");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event: any) => {
      this.previewImage = event.target.result; // Das ist der Base64 String
    };
    reader.readAsDataURL(file);
  }

  // --- NEUE METHODEN ENDE ---

  onSubmit() {
    if (this.recipeForm.invalid) {
      alert('Bitte fülle alle Pflichtfelder aus!');
      return;
    }

    // Prüfen ob Bild da ist
    if (!this.previewImage) {
      alert('Bitte lade ein Bild hoch!');
      return;
    }

    const user = this.authService.currentUser();
    const formVal = this.recipeForm.value;

    const newRecipe: Recipe = {
      id: Date.now().toString(),
      title: formVal.title,
      description: formVal.description,

      // WICHTIG: Hier nutzen wir jetzt das hochgeladene Bild statt des Platzhalters
      image: this.previewImage,

      prepTime: parseInt(formVal.prepTime) || 0,
      difficulty: formVal.difficulty,
      rating: 0,
      ratingCount: 0,
      author: {
        name: user ? user.name : 'Gast',
        avatar: user ? (user.avatar || '') : 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest'
      },
      ingredients: formVal.ingredients
        .filter((ing: string) => ing.trim() !== '')
        .map((ing: string) => ({ name: ing, amount: '' })),
      steps: formVal.steps.filter((step: string) => step.trim() !== ''),
      reviews: []
    };

    this.recipeService.addRecipe(newRecipe);
    this.router.navigate(['/']);
  }
}
