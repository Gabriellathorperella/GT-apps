import { useEffect, useRef, useState } from 'react'
import { Mascot } from '../components/Mascot'
import { BigButton } from '../components/ui/BigButton'
import { useSpeak } from '../hooks/useSpeak'
import { useProgress } from '../store/progress'
import type { Navigate } from './types'

export function HomeScreen({ onNavigate }: { onNavigate: Navigate }) {
  const { speak } = useSpeak()
  const language = useProgress((s) => s.language)
  const [talking, setTalking] = useState(false)
  const spokenRef = useRef(false)

  useEffect(() => {
    if (spokenRef.current) return
    spokenRef.current = true
    const t = setTimeout(() => {
      setTalking(true)
      speak("Hi! I'm Milo! Let's learn some words together!", 'en-US', { onEnd: () => setTalking(false) })
    }, 400)
    return () => clearTimeout(t)
  }, [speak])

  return (
    <div className="flex h-full flex-col items-center justify-between bg-gradient-to-b from-sky-300 via-sky-200 to-emerald-200 px-6 py-8 text-center">
      <button
        aria-label="Parent settings"
        onClick={() => onNavigate({ name: 'parent' })}
        className="self-end rounded-full bg-white/70 p-3 text-2xl shadow-md"
      >
        ⚙️
      </button>

      <div className="flex flex-col items-center gap-4">
        <Mascot mood={talking ? 'talking' : 'idle'} size={200} />
        <h1 className="text-4xl font-extrabold text-white drop-shadow-[0_3px_0_rgba(0,0,0,0.15)]">
          Milo's Word Adventure
        </h1>
      </div>

      <BigButton
        color="yellow"
        className="px-16 py-6 text-3xl"
        onClick={() => onNavigate({ name: language ? 'worldMap' : 'languageSelect' })}
      >
        🐾 Play
      </BigButton>
    </div>
  )
}
