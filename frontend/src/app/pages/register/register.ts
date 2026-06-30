import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { RegisterDto } from '../../models/models';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h1>GymAI</h1>
        <h2>Create Account</h2>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" [(ngModel)]="dto.fullName" name="fullName" required placeholder="John Doe">
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="dto.email" name="email" required placeholder="your@email.com">
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="dto.password" name="password" required placeholder="Min 6 characters">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Age</label>
              <input type="number" [(ngModel)]="dto.age" name="age" placeholder="25">
            </div>
            <div class="form-group">
              <label>Weight (kg)</label>
              <input type="number" [(ngModel)]="dto.weight" name="weight" placeholder="70">
            </div>
            <div class="form-group">
              <label>Height (cm)</label>
              <input type="number" [(ngModel)]="dto.height" name="height" placeholder="175">
            </div>
          </div>
          <div class="form-group">
            <label>Goal</label>
            <select [(ngModel)]="dto.goal" name="goal">
              <option value="">Select goal</option>
              <option value="lose_weight">Lose Weight</option>
              <option value="gain_muscle">Gain Muscle</option>
              <option value="maintain">Maintain Fitness</option>
              <option value="endurance">Improve Endurance</option>
            </select>
          </div>
          <button type="submit" class="btn-primary" [disabled]="loading">
            {{ loading ? 'Creating...' : 'Create Account' }}
          </button>
          <p class="error" *ngIf="error">{{ error }}</p>
        </form>
        <p class="auth-link">Already have an account? <a routerLink="/login">Sign In</a></p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); }
    .auth-card { background: white; padding: 2.5rem; border-radius: 16px; width: 100%; max-width: 500px; box-shadow: 0 20px 60px rgba(0,0,0,0.3); }
    h1 { text-align: center; color: #e94560; font-size: 2rem; margin-bottom: 0.5rem; font-weight: 800; }
    h2 { text-align: center; color: #1a1a2e; margin-bottom: 2rem; font-weight: 600; }
    .form-group { margin-bottom: 1.2rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; }
    label { display: block; margin-bottom: 0.4rem; color: #333; font-weight: 500; }
    input, select { width: 100%; padding: 0.8rem; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem; transition: border-color 0.3s; box-sizing: border-box; }
    input:focus, select:focus { outline: none; border-color: #e94560; }
    .btn-primary { width: 100%; padding: 0.9rem; background: #e94560; color: white; border: none; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background 0.3s; }
    .btn-primary:hover { background: #d63851; }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .error { color: #e94560; text-align: center; margin-top: 1rem; }
    .auth-link { text-align: center; margin-top: 1.5rem; color: #666; }
    .auth-link a { color: #e94560; text-decoration: none; font-weight: 500; }
  `]
})
export class RegisterComponent {
  dto: RegisterDto = { email: '', password: '', fullName: '' };
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    this.loading = true;
    this.error = '';
    this.auth.register(this.dto).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => {
        if (Array.isArray(err.error)) {
          this.error = err.error.map((e: any) => e.description).join(', ');
        } else {
          this.error = err.error?.title || 'Registration failed';
        }
        this.loading = false;
      }
    });
  }
}