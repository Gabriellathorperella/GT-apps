import { useMemo, useState } from 'react'
import { BigButton } from '../components/ui/BigButton'
import { WORLDS } from '../data/vocabulary'
import { LANGUAGES } from '../data/languages'
import { useProgress, LEVELS_PER_WORLD } from '../store/progress'
import type { Navigate } from './types'

function useGate() {
  const [a, b] = useMemo(() => [2 + Math.floor(Math.random() * 6), 2 + Math.floor(Math.random() * 6)], [])
  return { a, b, answer: a + b }
}

export function ParentCornerScreen({ onNavigate }: { onNavigate: Navigate }) {
  const [unlocked, setUnlocked] = useState(false)
  const [input, setInput] = useState('')
  const [wrong, setWrong] = useState(false)
  const gate = useGate()

  const language = useProgress((s) => s.language)
  const muted = useProgress((s) => s.muted)
  const toggleMuted = useProgress((s) => s.toggleMuted)
  const worldStarTotal = useProgress((s) => s.worldStarTotal)
  const resetProgress = useProgress((s) => s.resetProgress)
  const [confirmReset, setConfirmReset] = useState(false)

  const totalStars = WORLDS.reduce((sum, w) => sum + worldStarTotal(w.id), 0)
  const maxStars = WORLDS.length * LEVELS_PER_WORLD * 3
  const langName = LANGUAGES.find((l) => l.id === language)?.name ?? 'None yet'

  const submit = () => {
    if (Number(input) === gate.answer) {
      setUnlocked(true)
    } else {
      setWrong(true)
      setInput('')
      setTimeout(() => setWrong(false), 500)
    }
  }

  if (!unlocked) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-6 bg-slate-100 px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Parents only</p>
        <p className={`text-2xl font-bold text-slate-700 ${wrong ? 'animate-wiggle' : ''}`}>
          What is {gate.a} + {gate.b}?
        </p>
        <input
          type="number"
          inputMode="numeric"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-32 rounded-xl border-2 border-slate-300 px-4 py-2 text-center text-2xl"
          autoFocus
        />
        <div className="flex gap-3">
          <BigButton color="blue" className="px-6 py-2 text-base" onClick={submit}>
            Enter
          </BigButton>
          <BigButton color="white" className="px-6 py-2 text-base" onClick={() => onNavigate({ name: 'home' })}>
            Back
          </BigButton>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col gap-6 bg-slate-100 px-6 py-8">
      <h1 className="text-2xl font-extrabold text-slate-700">Parent Corner</h1>

      <div className="rounded-2xl bg-white p-4 shadow">
        <div className="mb-1 text-sm font-semibold text-slate-400">Learning</div>
        <div className="text-lg font-bold text-slate-700">{langName}</div>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow">
        <div className="mb-1 text-sm font-semibold text-slate-400">Total progress</div>
        <div className="text-lg font-bold text-slate-700">
          {totalStars} / {maxStars} stars
        </div>
      </div>

      <div className="flex items-center justify-between rounded-2xl bg-white p-4 shadow">
        <div className="text-lg font-bold text-slate-700">Sound</div>
        <BigButton color={muted ? 'white' : 'green'} className="px-5 py-2 text-base" onClick={toggleMuted}>
          {muted ? '🔇 Muted' : '🔊 On'}
        </BigButton>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow">
        {confirmReset ? (
          <div className="flex flex-col gap-3">
            <p className="font-semibold text-slate-600">Erase all progress? This can't be undone.</p>
            <div className="flex gap-3">
              <BigButton
                color="pink"
                className="px-5 py-2 text-base"
                onClick={() => {
                  resetProgress()
                  setConfirmReset(false)
                  onNavigate({ name: 'home' })
                }}
              >
                Yes, erase
              </BigButton>
              <BigButton color="white" className="px-5 py-2 text-base" onClick={() => setConfirmReset(false)}>
                Cancel
              </BigButton>
            </div>
          </div>
        ) : (
          <BigButton color="pink" className="px-5 py-2 text-base" onClick={() => setConfirmReset(true)}>
            Reset progress
          </BigButton>
        )}
      </div>

      <BigButton color="yellow" className="mt-auto px-6 py-3 text-lg" onClick={() => onNavigate({ name: 'home' })}>
        Done
      </BigButton>
    </div>
  )
}
