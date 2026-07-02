import { WORLDS, type Word } from './vocabulary'
import { LEVELS_PER_WORLD } from '../store/progress'

export type RoundType = 'choose' | 'repeat'

export interface RoundSpec {
  type: RoundType
  word: Word
}

export interface Level {
  title: string
  subtitle: string
  rounds: RoundSpec[]
}

const LEVEL_TITLES = ['Listen & Point', 'Say It Back!', 'Big Review']
const LEVEL_SUBTITLES = ['Tap the picture you hear', 'Repeat the word out loud', 'Show off everything you know!']

export function getLevel(worldId: string, levelIndex: number): Level {
  const world = WORLDS.find((w) => w.id === worldId)
  if (!world) throw new Error(`Unknown world: ${worldId}`)
  const words = world.words.slice(0, 4)

  let rounds: RoundSpec[]
  if (levelIndex === 0) {
    rounds = words.map((word) => ({ type: 'choose' as const, word }))
  } else if (levelIndex === 1) {
    rounds = words.map((word) => ({ type: 'repeat' as const, word }))
  } else {
    rounds = world.words.map((word, i) => ({ type: (i % 2 === 0 ? 'choose' : 'repeat') as RoundType, word }))
  }

  return {
    title: LEVEL_TITLES[levelIndex] ?? 'Practice',
    subtitle: LEVEL_SUBTITLES[levelIndex] ?? '',
    rounds,
  }
}

export function distractorsFor(worldId: string, wordId: string, count: number): Word[] {
  const world = WORLDS.find((w) => w.id === worldId)
  if (!world) return []
  const pool = world.words.filter((w) => w.id !== wordId)
  const shuffled = [...pool].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

export { LEVELS_PER_WORLD }
