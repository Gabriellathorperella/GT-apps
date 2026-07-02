import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { WORLDS } from '../data/vocabulary'

export const LEVELS_PER_WORLD = 3

function key(lang: string, worldId: string, levelIndex: number) {
  return `${lang}:${worldId}:${levelIndex}`
}

interface ProgressState {
  language: string | null
  stars: Record<string, number>
  muted: boolean
  setLanguage: (id: string) => void
  completeLevel: (worldId: string, levelIndex: number, stars: number) => void
  starsFor: (worldId: string, levelIndex: number) => number
  isLevelUnlocked: (worldId: string, levelIndex: number) => boolean
  isWorldUnlocked: (worldId: string) => boolean
  worldStarTotal: (worldId: string) => number
  totalStars: () => number
  toggleMuted: () => void
  resetProgress: () => void
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      language: null,
      stars: {},
      muted: false,

      setLanguage: (id) => set({ language: id }),

      completeLevel: (worldId, levelIndex, stars) => {
        const lang = get().language
        if (!lang) return
        const k = key(lang, worldId, levelIndex)
        const current = get().stars[k] ?? 0
        if (stars > current) {
          set({ stars: { ...get().stars, [k]: stars } })
        }
      },

      starsFor: (worldId, levelIndex) => {
        const lang = get().language
        if (!lang) return 0
        return get().stars[key(lang, worldId, levelIndex)] ?? 0
      },

      isLevelUnlocked: (worldId, levelIndex) => {
        if (levelIndex === 0) return get().isWorldUnlocked(worldId)
        return get().starsFor(worldId, levelIndex - 1) > 0
      },

      isWorldUnlocked: (worldId) => {
        const idx = WORLDS.findIndex((w) => w.id === worldId)
        if (idx <= 0) return true
        const prevWorld = WORLDS[idx - 1]
        return get().starsFor(prevWorld.id, LEVELS_PER_WORLD - 1) > 0
      },

      worldStarTotal: (worldId) => {
        let total = 0
        for (let i = 0; i < LEVELS_PER_WORLD; i++) total += get().starsFor(worldId, i)
        return total
      },

      totalStars: () => {
        const lang = get().language
        if (!lang) return 0
        return Object.entries(get().stars)
          .filter(([k]) => k.startsWith(`${lang}:`))
          .reduce((sum, [, v]) => sum + v, 0)
      },

      toggleMuted: () => set({ muted: !get().muted }),

      resetProgress: () => set({ stars: {}, language: null }),
    }),
    { name: 'kids-language-app-progress' },
  ),
)
