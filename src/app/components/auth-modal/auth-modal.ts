import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // WICHTIG für ngModel
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="modal-backdrop" (click)="close()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <button class="close-btn" (click)="close()">✕</button>

        <div class="icon-header">👨‍🍳</div>

        <h2>{{ isLogin ? 'Willkommen zurück!' : 'Bei Culina registrieren' }}</h2>

        <!-- Fehlermeldung anzeigen -->
        <p *ngIf="errorMessage" class="error-msg">{{ errorMessage }}</p>

        <form (ngSubmit)="onSubmit()">
          <!-- Name nur bei Registrierung -->
          <input *ngIf="!isLogin" type="text" placeholder="Dein Name"
                 class="input-field" [(ngModel)]="name" name="name" required>

          <input type="email" placeholder="E-Mail"
                 class="input-field" [(ngModel)]="email" name="email" required>

          <input type="password" placeholder="Passwort"
                 class="input-field" [(ngModel)]="password" name="password" required>

          <input *ngIf="!isLogin" type="password" placeholder="Passwort bestätigen"
                 class="input-field" [(ngModel)]="confirmPassword" name="confirmPassword">

          <button type="submit" class="btn-primary">
            {{ isLogin ? 'Anmelden' : 'Registrieren' }}
          </button>
        </form>

        <p class="switch-text">
          {{ isLogin ? 'Noch kein Konto?' : 'Bereits registriert?' }}
          <a (click)="toggleMode()">{{ isLogin ? 'Jetzt registrieren' : 'Jetzt anmelden' }}</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); display: flex; justify-content: center; align-items: center; z-index: 1000; }
    .modal-content { background: white; padding: 40px; border-radius: 8px; width: 400px; text-align: center; position: relative; box-shadow: 0 10px 25px rgba(0,0,0,0.2); }
    .icon-header { background: #ea580c; color: white; width: 60px; height: 60px; display: flex; justify-content: center; align-items: center; border-radius: 16px; font-size: 2rem; margin: 0 auto 20px auto; }
    .input-field { width: 100%; padding: 12px; margin-bottom: 12px; border: 1px solid #ddd; border-radius: 6px; background: #f3f4f6; font-size: 1rem; }
    .btn-primary { width: 100%; background: #ea580c; color: white; padding: 12px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; font-size: 1rem; margin-top: 10px; }
    .btn-primary:hover { background: #c2410c; }
    .switch-text { margin-top: 20px; color: #666; }
    .switch-text a { color: #ea580c; cursor: pointer; font-weight: bold; margin-left: 5px; }
    .close-btn { position: absolute; top: 15px; right: 15px; border: none; background: none; font-size: 1.5rem; cursor: pointer; color: #999; }
    .error-msg { color: red; background: #ffe6e6; padding: 10px; border-radius: 4px; font-size: 0.9rem; margin-bottom: 15px; }
  `]
})
export class AuthModalComponent {
  @Input() isLogin = true; // Empfängt den Modus von außen
  @Output() closeEvent = new EventEmitter<void>();

  // Formular Daten
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  errorMessage = '';

  constructor(private authService: AuthService) {}

  toggleMode() {
    this.isLogin = !this.isLogin;
    this.errorMessage = ''; // Fehler resetten
  }

  close() {
    this.closeEvent.emit();
  }

  onSubmit() {
    if (this.isLogin) {
      // Login Logik
      const success = this.authService.login(this.email, this.password);
      if (success) {
        this.close();
      } else {
        this.errorMessage = 'E-Mail oder Passwort falsch!';
      }
    } else {
      // Registrier Logik
      if (this.password !== this.confirmPassword) {
        this.errorMessage = 'Passwörter stimmen nicht überein!';
        return;
      }
      const success = this.authService.register({
        name: this.name,
        email: this.email,
        password: this.password
      });
      if (success) {
        this.close();
      } else {
        this.errorMessage = 'Diese E-Mail wird bereits verwendet.';
      }
    }
  }


}
