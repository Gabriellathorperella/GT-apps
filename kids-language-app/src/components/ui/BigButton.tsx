import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface BigButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  color?: 'yellow' | 'green' | 'blue' | 'pink' | 'white'
}

const COLORS: Record<string, string> = {
  yellow: 'bg-yellow-400 hover:bg-yellow-300 text-amber-950 shadow-yellow-600/50',
  green: 'bg-emerald-400 hover:bg-emerald-300 text-emerald-950 shadow-emerald-600/50',
  blue: 'bg-sky-400 hover:bg-sky-300 text-sky-950 shadow-sky-600/50',
  pink: 'bg-pink-400 hover:bg-pink-300 text-pink-950 shadow-pink-600/50',
  white: 'bg-white hover:bg-slate-50 text-slate-700 shadow-slate-400/50',
}

export function BigButton({ children, color = 'yellow', className = '', ...rest }: BigButtonProps) {
  return (
    <button
      className={`rounded-full font-extrabold shadow-[0_8px_0_0] active:translate-y-2 active:shadow-none transition-all duration-100 disabled:opacity-50 disabled:pointer-events-none ${COLORS[color]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
