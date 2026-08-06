import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CompletedDish, GameState, ParentSettings } from '@/types';

// All state is stored locally on-device only. No account, no server sync,
// no personal data collected — required for the app's COPPA / Kids
// category compliance (see build spec section 8).

const STORAGE_KEY = 'little_chefs_game_state_v1';

const defaultParentSettings: ParentSettings = {
  voiceOverEnabled: true,
  musicEnabled: true,
  sessionReminderMinutes: 20,
};

const defaultState: GameState = {
  unlockedKitchenIds: ['bakery'],
  completedDishes: [],
  currentKitchenId: 'bakery',
  parentSettings: defaultParentSettings,
};

interface GameContextValue {
  state: GameState;
  loading: boolean;
  completeDish: (dish: CompletedDish) => void;
  unlockKitchen: (kitchenId: string) => void;
  updateParentSettings: (settings: Partial<ParentSettings>) => void;
  resetProgress: () => void;
}

const GameContext = createContext<GameContextValue | undefined>(undefined);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>(defaultState);
  const [loading, setLoading] = useState(true);

  // Load saved progress on launch
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          setState(JSON.parse(raw));
        }
      } catch (e) {
        // If storage is corrupted, fall back to defaults rather than crash
        console.warn('Could not load saved progress, starting fresh.', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Persist on every change
  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch((e) =>
        console.warn('Could not save progress', e)
      );
    }
  }, [state, loading]);

  const completeDish = useCallback((dish: CompletedDish) => {
    setState((prev) => ({
      ...prev,
      completedDishes: [...prev.completedDishes, dish],
    }));
  }, []);

  const unlockKitchen = useCallback((kitchenId: string) => {
    setState((prev) =>
      prev.unlockedKitchenIds.includes(kitchenId)
        ? prev
        : { ...prev, unlockedKitchenIds: [...prev.unlockedKitchenIds, kitchenId] }
    );
  }, []);

  const updateParentSettings = useCallback((settings: Partial<ParentSettings>) => {
    setState((prev) => ({
      ...prev,
      parentSettings: { ...prev.parentSettings, ...settings },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(defaultState);
  }, []);

  return (
    <GameContext.Provider
      value={{ state, loading, completeDish, unlockKitchen, updateParentSettings, resetProgress }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within a GameProvider');
  return ctx;
}
