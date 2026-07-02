export type MascotMood = 'idle' | 'talking' | 'happy' | 'excited' | 'thinking'

interface MascotProps {
  mood?: MascotMood
  size?: number
  reaction?: string
  className?: string
}

/** Milo the fox: a fully hand-drawn SVG character, no external art assets. */
export function Mascot({ mood = 'idle', size = 160, reaction, className = '' }: MascotProps) {
  const talking = mood === 'talking'
  const excited = mood === 'excited'
  const happy = mood === 'happy' || excited

  return (
    <div
      className={`relative inline-block ${mood === 'idle' ? 'animate-mascot-bob' : ''} ${excited ? 'animate-mascot-jump' : ''} ${className}`}
      style={{ width: size, height: size }}
    >
      {reaction && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-2xl shadow-lg animate-pop-in">
          {reaction}
        </div>
      )}
      <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label="Milo the fox">
        {/* ears */}
        <path d="M45 60 L20 10 L75 45 Z" fill="#F0883E" />
        <path d="M155 60 L180 10 L125 45 Z" fill="#F0883E" />
        <path d="M48 52 L34 24 L66 44 Z" fill="#FCE3C6" />
        <path d="M152 52 L166 24 L134 44 Z" fill="#FCE3C6" />

        {/* head */}
        <ellipse cx="100" cy="105" rx="72" ry="65" fill="#F5934B" />
        {/* muzzle */}
        <ellipse cx="100" cy="128" rx="38" ry="28" fill="#FCE3C6" />

        {/* cheeks */}
        {happy && (
          <>
            <ellipse cx="52" cy="118" rx="12" ry="8" fill="#FFB6A3" opacity="0.8" />
            <ellipse cx="148" cy="118" rx="12" ry="8" fill="#FFB6A3" opacity="0.8" />
          </>
        )}

        {/* eyes */}
        <g className="animate-mascot-blink" style={{ transformOrigin: '75px 95px' }}>
          <circle cx="75" cy="95" r="10" fill="#2B2B2B" />
          <circle cx="72" cy="91" r="3" fill="#fff" />
        </g>
        <g className="animate-mascot-blink" style={{ transformOrigin: '125px 95px' }}>
          <circle cx="125" cy="95" r="10" fill="#2B2B2B" />
          <circle cx="122" cy="91" r="3" fill="#fff" />
        </g>

        {/* eyebrows for thinking */}
        {mood === 'thinking' && (
          <>
            <path d="M62 78 Q75 70 88 80" stroke="#2B2B2B" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M112 80 Q125 70 138 78" stroke="#2B2B2B" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        )}

        {/* nose */}
        <ellipse cx="100" cy="120" rx="9" ry="6" fill="#2B2B2B" />

        {/* mouth */}
        {talking ? (
          <ellipse cx="100" cy="140" rx="12" ry="10" fill="#7A2E1D" className="animate-mascot-talk" />
        ) : happy ? (
          <path d="M82 136 Q100 154 118 136" stroke="#7A2E1D" strokeWidth="4" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M86 138 Q100 146 114 138" stroke="#7A2E1D" strokeWidth="4" fill="none" strokeLinecap="round" />
        )}

        {/* tuft */}
        <path d="M100 40 L92 20 L108 20 Z" fill="#FCE3C6" />
      </svg>
    </div>
  )
}
