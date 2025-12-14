import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header';
import { AuthModalComponent } from './components/auth-modal/auth-modal';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, HeaderComponent, AuthModalComponent],
  template: `
    <app-header
      [user]="authService.currentUser()"
      (openLogin)="openModal(true)"
      (openRegister)="openModal(false)"
      (logout)="authService.logout()"
      (avatarChange)="authService.updateAvatar($event)"> <!-- HIER NEU -->
    </app-header>

    <main>
      <router-outlet></router-outlet>
    </main>

    <app-auth-modal
      *ngIf="showModal"
      [isLogin]="isLoginMode"
      (closeEvent)="showModal = false">
    </app-auth-modal>
  `,
  styles: [`
    main { min-height: 100vh; background-color: #fffbf7; padding-bottom: 40px; }
  `]
})
export class AppComponent {
  showModal = false;
  isLoginMode = true;

  constructor(public authService: AuthService) {}

  openModal(isLogin: boolean) {
    this.isLoginMode = isLogin;
    this.showModal = true;
  }
}
