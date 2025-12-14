import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { User } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header class="header">
      <div class="logo-container" routerLink="/">
        <div class="logo-icon">👨‍🍳</div>
        <span class="logo-text">Culina</span>
      </div>

      <!-- Eingeloggt -->
      <div class="actions" *ngIf="user; else guestActions">
        <button class="btn-primary" routerLink="/upload">
          <span>📤</span> Rezept hochladen
        </button>

        <div class="profile-container">
          <!-- Avatar Bild (Klick öffnet Menü) -->
          <img [src]="user.avatar" alt="Avatar" class="avatar-img" (click)="toggleMenu()">

          <!-- Das Dropdown Menü -->
          <div class="dropdown-menu" *ngIf="showMenu">
            <p class="menu-title">Profilbild ändern</p>

            <div class="avatar-grid">
              <!-- Liste der verfügbaren Avatare -->
              <img *ngFor="let url of availableAvatars"
                   [src]="url"
                   (click)="selectAvatar(url)"
                   [class.active]="url === user.avatar">
            </div>

            <div class="menu-divider"></div>

            <button class="btn-logout" (click)="onLogout()">
              🚪 Abmelden
            </button>
          </div>

          <!-- Unsichtbarer Hintergrund zum Schließen beim Klick daneben -->
          <div class="backdrop" *ngIf="showMenu" (click)="showMenu = false"></div>
        </div>
      </div>

      <!-- Gast -->
      <ng-template #guestActions>
        <div class="actions">
          <button class="btn-text" (click)="openLogin.emit()">Anmelden</button>
          <button class="btn-outline" (click)="openRegister.emit()">Registrieren</button>
        </div>
      </ng-template>
    </header>
  `,
  styles: [`
    /* ... Alte Styles behalten ... */
    .header { display: flex; justify-content: space-between; align-items: center; padding: 15px 40px; background: white; border-bottom: 1px solid #f0f0f0; position: relative; z-index: 50; }
    .logo-container { display: flex; align-items: center; gap: 10px; cursor: pointer; }
    .logo-icon { background: #ea580c; color: white; padding: 8px; border-radius: 8px; font-size: 1.2rem; }
    .logo-text { font-size: 1.5rem; font-weight: bold; color: #ea580c; }
    .actions { display: flex; align-items: center; gap: 15px; }
    button { cursor: pointer; font-size: 1rem; border-radius: 6px; padding: 10px 20px; font-weight: 500; transition: all 0.2s;}
    .btn-primary { background: #ea580c; color: white; border: none; display: flex; gap: 8px; align-items: center; }
    .btn-text { background: none; border: none; color: #333; font-weight: bold; }
    .btn-outline { background: white; border: 1px solid #ea580c; color: #ea580c; }

    /* NEUE STYLES FÜR DAS MENÜ */
    .profile-container { position: relative; }

    .avatar-img {
      width: 45px; height: 45px; border-radius: 50%; border: 2px solid #fff;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1); cursor: pointer; object-fit: cover;
    }
    .avatar-img:hover { transform: scale(1.05); transition: transform 0.2s; }

    .dropdown-menu {
      position: absolute;
      top: 60px;
      right: 0;
      background: white;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.15);
      width: 280px;
      padding: 20px;
      z-index: 100;
      border: 1px solid #eee;
    }

    .menu-title { margin: 0 0 10px 0; font-weight: bold; color: #555; font-size: 0.9rem; }

    .avatar-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin-bottom: 15px;
    }

    .avatar-grid img {
      width: 100%;
      height: 50px;
      border-radius: 50%;
      cursor: pointer;
      border: 2px solid transparent;
      transition: all 0.2s;
    }

    .avatar-grid img:hover { transform: scale(1.1); }
    .avatar-grid img.active { border-color: #ea580c; transform: scale(1.1); }

    .menu-divider { height: 1px; background: #eee; margin: 10px 0; }

    .btn-logout {
      width: 100%;
      background: #fee2e2;
      color: #ef4444;
      border: none;
      padding: 10px;
      border-radius: 6px;
      font-weight: bold;
      display: flex; justify-content: center; gap: 8px;
    }
    .btn-logout:hover { background: #fecaca; }

    /* Backdrop damit das Menü zugeht wenn man daneben klickt */
    .backdrop { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 90; cursor: default; }
  `]
})
export class HeaderComponent {
  @Input() user: User | null = null;
  @Output() openLogin = new EventEmitter<void>();
  @Output() openRegister = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();
  @Output() avatarChange = new EventEmitter<string>(); // Event für Avatar-Wechsel

  showMenu = false;

  // Ein paar lustige Avatare zur Auswahl (Dicebear API)
  availableAvatars = [
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Mittens',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Jack',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Lilly',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Granny',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Max'
  ];

  toggleMenu() {
    this.showMenu = !this.showMenu;
  }

  selectAvatar(url: string) {
    this.avatarChange.emit(url);
    // Menü nicht schließen, damit man sieht dass es ausgewählt wurde
  }

  onLogout() {
    this.showMenu = false;
    this.logout.emit();
  }
}
