import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { LoginDto } from '../../models/models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h1>GymAI</h1>
        <h2>Welcome Back</h2>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="dto.email" name="email" required placeholder="your@email.com">
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="dto.password" name="password" required placeholder="Enter password">
          </div>
          <button type="submit" class="btn-primary" [disabled]="loading">
            {{ loading ? 'Signing in...' : 'Sign In' }}
          </button>
          <p class="error" *ngIf="error">{{ error }}</p>
        </form>
        <p class="auth-link">Don't have an account? <a routerLink="/register">Register</a></p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); }
    .auth-card { background: white; padding: 2.5rem; border-radius: 16px; width: 100%; max-width: 400px; box-shadow: 0 20px 60px rgba(0,0,0,0.3); }
    h1 { text-align: center; color: #e94560; font-size: 2rem; margin-bottom: 0.5rem; font-weight: 800; }
    h2 { text-align: center; color: #1a1a2e; margin-bottom: 2rem; font-weight: 600; }
    .form-group { margin-bottom: 1.2rem; }
    label { display: block; margin-bottom: 0.4rem; color: #333; font-weight: 500; }
    input { width: 100%; padding: 0.8rem; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem; transition: border-color 0.3s; }
    input:focus { outline: none; border-color: #e94560; }
    .btn-primary { width: 100%; padding: 0.9rem; background: #e94560; color: white; border: none; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background 0.3s; }
    .btn-primary:hover { background: #d63851; }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .error { color: #e94560; text-align: center; margin-top: 1rem; }
    .auth-link { text-align: center; margin-top: 1.5rem; color: #666; }
    .auth-link a { color: #e94560; text-decoration: none; font-weight: 500; }
  `]
})
export class LoginComponent {
  dto: LoginDto = { email: '', password: '' };
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    this.loading = true;
    this.error = '';
    this.auth.login(this.dto).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => {
        this.error = err.error?.title || 'Invalid email or password';
        this.loading = false;
      }
    });
  }
}