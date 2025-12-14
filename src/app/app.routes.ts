import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { RecipeUploadComponent } from './components/recipe-upload/recipe-upload';
import { RecipeDetailComponent } from './components/recipe-detail/recipe-detail'; // Importieren!

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'upload', component: RecipeUploadComponent },
  { path: 'recipe/:id', component: RecipeDetailComponent } // <--- NEU
];
