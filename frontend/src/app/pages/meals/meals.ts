import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Meal, CreateMeal } from '../../models/models';

@Component({
  selector: 'app-meals',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Meals</h1>
        <button class="btn-primary" (click)="showForm = !showForm">
          {{ showForm ? 'Cancel' : 'Log Meal' }}
        </button>
      </div>

      <div class="form-card" *ngIf="showForm">
        <h3>New Meal</h3>
        <form (ngSubmit)="onSubmit()">
          <div class="form-row">
            <div class="form-group">
              <label>Meal Type</label>
              <select [(ngModel)]="newMeal.mealType" name="mealType" required>
                <option value="">Select type</option>
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Snack">Snack</option>
              </select>
            </div>
            <div class="form-group">
              <label>Date</label>
              <input type="date" [(ngModel)]="newMeal.date" name="date" required>
            </div>
          </div>
          <div class="form-group">
            <label>Notes</label>
            <textarea [(ngModel)]="newMeal.notes" name="notes" rows="2"></textarea>
          </div>
          
          <h4>Food Items</h4>
          <div class="food-item" *ngFor="let f of newMeal.foodItems; let i = index">
            <input type="text" [(ngModel)]="f.name" [name]="'f_name_'+i" placeholder="Food name" required>
            <input type="number" [(ngModel)]="f.quantity" [name]="'f_qty_'+i" placeholder="Qty" required>
            <input type="number" [(ngModel)]="f.calories" [name]="'f_cal_'+i" placeholder="Cal" required>
            <input type="number" [(ngModel)]="f.protein" [name]="'f_pro_'+i" placeholder="Protein">
            <input type="number" [(ngModel)]="f.carbs" [name]="'f_carb_'+i" placeholder="Carbs">
            <input type="number" [(ngModel)]="f.fat" [name]="'f_fat_'+i" placeholder="Fat">
            <button type="button" class="btn-remove" (click)="removeFood(i)">✕</button>
          </div>
          <button type="button" class="btn-secondary" (click)="addFood()">+ Add Food</button>
          <button type="submit" class="btn-primary" style="margin-top:1rem">Save Meal</button>
        </form>
      </div>

      <div class="meal-card" *ngFor="let m of meals">
        <div class="meal-header">
          <h3>{{ m.mealType }}</h3>
          <span class="date">{{ m.date | date:'mediumDate' }}</span>
        </div>
        <div class="macros">
          <span class="macro">🔥 {{ m.totalCalories }} cal</span>
          <span class="macro">💪 {{ m.totalProtein }}g protein</span>
          <span class="macro">🍚 {{ m.totalCarbs }}g carbs</span>
          <span class="macro">🥑 {{ m.totalFat }}g fat</span>
        </div>
        <div class="foods">
          <div class="food" *ngFor="let f of m.foodItems">
            <span>{{ f.name }} ({{ f.quantity }})</span>
            <span>{{ f.calories }} cal | P:{{ f.protein }} C:{{ f.carbs }} F:{{ f.fat }}</span>
          </div>
        </div>
        <button class="btn-delete" (click)="deleteMeal(m.id)">Delete</button>
      </div>

      <p class="empty" *ngIf="!meals.length && !showForm">No meals logged yet.</p>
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
    input, select, textarea { width: 100%; padding: 0.6rem; border: 2px solid #e0e0e0; border-radius: 6px; box-sizing: border-box; }
    input:focus, select:focus, textarea:focus { outline: none; border-color: #e94560; }
    .food-item { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr auto; gap: 0.3rem; margin-bottom: 0.5rem; align-items: center; }
    .food-item input { padding: 0.4rem; font-size: 0.85rem; }
    .meal-card { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); margin-bottom: 1rem; }
    .meal-header { display: flex; justify-content: space-between; align-items: center; }
    .meal-header h3 { margin: 0; color: #1a1a2e; }
    .date { color: #666; font-size: 0.9rem; }
    .macros { display: flex; gap: 1rem; flex-wrap: wrap; margin: 0.8rem 0; }
    .macro { background: #f8f8f8; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.85rem; }
    .foods { margin-top: 0.5rem; }
    .food { display: flex; justify-content: space-between; padding: 0.3rem 0; border-bottom: 1px solid #f0f0f0; font-size: 0.9rem; color: #666; }
    .empty { text-align: center; color: #666; padding: 3rem; }
  `]
})
export class MealsComponent implements OnInit {
  meals: Meal[] = [];
  showForm = false;
  newMeal: CreateMeal = {
    date: new Date().toISOString().split('T')[0],
    mealType: '',
    notes: '',
    foodItems: [{ name: '', quantity: 1, calories: 0, protein: 0, carbs: 0, fat: 0 }]
  };

  constructor(private api: ApiService) {}

  ngOnInit() { this.loadMeals(); }

  loadMeals() {
    this.api.getMeals().subscribe(m => this.meals = m);
  }

  addFood() {
    this.newMeal.foodItems.push({ name: '', quantity: 1, calories: 0, protein: 0, carbs: 0, fat: 0 });
  }

  removeFood(index: number) {
    this.newMeal.foodItems.splice(index, 1);
  }

  onSubmit() {
    this.api.createMeal(this.newMeal).subscribe(() => {
      this.showForm = false;
      this.newMeal = { date: new Date().toISOString().split('T')[0], mealType: '', notes: '', foodItems: [{ name: '', quantity: 1, calories: 0, protein: 0, carbs: 0, fat: 0 }] };
      this.loadMeals();
    });
  }

  deleteMeal(id: number) {
    if (confirm('Delete this meal?')) {
      this.api.deleteMeal(id).subscribe(() => this.loadMeals());
    }
  }
}