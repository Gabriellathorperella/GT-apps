import { useMemo, useState } from 'react'
import { getLevel } from '../data/levels'
import { getLanguage } from '../data/languages'
import { useProgress } from '../store/progress'
import { ChooseRound } from './rounds/ChooseRound'
import { RepeatRound } from './rounds/RepeatRound'
import type { Navigate } from './types'

interface LevelScreenProps {
  worldId: string
  levelIndex: number
  onNavigate: Navigate
}

export function LevelScreen({ worldId, levelIndex, onNavigate }: LevelScreenProps) {
  const languageId = useProgress((s) => s.language)
  const completeLevel = useProgress((s) => s.completeLevel)
  const level = useMemo(() => getLevel(worldId, levelIndex), [worldId, levelIndex])
  const [roundIndex, setRoundIndex] = useState(0)
  const [perfectCount, setPerfectCount] = useState(0)

  if (!languageId) {
    onNavigate({ name: 'languageSelect' })
    return null
  }
  const language = getLanguage(languageId)
  const round = level.rounds[roundIndex]

  const handleRoundComplete = (perfect: boolean) => {
    const nextPerfectCount = perfectCount + (perfect ? 1 : 0)
    if (roundIndex + 1 < level.rounds.length) {
      setPerfectCount(nextPerfectCount)
      setRoundIndex(roundIndex + 1)
    } else {
      const ratio = nextPerfectCount / level.rounds.length
      const stars = ratio === 1 ? 3 : ratio >= 0.5 ? 2 : 1
      completeLevel(worldId, levelIndex, stars)
      onNavigate({ name: 'reward', worldId, levelIndex, stars })
    }
  }

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-indigo-200 via-sky-100 to-emerald-100">
      <header className="flex items-center gap-3 px-4 py-3">
        <button
          aria-label="Exit level"
          onClick={() => onNavigate({ name: 'worldMap' })}
          className="rounded-full bg-white/80 p-2 text-xl shadow-md"
        >
          ✕
        </button>
        <div className="flex flex-1 gap-1.5">
          {level.rounds.map((_, i) => (
            <div
              key={i}
              className={`h-3 flex-1 rounded-full ${i < roundIndex ? 'bg-emerald-400' : i === roundIndex ? 'bg-yellow-400' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </header>

      <div className="flex-1">
        {round.type === 'choose' ? (
          <ChooseRound
            key={`${roundIndex}-${round.word.id}`}
            word={round.word}
            worldId={worldId}
            language={language}
            onComplete={handleRoundComplete}
          />
        ) : (
          <RepeatRound
            key={`${roundIndex}-${round.word.id}`}
            word={round.word}
            language={language}
            onComplete={handleRoundComplete}
          />
        )}
      </div>
    </div>
  )
}
