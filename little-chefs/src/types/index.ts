// Core domain types for Little Chefs

export type MiniGameType = 'chop' | 'stir' | 'heat' | 'decorate' | 'knead' | 'pour';

export interface MiniGameStep {
  id: string;
  type: MiniGameType;
  // How many successful actions are needed to complete this step
  // (e.g. chop needs 5 taps). Kept low + forgiving for young kids.
  targetActions: number;
  instructionVoiceOver: string; // path/key to VO asset, e.g. 'vo_chop_carrot'
  ingredientImage: string; // asset key
}

export interface Recipe {
  id: string;
  name: string;
  kitchenId: string;
  customerName: string;
  customerImage: string;
  difficulty: 1 | 2 | 3; // 1 = ages 5-6 friendly, 3 = ages 8-10
  steps: MiniGameStep[];
  finishedDishImage: string;
  stickerReward: string; // asset key for recipe-book sticker
}

export interface Kitchen {
  id: string;
  name: string;
  unlocked: boolean;
  backgroundImage: string;
  recipeIds: string[];
  freeCookIngredients: string[]; // ingredient asset keys available in sandbox
}

export interface CompletedDish {
  recipeId: string;
  completedAt: string; // ISO date
  careScore: number; // 0-100, purely cosmetic (affects celebration size, never blocks)
}

export interface GameState {
  unlockedKitchenIds: string[];
  completedDishes: CompletedDish[];
  currentKitchenId: string | null;
  parentSettings: ParentSettings;
}

export interface ParentSettings {
  voiceOverEnabled: boolean;
  musicEnabled: boolean;
  sessionReminderMinutes: number | null; // gentle "time to take a break" nudge, no lockout
}
