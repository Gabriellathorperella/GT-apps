import { useEffect, useRef, useState } from 'react'
import { Mascot } from '../components/Mascot'
import { BigButton } from '../components/ui/BigButton'
import { StarRow } from '../components/ui/StarRow'
import { Confetti } from '../components/ui/Confetti'
import { useSpeak } from '../hooks/useSpeak'
import { WORLDS } from '../data/vocabulary'
import { LEVELS_PER_WORLD } from '../store/progress'
import type { Navigate } from './types'

const PRAISE = ['Nice try!', 'Great job!', 'Amazing! You did it!']

interface RewardScreenProps {
  worldId: string
  levelIndex: number
  stars: number
  onNavigate: Navigate
}

export function RewardScreen({ worldId, levelIndex, stars, onNavigate }: RewardScreenProps) {
  const { speak } = useSpeak()
  const [talking, setTalking] = useState(false)
  const spokenRef = useRef(false)
  const world = WORLDS.find((w) => w.id === worldId)!
  const hasNextLevel = levelIndex + 1 < LEVELS_PER_WORLD

  useEffect(() => {
    if (spokenRef.current) return
    spokenRef.current = true
    setTalking(true)
    speak(PRAISE[stars - 1] ?? PRAISE[0], 'en-US', { onEnd: () => setTalking(false) })
  }, [speak, stars])

  return (
    <div className="relative flex h-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-yellow-200 via-orange-100 to-pink-200 px-6 py-10 text-center">
      <Confetti />
      <div />
      <div className="flex flex-col items-center gap-4">
        <Mascot mood={talking ? 'talking' : 'excited'} size={170} reaction={stars === 3 ? '🏆' : undefined} />
        <h1 className="text-3xl font-extrabold text-slate-700">{PRAISE[stars - 1] ?? PRAISE[0]}</h1>
        <StarRow stars={stars} size="text-6xl" />
        <div className="text-lg font-bold text-slate-500">
          {world.icon} {world.name}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {hasNextLevel && (
          <BigButton
            color="green"
            className="px-10 py-4 text-xl"
            onClick={() => onNavigate({ name: 'level', worldId, levelIndex: levelIndex + 1 })}
          >
            Next Level ▶️
          </BigButton>
        )}
        <BigButton color="white" className="px-10 py-3 text-lg" onClick={() => onNavigate({ name: 'worldMap' })}>
          🗺️ Map
        </BigButton>
      </div>
    </div>
  )
}
