import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // <--- Hier importieren wir die Komponente aus deiner 'app.ts'

bootstrapApplication(AppComponent, appConfig) // <--- Hier nutzen wir 'AppComponent' statt 'App'
  .catch((err) => console.error(err));
