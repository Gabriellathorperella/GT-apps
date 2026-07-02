import { useCallback, useRef } from 'react'
import { useProgress } from '../store/progress'

let cachedVoices: SpeechSynthesisVoice[] = []
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const loadVoices = () => {
    cachedVoices = window.speechSynthesis.getVoices()
  }
  loadVoices()
  window.speechSynthesis.onvoiceschanged = loadVoices
}

function pickVoice(lang: string): SpeechSynthesisVoice | undefined {
  const exact = cachedVoices.find((v) => v.lang === lang)
  if (exact) return exact
  const prefix = lang.split('-')[0]
  return cachedVoices.find((v) => v.lang.startsWith(prefix))
}

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

/** Wraps SpeechSynthesis so the mascot can speak words and phrases aloud. */
export function useSpeak() {
  const speakingRef = useRef(false)

  const speak = useCallback(
    (text: string, lang = 'en-US', opts?: { rate?: number; onEnd?: () => void; onStart?: () => void }) => {
      if (!isSpeechSupported() || useProgress.getState().muted) {
        opts?.onEnd?.()
        return
      }
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang
      utterance.rate = opts?.rate ?? 0.85
      utterance.pitch = 1.15
      const voice = pickVoice(lang)
      if (voice) utterance.voice = voice
      utterance.onstart = () => {
        speakingRef.current = true
        opts?.onStart?.()
      }
      utterance.onend = () => {
        speakingRef.current = false
        opts?.onEnd?.()
      }
      utterance.onerror = () => {
        speakingRef.current = false
        opts?.onEnd?.()
      }
      window.speechSynthesis.speak(utterance)
    },
    [],
  )

  const stop = useCallback(() => {
    if (isSpeechSupported()) window.speechSynthesis.cancel()
  }, [])

  return { speak, stop, isSpeaking: () => speakingRef.current }
}
