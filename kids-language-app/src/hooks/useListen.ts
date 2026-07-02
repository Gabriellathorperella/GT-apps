import { useCallback, useRef, useState } from 'react'

interface SpeechRecognitionResultLike {
  transcript: string
}
interface SpeechRecognitionEventLike extends Event {
  results: { [index: number]: { [index: number]: SpeechRecognitionResultLike }; length: number }
}
interface SpeechRecognitionErrorEventLike extends Event {
  error: string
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
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null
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

// Once the browser reports the mic permission is denied/blocked, stop offering
// the mic for the rest of the session so kids aren't stuck tapping a dead button.
let micPermissionDenied = false

export function isMicPermissionDenied() {
  return micPermissionDenied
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

      // onend always fires after onresult/onerror; settled guards against
      // calling onDone a second time once a result already completed the round.
      let settled = false

      recognition.onresult = (event) => {
        settled = true
        const transcript = event.results[0]?.[0]?.transcript ?? ''
        setStatus('heard')
        onResult(transcript)
      }
      recognition.onerror = (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          micPermissionDenied = true
        }
        setStatus('error')
      }
      recognition.onend = () => {
        if (!settled) {
          settled = true
          onDone?.()
        }
      }

      setStatus('listening')
      try {
        recognition.start()
      } catch {
        settled = true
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
