// Nutrition is calculated from each dish's recipe (grams of each ingredient)
// using standard per-100 g values from USDA FoodData Central and the Indian
// Food Composition Tables (IFCT 2017). Change a recipe in lib/site.ts and the
// numbers on the website update automatically.

type Per100g = {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
};

export const INGREDIENTS = {
  // Fruit (raw, edible portion)
  papaya: { kcal: 43, protein: 0.5, carbs: 10.8, fat: 0.3, fiber: 1.7 },
  banana: { kcal: 89, protein: 1.1, carbs: 22.8, fat: 0.3, fiber: 2.6 },
  apple: { kcal: 52, protein: 0.3, carbs: 13.8, fat: 0.2, fiber: 2.4 },
  guava: { kcal: 68, protein: 2.6, carbs: 14.3, fat: 1.0, fiber: 5.4 },
  pomegranate: { kcal: 83, protein: 1.7, carbs: 18.7, fat: 1.2, fiber: 4.0 },
  kiwi: { kcal: 61, protein: 1.1, carbs: 14.7, fat: 0.5, fiber: 3.0 },
  grapes: { kcal: 69, protein: 0.7, carbs: 18.1, fat: 0.2, fiber: 0.9 },
  dates: { kcal: 277, protein: 1.8, carbs: 75.0, fat: 0.2, fiber: 6.7 },
  lemonJuice: { kcal: 22, protein: 0.4, carbs: 6.9, fat: 0.2, fiber: 0.3 },

  // Vegetables
  onion: { kcal: 40, protein: 1.1, carbs: 9.3, fat: 0.1, fiber: 1.7 },
  tomato: { kcal: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2 },
  cucumber: { kcal: 15, protein: 0.7, carbs: 3.6, fat: 0.1, fiber: 0.5 },
  capsicum: { kcal: 20, protein: 0.9, carbs: 4.6, fat: 0.2, fiber: 1.7 },

  // Grains, pulses, seeds, nuts (dry / uncooked weight)
  oats: { kcal: 379, protein: 13.2, carbs: 67.7, fat: 6.5, fiber: 10.1 },
  wholeWheatBread: { kcal: 247, protein: 13.0, carbs: 41.0, fat: 3.4, fiber: 7.0 },
  moongDry: { kcal: 347, protein: 23.9, carbs: 62.6, fat: 1.2, fiber: 16.3 },
  blackChanaDry: { kcal: 364, protein: 19.3, carbs: 60.7, fat: 6.0, fiber: 17.4 },
  soyaChunksDry: { kcal: 345, protein: 52.0, carbs: 33.0, fat: 0.5, fiber: 13.0 },
  mixedSeeds: { kcal: 541, protein: 21.4, carbs: 25.4, fat: 43.3, fiber: 18.9 }, // chia, flax, pumpkin, sunflower
  almonds: { kcal: 579, protein: 21.2, carbs: 21.6, fat: 49.9, fiber: 12.5 },
  raisins: { kcal: 299, protein: 3.1, carbs: 79.2, fat: 0.5, fiber: 3.7 },
  peanutButter: { kcal: 588, protein: 25.0, carbs: 20.0, fat: 50.0, fiber: 6.0 },
  cocoaPowder: { kcal: 228, protein: 19.6, carbs: 57.9, fat: 13.7, fiber: 37.0 },
  darkChocolate: { kcal: 598, protein: 7.8, carbs: 45.9, fat: 42.6, fiber: 10.9 }, // 70–85 % cocoa
  spices: { kcal: 300, protein: 12.0, carbs: 50.0, fat: 10.0, fiber: 25.0 }, // masala mix, chilli, coriander

  // Dairy, eggs, fats
  tonedMilk: { kcal: 58, protein: 3.1, carbs: 4.7, fat: 3.0, fiber: 0 }, // per 100 ml
  paneer: { kcal: 265, protein: 18.3, carbs: 1.2, fat: 20.8, fiber: 0 },
  eggBoiled: { kcal: 155, protein: 12.6, carbs: 1.1, fat: 10.6, fiber: 0 },
  ghee: { kcal: 900, protein: 0, carbs: 0, fat: 100, fiber: 0 },
} as const satisfies Record<string, Per100g>;

export type Ingredient = keyof typeof INGREDIENTS;

/** Ingredient and its weight in grams (ml for milk), uncooked. */
export type Recipe = readonly (readonly [Ingredient, number])[];

export type Nutrition = {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
};

/** Totals for one serving. Calories rounded to the nearest 5, grams to the nearest 1. */
export function nutritionOf(recipe: Recipe): Nutrition {
  const sum = { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 };
  for (const [ingredient, grams] of recipe) {
    const n = INGREDIENTS[ingredient];
    const f = grams / 100;
    sum.kcal += n.kcal * f;
    sum.protein += n.protein * f;
    sum.carbs += n.carbs * f;
    sum.fat += n.fat * f;
    sum.fiber += n.fiber * f;
  }
  return {
    kcal: Math.round(sum.kcal / 5) * 5,
    protein: Math.round(sum.protein),
    carbs: Math.round(sum.carbs),
    fat: Math.round(sum.fat),
    fiber: Math.round(sum.fiber),
  };
}
