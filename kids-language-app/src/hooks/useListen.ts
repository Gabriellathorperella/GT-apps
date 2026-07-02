import { useCallback, useRef, useState } from 'react'

interface SpeechRecognitionResultLike {
  transcript: string
}
interface SpeechRecognitionEventLike extends Event {
  results: { [index: number]: { [index: number]: SpeechRecognitionResultLike }; length: number }
}
interface SpeechRecognitionLike extends EventTarget {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  continuous: boolean
  start: () => void
  stop: () => void
  abort: () => void
  onresult: ((event: SpeechRecognitionEventLike) => void) | null
  onerror: ((event: Event) => void) | null
  onend: (() => void) | null
}
type SpeechRecognitionCtor = new () => SpeechRecognitionLike

function getRecognitionCtor(): SpeechRecognitionCtor | undefined {
  if (typeof window === 'undefined') return undefined
  const w = window as unknown as Record<string, unknown>
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition) as SpeechRecognitionCtor | undefined
}

export function isListenSupported() {
  return getRecognitionCtor() !== undefined
}

export type ListenStatus = 'idle' | 'listening' | 'heard' | 'unsupported' | 'error'

/** Wraps SpeechRecognition so a child can attempt to say a word back to the mascot. */
export function useListen(lang: string) {
  const [status, setStatus] = useState<ListenStatus>(isListenSupported() ? 'idle' : 'unsupported')
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)

  const listen = useCallback(
    (onResult: (transcript: string) => void, onDone?: () => void) => {
      const Ctor = getRecognitionCtor()
      if (!Ctor) {
        setStatus('unsupported')
        onDone?.()
        return
      }
      const recognition = new Ctor()
      recognitionRef.current = recognition
      recognition.lang = lang
      recognition.interimResults = false
      recognition.maxAlternatives = 3
      recognition.continuous = false

      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript ?? ''
        setStatus('heard')
        onResult(transcript)
      }
      recognition.onerror = () => {
        setStatus('error')
      }
      recognition.onend = () => {
        onDone?.()
      }

      setStatus('listening')
      try {
        recognition.start()
      } catch {
        setStatus('error')
        onDone?.()
      }
    },
    [lang],
  )

  const cancel = useCallback(() => {
    recognitionRef.current?.abort()
  }, [])

  return { listen, cancel, status, setStatus }
}
