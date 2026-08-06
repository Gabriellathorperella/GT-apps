import { Kitchen, Recipe } from '@/types';

// --- MVP Phase 1: single kitchen, six recipes (one fully specced below,
// the rest stubbed with the same pattern so content designers can fill them in). ---

export const bakeryCupcake: Recipe = {
  id: 'bakery_cupcake',
  name: 'Rainbow Cupcake',
  kitchenId: 'bakery',
  customerName: 'Benny the Bear',
  customerImage: 'customer_benny',
  difficulty: 1,
  steps: [
    {
      id: 'step_chop_strawberry',
      type: 'chop',
      targetActions: 4, // 4 taps/swipes, generous for a 5-year-old
      instructionVoiceOver: 'vo_chop_strawberry',
      ingredientImage: 'ingredient_strawberry',
    },
    {
      id: 'step_stir_batter',
      type: 'stir',
      targetActions: 6, // 6 circular drags
      instructionVoiceOver: 'vo_stir_batter',
      ingredientImage: 'ingredient_batter_bowl',
    },
    {
      id: 'step_heat_oven',
      type: 'heat',
      targetActions: 1, // single wide-window tap when the timer glows
      instructionVoiceOver: 'vo_bake_cupcake',
      ingredientImage: 'ingredient_oven',
    },
    {
      id: 'step_decorate_cupcake',
      type: 'decorate',
      targetActions: 3, // place 3 toppings anywhere, no wrong placement
      instructionVoiceOver: 'vo_decorate_cupcake',
      ingredientImage: 'ingredient_sprinkles',
    },
  ],
  finishedDishImage: 'dish_rainbow_cupcake',
  stickerReward: 'sticker_cupcake',
};

export const bakeryRecipes: Recipe[] = [
  bakeryCupcake,
  // Additional recipes follow the same shape:
  // bakeryCookie, bakeryBread, bakeryPie, bakeryDonut, bakeryCake
];

export const bakeryKitchen: Kitchen = {
  id: 'bakery',
  name: 'Sunny Bakery',
  unlocked: true, // first kitchen is always unlocked
  backgroundImage: 'bg_bakery',
  recipeIds: bakeryRecipes.map((r) => r.id),
  freeCookIngredients: [
    'ingredient_strawberry',
    'ingredient_batter_bowl',
    'ingredient_sprinkles',
    'ingredient_chocolate_chips',
    'ingredient_frosting',
  ],
};

export const allKitchens: Kitchen[] = [bakeryKitchen];
export const allRecipes: Recipe[] = [...bakeryRecipes];

export function getRecipeById(id: string): Recipe | undefined {
  return allRecipes.find((r) => r.id === id);
}

export function getKitchenById(id: string): Kitchen | undefined {
  return allKitchens.find((k) => k.id === id);
}
