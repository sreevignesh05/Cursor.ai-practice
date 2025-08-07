export interface NutritionInfo {
  calories: number;
  protein: number; // grams
  carbs: number; // grams
  fat: number; // grams
  fiber: number; // grams
  sugar: number; // grams
  sodium: number; // mg
  potassium: number; // mg
  calcium: number; // mg
  iron: number; // mg
  vitaminC: number; // mg
  vitaminA: number; // mcg
  vitaminD: number; // mcg
  vitaminE: number; // mg
  vitaminK: number; // mcg
  folate: number; // mcg
  vitaminB12: number; // mcg
  magnesium: number; // mg
  phosphorus: number; // mg
  zinc: number; // mg
}

export interface FoodItem {
  id: string;
  name: string;
  brand?: string;
  category: string;
  nutritionPer100g: NutritionInfo;
  commonServingSizes: ServingSize[];
  image?: string;
}

export interface ServingSize {
  name: string;
  grams: number;
}

export interface FoodEntry {
  id: string;
  foodItem: FoodItem;
  servingSize: ServingSize;
  quantity: number;
  timestamp: Date;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export interface DailyGoals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
}

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number; // cm
  weight: number; // kg
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  goal: 'lose_weight' | 'maintain_weight' | 'gain_weight';
  dailyGoals: DailyGoals;
}

export interface DayEntry {
  date: string; // YYYY-MM-DD
  foods: FoodEntry[];
  totalNutrition: NutritionInfo;
}