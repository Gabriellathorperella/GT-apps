import { useEffect, useMemo, useState } from 'react'
import { Mascot } from '../../components/Mascot'
import { useSpeak } from '../../hooks/useSpeak'
import type { Word } from '../../data/vocabulary'
import { distractorsFor } from '../../data/levels'
import type { Language } from '../../data/languages'

interface ChooseRoundProps {
  word: Word
  worldId: string
  language: Language
  onComplete: (perfect: boolean) => void
}

export function ChooseRound({ word, worldId, language, onComplete }: ChooseRoundProps) {
  const { speak } = useSpeak()
  const [talking, setTalking] = useState(false)
  const [wrongId, setWrongId] = useState<string | null>(null)
  const [correctId, setCorrectId] = useState<string | null>(null)
  const [madeMistake, setMadeMistake] = useState(false)

  const options = useMemo(() => {
    const distractors = distractorsFor(worldId, word.id, 2)
    return [word, ...distractors].sort(() => Math.random() - 0.5)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word.id])

  const playPrompt = () => {
    setTalking(true)
    speak(word.translations[language.id], language.ttsLang, { onEnd: () => setTalking(false) })
  }

  useEffect(() => {
    setWrongId(null)
    setCorrectId(null)
    setMadeMistake(false)
    const t = setTimeout(playPrompt, 350)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word.id])

  const handleTap = (option: Word) => {
    if (correctId) return
    if (option.id === word.id) {
      setCorrectId(option.id)
      speak(madeMistake ? 'Good job!' : 'Yes! Perfect!', 'en-US')
      setTimeout(() => onComplete(!madeMistake), 900)
    } else {
      setWrongId(option.id)
      setMadeMistake(true)
      setTimeout(() => setWrongId(null), 500)
    }
  }

  return (
    <div className="flex h-full flex-col items-center justify-between px-6 py-6">
      <div className="flex flex-col items-center gap-2">
        <Mascot mood={talking ? 'talking' : 'idle'} size={110} />
        <button
          onClick={playPrompt}
          className="rounded-full bg-white/90 px-5 py-2 text-lg font-bold text-slate-600 shadow-md"
        >
          🔊 Hear again
        </button>
      </div>

      <div className="grid w-full max-w-md grid-cols-3 gap-4">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => handleTap(opt)}
            className={`flex aspect-square items-center justify-center rounded-3xl bg-white text-6xl shadow-[0_6px_0_0_rgba(0,0,0,0.15)] transition-all active:translate-y-1 active:shadow-none ${
              wrongId === opt.id ? 'animate-wiggle bg-red-100' : ''
            } ${correctId === opt.id ? 'scale-110 bg-emerald-200' : ''}`}
          >
            {opt.emoji}
          </button>
        ))}
      </div>

      <div className="h-10" />
    </div>
  )
}
