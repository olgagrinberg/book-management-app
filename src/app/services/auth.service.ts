import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User, AuthResponse } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticatedSignal = signal<boolean>(false);
  private currentUserSignal = signal<User | null>(null);

  // Mock users for demo
  private mockUsers: User[] = [
    { username: 'admin', password: 'admin123' },
    { username: 'user', password: 'user123' }
  ];

  constructor(private router: Router) {
    this.checkAuthStatus();
  }

  get isAuthenticated() {
    return this.isAuthenticatedSignal.asReadonly();
  }

  get currentUser() {
    return this.currentUserSignal.asReadonly();
  }

  login(username: string, password: string): AuthResponse {
    const user = this.mockUsers.find(u =>
      u.username === username && u.password === password
    );

    if (user) {
      this.isAuthenticatedSignal.set(true);
      this.currentUserSignal.set(user);
      sessionStorage.setItem('auth', 'true');
      sessionStorage.setItem('user', JSON.stringify(user));
      return { success: true, user };
    }

    return { success: false, message: 'Invalid credentials' };
  }

  logout(): void {
    this.isAuthenticatedSignal.set(false);
    this.currentUserSignal.set(null);
    sessionStorage.removeItem('auth');
    sessionStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  private checkAuthStatus(): void {
    const auth = sessionStorage.getItem('auth');
    const userStr = sessionStorage.getItem('user');

    if (auth === 'true' && userStr) {
      this.isAuthenticatedSignal.set(true);
      this.currentUserSignal.set(JSON.parse(userStr));
    }
  }
}
