// src/app/services/auth.service.ts
import { Injectable, signal } from '@angular/core';

export interface User {
  name: string;
  email: string;
  password?: string; // In echt niemals Passwörter so speichern! Nur für diese Übung.
  avatar?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private usersKey = 'culina_users';
  private currentUserKey = 'culina_current_user';

  // Wir nutzen Signals für modernes State Management in Angular
  currentUser = signal<User | null>(null);

  constructor() {
    this.loadUserFromStorage();
  }

  // Prüfen ob User beim Start schon eingeloggt war
  private loadUserFromStorage() {
    const storedUser = localStorage.getItem(this.currentUserKey);
    if (storedUser) {
      this.currentUser.set(JSON.parse(storedUser));
    }
  }

  // Registrieren
  register(user: User): boolean {
    const users = this.getUsers();
    if (users.find(u => u.email === user.email)) {
      return false; // User existiert schon
    }

    // Zufälligen Avatar zuweisen, wenn keiner da ist
    if (!user.avatar) {
      user.avatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`;
    }

    users.push(user);
    localStorage.setItem(this.usersKey, JSON.stringify(users));
    this.login(user.email, user.password || '');
    return true;
  }

  // Einloggen
  login(email: string, pass: string): boolean {
    const users = this.getUsers();
    const foundUser = users.find(u => u.email === email && u.password === pass);

    if (foundUser) {
      this.currentUser.set(foundUser);
      localStorage.setItem(this.currentUserKey, JSON.stringify(foundUser));
      return true;
    }
    return false;
  }

  // Ausloggen
  logout() {
    this.currentUser.set(null);
    localStorage.removeItem(this.currentUserKey);
  }

  // Hilfsfunktion: Alle User laden
  private getUsers(): User[] {
    const usersJson = localStorage.getItem(this.usersKey);
    return usersJson ? JSON.parse(usersJson) : [];
  }

  updateAvatar(newAvatarUrl: string) {
    const current = this.currentUser();

    if (current) {
      // 1. Lokales Signal updaten
      const updatedUser = { ...current, avatar: newAvatarUrl };
      this.currentUser.set(updatedUser);

      // 2. Im "Current User" Speicher updaten
      localStorage.setItem(this.currentUserKey, JSON.stringify(updatedUser));

      // 3. In der großen User-Liste updaten (damit es beim nächsten Login auch noch da ist)
      const allUsers = this.getUsers();
      const index = allUsers.findIndex(u => u.email === current.email);
      if (index !== -1) {
        allUsers[index].avatar = newAvatarUrl;
        localStorage.setItem(this.usersKey, JSON.stringify(allUsers));
      }
    }
  }


}
