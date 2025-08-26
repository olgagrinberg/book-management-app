import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light">
      <div class="row w-100">
        <div class="col-md-6 col-lg-4 mx-auto">
          <div class="card shadow">
            <div class="card-body p-5">
              <h2 class="text-center mb-4">Book Management</h2>
              <form (ngSubmit)="onLogin()" #loginForm="ngForm">
                <div class="mb-3">
                  <label for="username" class="form-label">Username</label>
                  <input
                    type="text"
                    class="form-control"
                    id="username"
                    name="username"
                    [(ngModel)]="username"
                    required>
                </div>
                <div class="mb-3">
                  <label for="password" class="form-label">Password</label>
                  <input
                    type="password"
                    class="form-control"
                    id="password"
                    name="password"
                    [(ngModel)]="password"
                    required>
                </div>
                @if (errorMessage()) {
                  <div class="alert alert-danger">{{ errorMessage() }}</div>
                }
                <button
                  type="submit"
                  class="btn btn-primary w-100"
                  [disabled]="!loginForm.form.valid || loading()">
                  @if (loading()) {
                    <span class="spinner-border spinner-border-sm me-2"></span>
                  }
                  Login
                </button>
              </form>
              <div class="mt-3 text-muted small">
                <strong>Demo Credentials:</strong><br>
                admin / admin123<br>
                user / user123
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  loading = signal(false);
  errorMessage = signal('');

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    // Simulate API delay
    setTimeout(() => {
      const result = this.authService.login(this.username, this.password);

      if (result.success) {
        this.router.navigate(['/books']);
      } else {
        this.errorMessage.set(result.message || 'Login failed');
      }

      this.loading.set(false);
    }, 1000);
  }
}
