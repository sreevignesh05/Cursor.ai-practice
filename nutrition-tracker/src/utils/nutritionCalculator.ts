import { NutritionInfo, FoodEntry, ServingSize, UserProfile, DailyGoals } from '../types';

export const calculateNutritionForServing = (
  nutritionPer100g: NutritionInfo,
  servingSize: ServingSize,
  quantity: number
): NutritionInfo => {
  const multiplier = (servingSize.grams * quantity) / 100;
  
  return {
    calories: Math.round(nutritionPer100g.calories * multiplier),
    protein: Number((nutritionPer100g.protein * multiplier).toFixed(1)),
    carbs: Number((nutritionPer100g.carbs * multiplier).toFixed(1)),
    fat: Number((nutritionPer100g.fat * multiplier).toFixed(1)),
    fiber: Number((nutritionPer100g.fiber * multiplier).toFixed(1)),
    sugar: Number((nutritionPer100g.sugar * multiplier).toFixed(1)),
    sodium: Number((nutritionPer100g.sodium * multiplier).toFixed(1)),
    potassium: Number((nutritionPer100g.potassium * multiplier).toFixed(1)),
    calcium: Number((nutritionPer100g.calcium * multiplier).toFixed(1)),
    iron: Number((nutritionPer100g.iron * multiplier).toFixed(2)),
    vitaminC: Number((nutritionPer100g.vitaminC * multiplier).toFixed(1)),
    vitaminA: Number((nutritionPer100g.vitaminA * multiplier).toFixed(1)),
    vitaminD: Number((nutritionPer100g.vitaminD * multiplier).toFixed(1)),
    vitaminE: Number((nutritionPer100g.vitaminE * multiplier).toFixed(2)),
    vitaminK: Number((nutritionPer100g.vitaminK * multiplier).toFixed(1)),
    folate: Number((nutritionPer100g.folate * multiplier).toFixed(1)),
    vitaminB12: Number((nutritionPer100g.vitaminB12 * multiplier).toFixed(2)),
    magnesium: Number((nutritionPer100g.magnesium * multiplier).toFixed(1)),
    phosphorus: Number((nutritionPer100g.phosphorus * multiplier).toFixed(1)),
    zinc: Number((nutritionPer100g.zinc * multiplier).toFixed(2))
  };
};

export const sumNutrition = (nutritionValues: NutritionInfo[]): NutritionInfo => {
  const sum = nutritionValues.reduce((acc, nutrition) => ({
    calories: acc.calories + nutrition.calories,
    protein: acc.protein + nutrition.protein,
    carbs: acc.carbs + nutrition.carbs,
    fat: acc.fat + nutrition.fat,
    fiber: acc.fiber + nutrition.fiber,
    sugar: acc.sugar + nutrition.sugar,
    sodium: acc.sodium + nutrition.sodium,
    potassium: acc.potassium + nutrition.potassium,
    calcium: acc.calcium + nutrition.calcium,
    iron: acc.iron + nutrition.iron,
    vitaminC: acc.vitaminC + nutrition.vitaminC,
    vitaminA: acc.vitaminA + nutrition.vitaminA,
    vitaminD: acc.vitaminD + nutrition.vitaminD,
    vitaminE: acc.vitaminE + nutrition.vitaminE,
    vitaminK: acc.vitaminK + nutrition.vitaminK,
    folate: acc.folate + nutrition.folate,
    vitaminB12: acc.vitaminB12 + nutrition.vitaminB12,
    magnesium: acc.magnesium + nutrition.magnesium,
    phosphorus: acc.phosphorus + nutrition.phosphorus,
    zinc: acc.zinc + nutrition.zinc
  }), {
    calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0,
    sodium: 0, potassium: 0, calcium: 0, iron: 0, vitaminC: 0,
    vitaminA: 0, vitaminD: 0, vitaminE: 0, vitaminK: 0, folate: 0,
    vitaminB12: 0, magnesium: 0, phosphorus: 0, zinc: 0
  });

  return {
    calories: Math.round(sum.calories),
    protein: Number(sum.protein.toFixed(1)),
    carbs: Number(sum.carbs.toFixed(1)),
    fat: Number(sum.fat.toFixed(1)),
    fiber: Number(sum.fiber.toFixed(1)),
    sugar: Number(sum.sugar.toFixed(1)),
    sodium: Number(sum.sodium.toFixed(1)),
    potassium: Number(sum.potassium.toFixed(1)),
    calcium: Number(sum.calcium.toFixed(1)),
    iron: Number(sum.iron.toFixed(2)),
    vitaminC: Number(sum.vitaminC.toFixed(1)),
    vitaminA: Number(sum.vitaminA.toFixed(1)),
    vitaminD: Number(sum.vitaminD.toFixed(1)),
    vitaminE: Number(sum.vitaminE.toFixed(2)),
    vitaminK: Number(sum.vitaminK.toFixed(1)),
    folate: Number(sum.folate.toFixed(1)),
    vitaminB12: Number(sum.vitaminB12.toFixed(2)),
    magnesium: Number(sum.magnesium.toFixed(1)),
    phosphorus: Number(sum.phosphorus.toFixed(1)),
    zinc: Number(sum.zinc.toFixed(2))
  };
};

export const calculateDailyNutrition = (foodEntries: FoodEntry[]): NutritionInfo => {
  const nutritionValues = foodEntries.map(entry => 
    calculateNutritionForServing(
      entry.foodItem.nutritionPer100g,
      entry.servingSize,
      entry.quantity
    )
  );
  
  return sumNutrition(nutritionValues);
};

export const calculateBMR = (profile: UserProfile): number => {
  // Mifflin-St Jeor Equation
  let bmr: number;
  
  if (profile.gender === 'male') {
    bmr = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age + 5;
  } else {
    bmr = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age - 161;
  }
  
  // Activity level multipliers
  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9
  };
  
  return Math.round(bmr * activityMultipliers[profile.activityLevel]);
};

export const calculateDailyGoals = (profile: UserProfile): DailyGoals => {
  const tdee = calculateBMR(profile);
  let targetCalories = tdee;
  
  // Adjust calories based on goal
  switch (profile.goal) {
    case 'lose_weight':
      targetCalories = tdee - 500; // 1 lb per week
      break;
    case 'gain_weight':
      targetCalories = tdee + 500; // 1 lb per week
      break;
    case 'maintain_weight':
    default:
      targetCalories = tdee;
      break;
  }
  
  // Calculate macronutrient goals (typical distribution)
  const proteinCalories = targetCalories * 0.25; // 25% protein
  const carbCalories = targetCalories * 0.45; // 45% carbs
  const fatCalories = targetCalories * 0.30; // 30% fat
  
  return {
    calories: Math.round(targetCalories),
    protein: Math.round(proteinCalories / 4), // 4 cal per gram
    carbs: Math.round(carbCalories / 4), // 4 cal per gram
    fat: Math.round(fatCalories / 9), // 9 cal per gram
    fiber: Math.round(targetCalories / 1000 * 14), // 14g per 1000 calories
    sodium: 2300 // mg per day (recommended limit)
  };
};

export const getProgressPercentage = (current: number, goal: number): number => {
  if (goal === 0) return 0;
  return Math.min(Math.round((current / goal) * 100), 100);
};

export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const getTodayString = (): string => {
  return formatDate(new Date());
};