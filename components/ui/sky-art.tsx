/** Small pieces of the same sky, shared by the cover, transitions and footer. */
export function Wordmark() {
  return <><span>Karthik</span><span>Lal!</span></>
}

export function Clouds({ className, count = 4, children }: { className: string; count?: number; children?: React.ReactNode }) {
  return (
    <div className={`clouds ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => <i key={index} className="sky-cloud" />)}
      {children}
    </div>
  )
}

const flightPath = "M24 160 C76 219 106 139 66 144 C20 151 119 232 307 206 S507 203 564 127"

export function LostFlight() {
  return (
    <svg className="lost-flight" viewBox="0 0 600 240" fill="none" stroke="currentColor" strokeLinecap="round">
      <path d={flightPath} strokeDasharray="5 8" strokeWidth="2.5" />
      <circle cx="24" cy="160" r="5" fill="#ffd040" strokeWidth="3" />
      <g style={{ offsetPath: `path("${flightPath}")` }}>
        <image href="/art/biplane.webp" x="-72" y="-72" width="144" height="144" />
      </g>
    </svg>
  )
}

export function FlightAccents() {
  return (
    <svg aria-hidden="true" className="flight-accents" viewBox="0 0 256 256" stroke="var(--ink)" strokeLinejoin="round" strokeLinecap="round">
      <g className="flight-streaks" strokeWidth="6">
        <path d="M-35 122L22 115M-78 151L18 139M-21 168L32 160" />
        <path stroke="var(--sun)" d="M-64 149L-14 143" strokeWidth="3" />
      </g>
      <g className="flight-rays" fill="var(--sun)" strokeWidth="4">
        <path d="M98 24L67 -9L85 -18Z M119 14L114 -32L134 -28Z M144 19L163 -16L175 -5Z" />
      </g>
      <g className="flight-smoke" strokeWidth="2.5">
        <path fill="#8391a5" d="M154 202C119 227 104 188 76 204C43 222 25 195 49 179C34 200 54 205 69 193C100 169 121 220 154 202Z" />
        <path fill="#bdc8d6" d="M142 212C116 238 92 198 66 226C95 207 116 250 142 212Z" />
      </g>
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
          <circle cx="36" cy="197" r="5" strokeWidth="2.5" fill="var(--sun)" />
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
    <svg className="sky-light" viewBox="0 0 160 160" fill="var(--sun)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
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
