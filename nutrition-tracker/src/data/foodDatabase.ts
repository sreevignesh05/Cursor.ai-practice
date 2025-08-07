import { FoodItem } from '../types';

export const foodDatabase: FoodItem[] = [
  // Fruits
  {
    id: 'apple-1',
    name: 'Apple',
    category: 'Fruits',
    nutritionPer100g: {
      calories: 52,
      protein: 0.3,
      carbs: 14,
      fat: 0.2,
      fiber: 2.4,
      sugar: 10.4,
      sodium: 1,
      potassium: 107,
      calcium: 6,
      iron: 0.12,
      vitaminC: 4.6,
      vitaminA: 3,
      vitaminD: 0,
      vitaminE: 0.18,
      vitaminK: 2.2,
      folate: 3,
      vitaminB12: 0,
      magnesium: 5,
      phosphorus: 11,
      zinc: 0.04
    },
    commonServingSizes: [
      { name: 'Small apple', grams: 150 },
      { name: 'Medium apple', grams: 180 },
      { name: 'Large apple', grams: 220 },
      { name: '1 cup sliced', grams: 110 }
    ]
  },
  {
    id: 'banana-1',
    name: 'Banana',
    category: 'Fruits',
    nutritionPer100g: {
      calories: 89,
      protein: 1.1,
      carbs: 23,
      fat: 0.3,
      fiber: 2.6,
      sugar: 12.2,
      sodium: 1,
      potassium: 358,
      calcium: 5,
      iron: 0.26,
      vitaminC: 8.7,
      vitaminA: 3,
      vitaminD: 0,
      vitaminE: 0.1,
      vitaminK: 0.5,
      folate: 20,
      vitaminB12: 0,
      magnesium: 27,
      phosphorus: 22,
      zinc: 0.15
    },
    commonServingSizes: [
      { name: 'Small banana', grams: 90 },
      { name: 'Medium banana', grams: 120 },
      { name: 'Large banana', grams: 150 },
      { name: '1 cup sliced', grams: 150 }
    ]
  },
  
  // Vegetables
  {
    id: 'broccoli-1',
    name: 'Broccoli',
    category: 'Vegetables',
    nutritionPer100g: {
      calories: 34,
      protein: 2.8,
      carbs: 7,
      fat: 0.4,
      fiber: 2.6,
      sugar: 1.5,
      sodium: 33,
      potassium: 316,
      calcium: 47,
      iron: 0.73,
      vitaminC: 89.2,
      vitaminA: 31,
      vitaminD: 0,
      vitaminE: 0.78,
      vitaminK: 101.6,
      folate: 63,
      vitaminB12: 0,
      magnesium: 21,
      phosphorus: 66,
      zinc: 0.41
    },
    commonServingSizes: [
      { name: '1 cup chopped', grams: 90 },
      { name: '1 spear', grams: 30 },
      { name: '1 cup florets', grams: 70 }
    ]
  },
  {
    id: 'spinach-1',
    name: 'Spinach',
    category: 'Vegetables',
    nutritionPer100g: {
      calories: 23,
      protein: 2.9,
      carbs: 3.6,
      fat: 0.4,
      fiber: 2.2,
      sugar: 0.4,
      sodium: 79,
      potassium: 558,
      calcium: 99,
      iron: 2.7,
      vitaminC: 28.1,
      vitaminA: 469,
      vitaminD: 0,
      vitaminE: 2.03,
      vitaminK: 483,
      folate: 194,
      vitaminB12: 0,
      magnesium: 79,
      phosphorus: 49,
      zinc: 0.53
    },
    commonServingSizes: [
      { name: '1 cup raw', grams: 30 },
      { name: '1 cup cooked', grams: 180 },
      { name: '1 cup baby spinach', grams: 30 }
    ]
  },

  // Grains
  {
    id: 'rice-brown-1',
    name: 'Brown Rice',
    category: 'Grains',
    nutritionPer100g: {
      calories: 111,
      protein: 2.6,
      carbs: 23,
      fat: 0.9,
      fiber: 1.8,
      sugar: 0.4,
      sodium: 5,
      potassium: 43,
      calcium: 23,
      iron: 1.47,
      vitaminC: 0,
      vitaminA: 0,
      vitaminD: 0,
      vitaminE: 0.05,
      vitaminK: 0,
      folate: 20,
      vitaminB12: 0,
      magnesium: 43,
      phosphorus: 83,
      zinc: 0.63
    },
    commonServingSizes: [
      { name: '1 cup cooked', grams: 195 },
      { name: '1/2 cup cooked', grams: 100 },
      { name: '1/3 cup dry', grams: 65 }
    ]
  },
  {
    id: 'oats-1',
    name: 'Oats',
    category: 'Grains',
    nutritionPer100g: {
      calories: 389,
      protein: 16.9,
      carbs: 66.3,
      fat: 6.9,
      fiber: 10.6,
      sugar: 0.6,
      sodium: 2,
      potassium: 429,
      calcium: 54,
      iron: 4.7,
      vitaminC: 0,
      vitaminA: 0,
      vitaminD: 0,
      vitaminE: 0.42,
      vitaminK: 2,
      folate: 56,
      vitaminB12: 0,
      magnesium: 177,
      phosphorus: 523,
      zinc: 3.97
    },
    commonServingSizes: [
      { name: '1/2 cup dry', grams: 40 },
      { name: '1 cup cooked', grams: 234 },
      { name: '1/3 cup dry', grams: 27 }
    ]
  },

  // Proteins
  {
    id: 'chicken-breast-1',
    name: 'Chicken Breast',
    category: 'Proteins',
    nutritionPer100g: {
      calories: 165,
      protein: 31,
      carbs: 0,
      fat: 3.6,
      fiber: 0,
      sugar: 0,
      sodium: 74,
      potassium: 256,
      calcium: 15,
      iron: 0.7,
      vitaminC: 0,
      vitaminA: 21,
      vitaminD: 0.2,
      vitaminE: 0.27,
      vitaminK: 0,
      folate: 4,
      vitaminB12: 0.3,
      magnesium: 29,
      phosphorus: 228,
      zinc: 1.0
    },
    commonServingSizes: [
      { name: '1 small breast', grams: 120 },
      { name: '1 medium breast', grams: 150 },
      { name: '1 large breast', grams: 200 },
      { name: '3 oz serving', grams: 85 }
    ]
  },
  {
    id: 'salmon-1',
    name: 'Salmon',
    category: 'Proteins',
    nutritionPer100g: {
      calories: 208,
      protein: 25.4,
      carbs: 0,
      fat: 12.4,
      fiber: 0,
      sugar: 0,
      sodium: 59,
      potassium: 628,
      calcium: 26,
      iron: 0.25,
      vitaminC: 0,
      vitaminA: 58,
      vitaminD: 11,
      vitaminE: 1.22,
      vitaminK: 0.1,
      folate: 25,
      vitaminB12: 2.8,
      magnesium: 30,
      phosphorus: 252,
      zinc: 0.64
    },
    commonServingSizes: [
      { name: '1 fillet', grams: 150 },
      { name: '3 oz serving', grams: 85 },
      { name: '4 oz serving', grams: 115 }
    ]
  },
  {
    id: 'eggs-1',
    name: 'Eggs',
    category: 'Proteins',
    nutritionPer100g: {
      calories: 155,
      protein: 13,
      carbs: 1.1,
      fat: 11,
      fiber: 0,
      sugar: 1.1,
      sodium: 124,
      potassium: 138,
      calcium: 56,
      iron: 1.75,
      vitaminC: 0,
      vitaminA: 160,
      vitaminD: 2,
      vitaminE: 1.05,
      vitaminK: 0.3,
      folate: 47,
      vitaminB12: 0.89,
      magnesium: 12,
      phosphorus: 198,
      zinc: 1.29
    },
    commonServingSizes: [
      { name: '1 large egg', grams: 50 },
      { name: '1 medium egg', grams: 44 },
      { name: '2 large eggs', grams: 100 }
    ]
  },

  // Dairy
  {
    id: 'milk-whole-1',
    name: 'Whole Milk',
    category: 'Dairy',
    nutritionPer100g: {
      calories: 61,
      protein: 3.2,
      carbs: 4.8,
      fat: 3.3,
      fiber: 0,
      sugar: 5.1,
      sodium: 40,
      potassium: 132,
      calcium: 113,
      iron: 0.03,
      vitaminC: 0,
      vitaminA: 46,
      vitaminD: 1.3,
      vitaminE: 0.07,
      vitaminK: 0.4,
      folate: 5,
      vitaminB12: 0.45,
      magnesium: 10,
      phosphorus: 84,
      zinc: 0.37
    },
    commonServingSizes: [
      { name: '1 cup', grams: 240 },
      { name: '1/2 cup', grams: 120 },
      { name: '1 glass', grams: 200 }
    ]
  },
  {
    id: 'yogurt-greek-1',
    name: 'Greek Yogurt (Plain)',
    category: 'Dairy',
    nutritionPer100g: {
      calories: 59,
      protein: 10,
      carbs: 3.6,
      fat: 0.4,
      fiber: 0,
      sugar: 3.2,
      sodium: 36,
      potassium: 141,
      calcium: 110,
      iron: 0.01,
      vitaminC: 0,
      vitaminA: 0,
      vitaminD: 0,
      vitaminE: 0.01,
      vitaminK: 0.2,
      folate: 7,
      vitaminB12: 0.75,
      magnesium: 11,
      phosphorus: 135,
      zinc: 0.52
    },
    commonServingSizes: [
      { name: '1 cup', grams: 245 },
      { name: '1/2 cup', grams: 125 },
      { name: '1 container (6oz)', grams: 170 }
    ]
  },

  // Nuts and Seeds
  {
    id: 'almonds-1',
    name: 'Almonds',
    category: 'Nuts & Seeds',
    nutritionPer100g: {
      calories: 579,
      protein: 21.2,
      carbs: 21.6,
      fat: 49.9,
      fiber: 12.5,
      sugar: 4.4,
      sodium: 1,
      potassium: 733,
      calcium: 269,
      iron: 3.71,
      vitaminC: 0,
      vitaminA: 0,
      vitaminD: 0,
      vitaminE: 25.6,
      vitaminK: 0,
      folate: 44,
      vitaminB12: 0,
      magnesium: 270,
      phosphorus: 481,
      zinc: 3.12
    },
    commonServingSizes: [
      { name: '1 oz (23 almonds)', grams: 28 },
      { name: '1/4 cup', grams: 35 },
      { name: '1 handful', grams: 20 }
    ]
  },

  // Common Indian Foods
  {
    id: 'dal-moong-1',
    name: 'Moong Dal (Cooked)',
    category: 'Legumes',
    nutritionPer100g: {
      calories: 105,
      protein: 7.6,
      carbs: 19,
      fat: 0.4,
      fiber: 2,
      sugar: 2,
      sodium: 2,
      potassium: 266,
      calcium: 27,
      iron: 1.4,
      vitaminC: 1.5,
      vitaminA: 6,
      vitaminD: 0,
      vitaminE: 0.15,
      vitaminK: 9,
      folate: 159,
      vitaminB12: 0,
      magnesium: 48,
      phosphorus: 99,
      zinc: 0.84
    },
    commonServingSizes: [
      { name: '1 cup cooked', grams: 200 },
      { name: '1/2 cup cooked', grams: 100 },
      { name: '1 bowl', grams: 150 }
    ]
  },
  {
    id: 'chapati-1',
    name: 'Chapati (Whole Wheat)',
    category: 'Grains',
    nutritionPer100g: {
      calories: 297,
      protein: 11.6,
      carbs: 58,
      fat: 4.4,
      fiber: 11,
      sugar: 2,
      sodium: 486,
      potassium: 294,
      calcium: 81,
      iron: 4.9,
      vitaminC: 0,
      vitaminA: 0,
      vitaminD: 0,
      vitaminE: 0.99,
      vitaminK: 1.9,
      folate: 44,
      vitaminB12: 0,
      magnesium: 134,
      phosphorus: 296,
      zinc: 2.4
    },
    commonServingSizes: [
      { name: '1 medium chapati', grams: 30 },
      { name: '1 large chapati', grams: 40 },
      { name: '2 chapatis', grams: 60 }
    ]
  }
];

export const searchFoods = (query: string): FoodItem[] => {
  const searchTerm = query.toLowerCase().trim();
  if (!searchTerm) return foodDatabase;
  
  return foodDatabase.filter(food => 
    food.name.toLowerCase().includes(searchTerm) ||
    food.category.toLowerCase().includes(searchTerm) ||
    (food.brand && food.brand.toLowerCase().includes(searchTerm))
  );
};

export const getFoodById = (id: string): FoodItem | undefined => {
  return foodDatabase.find(food => food.id === id);
};

export const getFoodsByCategory = (category: string): FoodItem[] => {
  return foodDatabase.filter(food => food.category === category);
};

export const getAllCategories = (): string[] => {
  const categories = new Set(foodDatabase.map(food => food.category));
  return Array.from(categories).sort();
};