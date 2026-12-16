/** Small pieces of the same sky, shared by the cover, transitions and footer. */
export function Wordmark() {
  return <><span>Karthik</span><span>Lal!</span></>
}

export function Clouds({ className, count = 4 }: { className: string; count?: number }) {
  return (
    <div className={`clouds ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => <i key={index} className="sky-cloud" />)}
    </div>
  )
}

export function MessengerBird() {
  return (
    <svg className="messenger-bird" viewBox="0 0 196 132" fill="none" stroke="#101225" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path className="bird-streaks" d="M18 63h18M8 75h24m-4 12h14" />
      <path fill="#2676bd" d="M99 52Q91 18 117 6q8 10 0 23 9-7 14-1l-12 25Z" />
      <path fill="#59c9ef" d="M92 55c7-35 57-30 58 5 2 41-62 61-94 17L27 50l31 6-6-15Z" />
      <path fill="#fff9e8" stroke="none" d="M77 89c36-2 24-29 69-32 5 32-42 51-69 32Z" />
      <path className="bird-wing" fill="#388edb" d="M99 65Q63 79 41 23q2-8 29 4-3-21 19 1 13 14 16 27" />
      <path d="M126 50v5" strokeWidth="6" />
      <path d="M114 62h8" stroke="#ff8265" strokeWidth="6" />
      <g transform="rotate(14 156 68)">
        <rect x="128" y="68" width="56" height="39" rx="4" fill="#fffaf0" />
        <path d="m131 71 25 20 25-20" />
        <circle cx="156" cy="89" r="5" fill="#f65838" />
      </g>
      <path fill="#ffd040" d="m144 52 24 12-23 8Z" />
    </svg>
  )
}

export function LoadingFlight() {
  const route = "M36 197 C145 153 169 278 289 225 S407 235 490 153"
  return (
    <>
      <Clouds className="sky-border" />
      <div className="intro-flight" aria-hidden="true">
        <div className="intro-balloon" />
        <div className="intro-light">
          <Luminary night={false} />
          <Luminary night />
        </div>
        <Clouds className="intro-clouds" count={2} />
        <div className="comic-logo"><Wordmark /></div>
        <svg className="intro-route" viewBox="0 0 520 300" fill="none" stroke="currentColor" strokeLinecap="round">
          <path d={route} strokeWidth="2.5" strokeDasharray="6 8" />
          <circle cx="36" cy="197" r="5" strokeWidth="2.5" fill="#ffd040" />
          <g style={{ offsetPath: `path("${route}")` }}>
            <path d="M-51 -8h-21m15 9h-32m36 9h-15" strokeWidth="3" />
            <image href="/art/biplane.webp" x="-57" y="-57" width="114" height="114" />
          </g>
        </svg>
      </div>
    </>
  )
}

export function Luminary({ night }: { night: boolean }) {
  return (
    <svg className="sky-light" viewBox="0 0 160 160" fill="#ffd344" stroke="#101225" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
      {night ? <>
        <path fill="#fff2b5" d="M94 15A66 66 0 1 0 145 98C96 130 42 61 94 15Z" />
        <path fill="#e4b75c" stroke="none" d="M22 52Q15 138 112 135C59 165-6 108 22 52Z" />
        <circle cx="47" cy="54" r="7" fill="#ffd271" stroke="none" />
      </> : <>
        {Array.from({ length:12 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 30} 80 80)`} d="M71 24L80 3L89 24Z" />
        ))}
        <circle cx="80" cy="80" r="52" />
        <path stroke="white" fill="none" strokeWidth="7" strokeLinecap="round" d="M46 57Q54 45 68 42" />
      </>}
      <g transform={night ? "translate(-21 10) scale(.94)" : undefined} strokeLinecap="round">
        <path d="M62 76v7m36-7v7" strokeWidth="6" />
        <path d="M70 91Q80 104 90 91" fill="none" />
        <g fill="#ff8e68" stroke="none"><ellipse cx="53" cy="89" rx="7" ry="4"/><ellipse cx="107" cy="89" rx="7" ry="4"/></g>
      </g>
    </svg>
  )
}
