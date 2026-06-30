export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  email: string;
  password: string;
  fullName: string;
  age?: number;
  weight?: number;
  height?: number;
  goal?: string;
}

export interface AuthResponse {
  token: string;
  userId: string;
  email: string;
  fullName: string;
}

export interface UserProfile {
  id: string;
  fullName?: string;
  email?: string;
  age?: number;
  weight?: number;
  height?: number;
  goal?: string;
}

export interface Workout {
  id: number;
  name: string;
  date: string;
  notes?: string;
  durationMinutes: number;
  exercises: Exercise[];
}

export interface Exercise {
  id: number;
  name: string;
  sets: number;
  reps: number;
  weight: number;
}

export interface CreateWorkout {
  name: string;
  date: string;
  notes?: string;
  durationMinutes: number;
  exercises: CreateExercise[];
}

export interface CreateExercise {
  name: string;
  sets: number;
  reps: number;
  weight: number;
}

export interface Meal {
  id: number;
  date: string;
  mealType: string;
  notes?: string;
  foodItems: FoodItem[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export interface FoodItem {
  id: number;
  name: string;
  quantity: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface CreateMeal {
  date: string;
  mealType: string;
  notes?: string;
  foodItems: CreateFoodItem[];
}

export interface CreateFoodItem {
  name: string;
  quantity: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface DashboardStats {
  totalWorkouts: number;
  weeklyWorkouts: number;
  totalMeals: number;
  weeklyCalories: number;
  recentWorkouts: RecentWorkout[];
}

export interface RecentWorkout {
  id: number;
  name: string;
  date: string;
  durationMinutes: number;
  exerciseCount: number;
}

export interface ChatMessage {
  id?: number;
  prompt: string;
  response: string;
  createdAt?: string;
}