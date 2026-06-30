import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { DashboardStats } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard">
      <h1>Dashboard</h1>
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">💪</div>
          <div class="stat-value">{{ stats?.totalWorkouts || 0 }}</div>
          <div class="stat-label">Total Workouts</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">📅</div>
          <div class="stat-value">{{ stats?.weeklyWorkouts || 0 }}</div>
          <div class="stat-label">This Week</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🍽️</div>
          <div class="stat-value">{{ stats?.totalMeals || 0 }}</div>
          <div class="stat-label">Meals Logged</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🔥</div>
          <div class="stat-value">{{ (stats?.weeklyCalories || 0).toLocaleString() }}</div>
          <div class="stat-label">Weekly Calories</div>
        </div>
      </div>

      <div class="section">
        <div class="section-header">
          <h2>Recent Workouts</h2>
          <a routerLink="/workouts" class="btn-link">View All</a>
        </div>
        <div class="workout-list" *ngIf="stats?.recentWorkouts?.length">
          <div class="workout-item" *ngFor="let w of stats?.recentWorkouts">
            <div class="workout-info">
              <strong>{{ w.name }}</strong>
              <span>{{ w.date | date:'mediumDate' }} - {{ w.durationMinutes }} min</span>
            </div>
            <span class="badge">{{ w.exerciseCount }} exercises</span>
          </div>
        </div>
        <p class="empty" *ngIf="!stats?.recentWorkouts?.length">
          No workouts yet. <a routerLink="/workouts">Start your first workout!</a>
        </p>
      </div>

      <div class="quick-actions">
        <a routerLink="/workouts" class="action-card">
          <span class="action-icon">🏋️</span>
          <span>Log Workout</span>
        </a>
        <a routerLink="/meals" class="action-card">
          <span class="action-icon">🥗</span>
          <span>Log Meal</span>
        </a>
        <a routerLink="/ai-chat" class="action-card">
          <span class="action-icon">🤖</span>
          <span>Ask AI Coach</span>
        </a>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { max-width: 1200px; margin: 0 auto; padding: 2rem; }
    h1 { color: #1a1a2e; margin-bottom: 2rem; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
    .stat-card { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); text-align: center; }
    .stat-icon { font-size: 2rem; margin-bottom: 0.5rem; }
    .stat-value { font-size: 2rem; font-weight: 700; color: #1a1a2e; }
    .stat-label { color: #666; margin-top: 0.3rem; }
    .section { background: white; border-radius: 12px; padding: 1.5rem; box-shadow: 0 2px 10px rgba(0,0,0,0.08); margin-bottom: 2rem; }
    .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
    .section-header h2 { margin: 0; color: #1a1a2e; }
    .btn-link { color: #e94560; text-decoration: none; font-weight: 500; }
    .workout-item { display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; border-bottom: 1px solid #eee; }
    .workout-item:last-child { border-bottom: none; }
    .workout-info { display: flex; flex-direction: column; }
    .workout-info strong { color: #1a1a2e; }
    .workout-info span { color: #666; font-size: 0.9rem; }
    .badge { background: #e94560; color: white; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.8rem; }
    .empty { color: #666; text-align: center; padding: 2rem; }
    .empty a { color: #e94560; }
    .quick-actions { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; }
    .action-card { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); text-align: center; text-decoration: none; color: #1a1a2e; font-weight: 500; transition: transform 0.2s; }
    .action-card:hover { transform: translateY(-2px); }
    .action-icon { display: block; font-size: 2rem; margin-bottom: 0.5rem; }
  `]
})
export class DashboardComponent implements OnInit {
  stats?: DashboardStats;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getDashboardStats().subscribe(s => this.stats = s);
  }
}