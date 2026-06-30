import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Workout, CreateWorkout, CreateExercise } from '../../models/models';

@Component({
  selector: 'app-workouts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Workouts</h1>
        <button class="btn-primary" (click)="showForm = !showForm">
          {{ showForm ? 'Cancel' : 'Log Workout' }}
        </button>
      </div>

      <div class="form-card" *ngIf="showForm">
        <h3>New Workout</h3>
        <form (ngSubmit)="onSubmit()">
          <div class="form-row">
            <div class="form-group">
              <label>Workout Name</label>
              <input type="text" [(ngModel)]="newWorkout.name" name="name" required placeholder="Push Day">
            </div>
            <div class="form-group">
              <label>Duration (min)</label>
              <input type="number" [(ngModel)]="newWorkout.durationMinutes" name="duration" required>
            </div>
          </div>
          <div class="form-group">
            <label>Notes</label>
            <textarea [(ngModel)]="newWorkout.notes" name="notes" rows="2"></textarea>
          </div>
          
          <h4>Exercises</h4>
          <div class="exercise-item" *ngFor="let ex of newWorkout.exercises; let i = index">
            <input type="text" [(ngModel)]="ex.name" [name]="'ex_name_'+i" placeholder="Exercise name" required>
            <input type="number" [(ngModel)]="ex.sets" [name]="'ex_sets_'+i" placeholder="Sets" required>
            <input type="number" [(ngModel)]="ex.reps" [name]="'ex_reps_'+i" placeholder="Reps" required>
            <input type="number" [(ngModel)]="ex.weight" [name]="'ex_weight_'+i" placeholder="Weight" required>
            <button type="button" class="btn-remove" (click)="removeExercise(i)">✕</button>
          </div>
          <button type="button" class="btn-secondary" (click)="addExercise()">+ Add Exercise</button>
          <button type="submit" class="btn-primary" style="margin-top:1rem">Save Workout</button>
        </form>
      </div>

      <div class="workout-card" *ngFor="let w of workouts">
        <div class="workout-header">
          <h3>{{ w.name }}</h3>
          <span class="date">{{ w.date | date:'mediumDate' }}</span>
        </div>
        <p class="duration">{{ w.durationMinutes }} minutes</p>
        <p class="notes" *ngIf="w.notes">{{ w.notes }}</p>
        <div class="exercises">
          <div class="exercise" *ngFor="let e of w.exercises">
            <span class="ex-name">{{ e.name }}</span>
            <span class="ex-detail">{{ e.sets }}×{{ e.reps }} @ {{ e.weight }}kg</span>
          </div>
        </div>
        <button class="btn-delete" (click)="deleteWorkout(w.id)">Delete</button>
      </div>

      <p class="empty" *ngIf="!workouts.length && !showForm">No workouts logged yet.</p>
    </div>
  `,
  styles: [`
    .page { max-width: 1200px; margin: 0 auto; padding: 2rem; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    h1 { color: #1a1a2e; margin: 0; }
    .btn-primary { background: #e94560; color: white; border: none; padding: 0.7rem 1.5rem; border-radius: 8px; cursor: pointer; font-weight: 600; }
    .btn-secondary { background: #eee; color: #333; border: none; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer; }
    .btn-remove { background: #ff4444; color: white; border: none; border-radius: 50%; width: 30px; height: 30px; cursor: pointer; }
    .btn-delete { background: transparent; color: #e94560; border: 1px solid #e94560; padding: 0.3rem 0.8rem; border-radius: 6px; cursor: pointer; margin-top: 0.5rem; font-size: 0.9rem; }
    .form-card { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); margin-bottom: 2rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-group { margin-bottom: 1rem; }
    label { display: block; margin-bottom: 0.3rem; color: #333; font-weight: 500; }
    input, textarea { width: 100%; padding: 0.6rem; border: 2px solid #e0e0e0; border-radius: 6px; box-sizing: border-box; }
    input:focus, textarea:focus { outline: none; border-color: #e94560; }
    .exercise-item { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr auto; gap: 0.5rem; margin-bottom: 0.5rem; align-items: center; }
    .workout-card { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); margin-bottom: 1rem; }
    .workout-header { display: flex; justify-content: space-between; align-items: center; }
    .workout-header h3 { margin: 0; color: #1a1a2e; }
    .date { color: #666; font-size: 0.9rem; }
    .duration { color: #e94560; font-weight: 500; margin: 0.5rem 0; }
    .notes { color: #666; font-style: italic; }
    .exercises { margin-top: 1rem; }
    .exercise { display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid #f0f0f0; }
    .ex-name { font-weight: 500; }
    .ex-detail { color: #666; }
    .empty { text-align: center; color: #666; padding: 3rem; }
  `]
})
export class WorkoutsComponent implements OnInit {
  workouts: Workout[] = [];
  showForm = false;
  newWorkout: CreateWorkout = {
    name: '', date: new Date().toISOString(), notes: '', durationMinutes: 30,
    exercises: [{ name: '', sets: 3, reps: 10, weight: 0 }]
  };

  constructor(private api: ApiService) {}

  ngOnInit() { this.loadWorkouts(); }

  loadWorkouts() {
    this.api.getWorkouts().subscribe(w => this.workouts = w);
  }

  addExercise() {
    this.newWorkout.exercises.push({ name: '', sets: 3, reps: 10, weight: 0 });
  }

  removeExercise(index: number) {
    this.newWorkout.exercises.splice(index, 1);
  }

  onSubmit() {
    this.api.createWorkout(this.newWorkout).subscribe(() => {
      this.showForm = false;
      this.newWorkout = { name: '', date: new Date().toISOString(), notes: '', durationMinutes: 30, exercises: [{ name: '', sets: 3, reps: 10, weight: 0 }] };
      this.loadWorkouts();
    });
  }

  deleteWorkout(id: number) {
    if (confirm('Delete this workout?')) {
      this.api.deleteWorkout(id).subscribe(() => this.loadWorkouts());
    }
  }
}