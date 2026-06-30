import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Workout, CreateWorkout, Meal, CreateMeal,
  DashboardStats, ChatMessage
} from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  // Workouts
  getWorkouts(): Observable<Workout[]> {
    return this.http.get<Workout[]>(`${this.baseUrl}/workouts`);
  }

  getWorkout(id: number): Observable<Workout> {
    return this.http.get<Workout>(`${this.baseUrl}/workouts/${id}`);
  }

  createWorkout(dto: CreateWorkout): Observable<Workout> {
    return this.http.post<Workout>(`${this.baseUrl}/workouts`, dto);
  }

  deleteWorkout(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/workouts/${id}`);
  }

  // Meals
  getMeals(): Observable<Meal[]> {
    return this.http.get<Meal[]>(`${this.baseUrl}/meals`);
  }

  getMeal(id: number): Observable<Meal> {
    return this.http.get<Meal>(`${this.baseUrl}/meals/${id}`);
  }

  createMeal(dto: CreateMeal): Observable<Meal> {
    return this.http.post<Meal>(`${this.baseUrl}/meals`, dto);
  }

  deleteMeal(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/meals/${id}`);
  }

  // Dashboard
  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.baseUrl}/dashboard/stats`);
  }

  // AI Chat
  sendChatMessage(prompt: string): Observable<{ response: string; chatId: number }> {
    return this.http.post<{ response: string; chatId: number }>(`${this.baseUrl}/ai/chat`, { prompt });
  }

  getChatHistory(): Observable<ChatMessage[]> {
    return this.http.get<ChatMessage[]>(`${this.baseUrl}/ai/history`);
  }
}