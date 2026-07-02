import { useEffect, useRef, useState } from 'react'
import { Mascot } from '../../components/Mascot'
import { useSpeak } from '../../hooks/useSpeak'
import { useListen, isListenSupported, isMicPermissionDenied } from '../../hooks/useListen'
import { roughlyMatches } from '../../utils/text'
import type { Word } from '../../data/vocabulary'
import type { Language } from '../../data/languages'

interface RepeatRoundProps {
  word: Word
  language: Language
  onComplete: (perfect: boolean) => void
}

export function RepeatRound({ word, language, onComplete }: RepeatRoundProps) {
  const { speak } = useSpeak()
  const { listen, cancel, status, setStatus } = useListen(language.ttsLang)
  const [talking, setTalking] = useState(false)
  const [result, setResult] = useState<'perfect' | 'ok' | null>(null)
  const supported = isListenSupported() && !isMicPermissionDenied()
  const timeoutRef = useRef<number | undefined>(undefined)

  const playPrompt = () => {
    setTalking(true)
    speak(word.translations[language.id], language.ttsLang, { onEnd: () => setTalking(false) })
  }

  useEffect(() => {
    setResult(null)
    setStatus(supported ? 'idle' : 'unsupported')
    const t = setTimeout(playPrompt, 350)
    return () => {
      clearTimeout(t)
      clearTimeout(timeoutRef.current)
      cancel()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word.id])

  const finish = (perfect: boolean) => {
    setResult(perfect ? 'perfect' : 'ok')
    speak(perfect ? 'Perfect pronunciation!' : 'Great try!', 'en-US')
    setTimeout(() => onComplete(perfect), 1100)
  }

  const handleMicTap = () => {
    if (result) return
    let handled = false
    // Safety net: some sandboxed browsers silently withhold the mic permission
    // prompt and SpeechRecognition never fires error/end, so force a fallback.
    timeoutRef.current = window.setTimeout(() => {
      if (handled) return
      handled = true
      cancel()
      finish(false)
    }, 6000)
    listen(
      (transcript) => {
        if (handled) return
        handled = true
        clearTimeout(timeoutRef.current)
        finish(roughlyMatches(transcript, word.translations[language.id]))
      },
      () => {
        if (handled) return
        handled = true
        clearTimeout(timeoutRef.current)
        finish(false)
      },
    )
  }

  return (
    <div className="flex h-full flex-col items-center justify-between px-6 py-6">
      <div className="flex flex-col items-center gap-2">
        <Mascot mood={talking ? 'talking' : result ? 'happy' : 'idle'} size={110} />
        <button
          onClick={playPrompt}
          className="rounded-full bg-white/90 px-5 py-2 text-lg font-bold text-slate-600 shadow-md"
        >
          🔊 Hear again
        </button>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="flex h-40 w-40 items-center justify-center rounded-3xl bg-white text-8xl shadow-[0_6px_0_0_rgba(0,0,0,0.15)]">
          {word.emoji}
        </div>
        <div className="text-2xl font-bold text-slate-500">{word.translations[language.id]}</div>
      </div>

      {supported ? (
        <button
          onClick={handleMicTap}
          disabled={!!result}
          aria-label="Tap to speak"
          className={`flex h-24 w-24 items-center justify-center rounded-full text-5xl shadow-[0_6px_0_0_rgba(0,0,0,0.2)] transition-all active:translate-y-1 active:shadow-none disabled:opacity-60 ${
            status === 'listening' ? 'animate-pulse bg-red-400' : 'bg-pink-400'
          }`}
        >
          🎤
        </button>
      ) : (
        <button
          onClick={() => finish(false)}
          disabled={!!result}
          className="rounded-full bg-pink-400 px-8 py-4 text-xl font-extrabold text-white shadow-[0_6px_0_0_rgba(0,0,0,0.2)] active:translate-y-1 active:shadow-none"
        >
          🗣️ I said it!
        </button>
      )}
    </div>
  )
}
