import { useEffect, useRef, useState } from 'react'
import { Mascot } from '../components/Mascot'
import { useSpeak } from '../hooks/useSpeak'
import { LANGUAGES } from '../data/languages'
import { useProgress } from '../store/progress'
import type { Navigate } from './types'

export function LanguageSelectScreen({ onNavigate }: { onNavigate: Navigate }) {
  const { speak } = useSpeak()
  const setLanguage = useProgress((s) => s.setLanguage)
  const [talking, setTalking] = useState(false)
  const spokenRef = useRef(false)

  useEffect(() => {
    if (spokenRef.current) return
    spokenRef.current = true
    setTalking(true)
    speak('Which language do you want to learn?', 'en-US', { onEnd: () => setTalking(false) })
  }, [speak])

  return (
    <div className="flex h-full flex-col items-center justify-center gap-8 bg-gradient-to-b from-violet-300 via-purple-200 to-pink-200 px-6 py-8 text-center">
      <Mascot mood={talking ? 'talking' : 'idle'} size={140} />
      <h1 className="text-3xl font-extrabold text-white drop-shadow-[0_3px_0_rgba(0,0,0,0.15)]">Pick a language!</h1>
      <div className="flex flex-wrap justify-center gap-6">
        {LANGUAGES.map((lang) => (
          <button
            key={lang.id}
            onClick={() => {
              setLanguage(lang.id)
              onNavigate({ name: 'worldMap' })
            }}
            className="flex w-40 flex-col items-center gap-3 rounded-3xl bg-white/90 p-6 shadow-[0_8px_0_0_rgba(0,0,0,0.15)] transition-transform active:translate-y-2 active:shadow-none"
          >
            <span className="text-6xl">{lang.flag}</span>
            <span className="text-xl font-extrabold text-slate-700">{lang.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
