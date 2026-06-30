import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AsyncPipe],
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <a class="nav-brand" routerLink="/dashboard">GymAI</a>
        <div class="nav-links">
          <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
          <a routerLink="/workouts" routerLinkActive="active">Workouts</a>
          <a routerLink="/meals" routerLinkActive="active">Meals</a>
          <a routerLink="/ai-chat" routerLinkActive="active">AI Coach</a>
        </div>
        <div class="nav-user">
          <span>{{ (auth.currentUser$ | async)?.fullName }}</span>
          <button (click)="auth.logout()" class="btn-logout">Logout</button>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar { background: #1a1a2e; padding: 0 2rem; position: sticky; top: 0; z-index: 100; }
    .nav-container { display: flex; align-items: center; justify-content: space-between; max-width: 1200px; margin: 0 auto; height: 60px; }
    .nav-brand { color: #e94560; font-size: 1.5rem; font-weight: 800; text-decoration: none; }
    .nav-links { display: flex; gap: 1.5rem; }
    .nav-links a { color: #ccc; text-decoration: none; font-weight: 500; transition: color 0.3s; padding: 0.5rem 0; }
    .nav-links a:hover, .nav-links a.active { color: #e94560; }
    .nav-user { display: flex; align-items: center; gap: 1rem; }
    .nav-user span { color: #ccc; }
    .btn-logout { background: transparent; color: #e94560; border: 1px solid #e94560; padding: 0.4rem 1rem; border-radius: 6px; cursor: pointer; font-weight: 500; transition: all 0.3s; }
    .btn-logout:hover { background: #e94560; color: white; }
  `]
})
export class NavbarComponent {
  constructor(public auth: AuthService) {}
}