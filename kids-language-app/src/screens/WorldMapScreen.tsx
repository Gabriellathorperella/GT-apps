import { useEffect, useRef, useState } from 'react'
import { Mascot } from '../components/Mascot'
import { StarRow } from '../components/ui/StarRow'
import { useSpeak } from '../hooks/useSpeak'
import { WORLDS } from '../data/vocabulary'
import { getLanguage } from '../data/languages'
import { useProgress, LEVELS_PER_WORLD } from '../store/progress'
import { getLevel } from '../data/levels'
import type { Navigate } from './types'

export function WorldMapScreen({ onNavigate }: { onNavigate: Navigate }) {
  const { speak } = useSpeak()
  const language = useProgress((s) => s.language)
  const isWorldUnlocked = useProgress((s) => s.isWorldUnlocked)
  const isLevelUnlocked = useProgress((s) => s.isLevelUnlocked)
  const starsFor = useProgress((s) => s.starsFor)
  const worldStarTotal = useProgress((s) => s.worldStarTotal)
  const [talking, setTalking] = useState(false)
  const [shakeKey, setShakeKey] = useState<string | null>(null)
  const spokenRef = useRef(false)

  useEffect(() => {
    if (spokenRef.current) return
    spokenRef.current = true
    setTalking(true)
    speak('Pick a world to explore!', 'en-US', { onEnd: () => setTalking(false) })
  }, [speak])

  if (!language) {
    onNavigate({ name: 'languageSelect' })
    return null
  }
  const lang = getLanguage(language)

  const handleLevelTap = (worldId: string, levelIndex: number, unlocked: boolean) => {
    if (!unlocked) {
      const k = `${worldId}-${levelIndex}`
      setShakeKey(k)
      speak('Finish the level before to unlock this one!', 'en-US')
      setTimeout(() => setShakeKey(null), 500)
      return
    }
    onNavigate({ name: 'level', worldId, levelIndex })
  }

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-emerald-200 via-teal-100 to-sky-200">
      <header className="flex items-center justify-between px-4 py-3">
        <button
          aria-label="Home"
          onClick={() => onNavigate({ name: 'home' })}
          className="rounded-full bg-white/80 p-2 text-2xl shadow-md"
        >
          🏠
        </button>
        <div className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 shadow-md">
          <span className="text-xl">{lang.flag}</span>
          <span className="font-bold text-slate-700">{lang.name}</span>
        </div>
        <Mascot mood={talking ? 'talking' : 'idle'} size={56} />
      </header>

      <div className="flex-1 overflow-y-auto px-4 pb-8">
        <div className="mx-auto flex max-w-md flex-col gap-6">
          {WORLDS.map((world) => {
            const unlocked = isWorldUnlocked(world.id)
            return (
              <div
                key={world.id}
                className={`rounded-3xl bg-gradient-to-br ${world.color} p-5 shadow-lg ${!unlocked ? 'opacity-60 saturate-50' : ''}`}
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-4xl">{unlocked ? world.icon : '🔒'}</span>
                  <div className="text-left">
                    <div className="text-xl font-extrabold text-white drop-shadow">{world.name}</div>
                    <StarRow stars={worldStarTotal(world.id)} max={LEVELS_PER_WORLD * 3} size="text-sm" />
                  </div>
                </div>
                <div className="flex gap-4">
                  {Array.from({ length: LEVELS_PER_WORLD }, (_, li) => {
                    const lvlUnlocked = unlocked && isLevelUnlocked(world.id, li)
                    const stars = starsFor(world.id, li)
                    const key = `${world.id}-${li}`
                    const level = getLevel(world.id, li)
                    return (
                      <button
                        key={li}
                        onClick={() => handleLevelTap(world.id, li, lvlUnlocked)}
                        aria-label={`${world.name} level ${li + 1}: ${level.title}`}
                        className={`flex flex-1 flex-col items-center gap-1 rounded-2xl bg-white/90 p-3 shadow-[0_5px_0_0_rgba(0,0,0,0.15)] transition-transform active:translate-y-1 active:shadow-none ${shakeKey === key ? 'animate-wiggle' : ''}`}
                      >
                        <span className="text-2xl">{lvlUnlocked ? ['👀', '🗣️', '🏆'][li] : '🔒'}</span>
                        <span className="text-xs font-bold text-slate-600">Lv {li + 1}</span>
                        <StarRow stars={stars} size="text-xs" />
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
