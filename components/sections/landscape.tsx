type Scene =
  | "post-office" | "construction" | "books" | "castle" | "fort" | "bakery" | "court"
  | "launch" | "typewriter" | "camp" | "crossroads" | "repairs"
  | "about-waterfall" | "viaduct" | "windfarm" | "railway" | "summit" | "backwaters" | "village"

function Windfarm() {
  return [[481, .6], [635, .8], [800, .5]].map(([x, scale]) => (
    <g key={x} transform={`translate(${x} ${151 - 96 * scale}) scale(${scale})`}>
      <g className="mill-rotor">
        {[18, 138, 258].map(angle => (
          <path key={angle} transform={`rotate(${angle})`} d="M0 0L-7-39 0-78 6-32Z" fill="white" />
        ))}
        <circle r="9" fill="var(--icon-coral)" />
      </g>
    </g>
  ))
}

function Train() {
  return (
    <g className="rail-cars">
      {[547, 646, 745].map((x, index) => (
        <g key={x} transform={`translate(${x} 85)`}>
          <rect width="97" height="41" rx="9" fill={index === 2 ? "var(--tomato)" : "var(--sun)"} />
          {[7, 29, 51, 73].map(left => <rect key={left} x={left} y="7" width="17" height="17" rx="3" fill="var(--aqua)" />)}
          <circle cx="19" cy="41" r="7" />
          <circle cx="74" cy="41" r="7" />
        </g>
      ))}
    </g>
  )
}

function Boats() {
  return (
    <>
      <g transform="translate(610 159)">
        <g className="houseboat">
          {/* Extend the cabin behind the curved hull so the water never shows through. */}
          <rect x="-110" y="-62" width="220" height="48" fill="var(--peach)" />
          {[-92, -60, -28, 4, 36, 68].map(x => (
            <g key={x} transform={`translate(${x} -54)`}>
              <rect width="24" height="28" rx="4" fill="var(--icon-cream)" />
              <path d="M1 7H23" strokeWidth="2" />
            </g>
          ))}
          <path d="M-119-58Q-110-90-62-90H62Q110-90 119-58Z" fill="var(--sun)" />
          <path d="M-83-59Q-79-81-62-90M83-59Q79-81 62-90M-35-59L-30-90M35-59L30-90" fill="none" strokeWidth="2" />
          <path d="M-116-63H116" stroke="var(--icon-coral)" />
          <path d="M-150-35Q0-13 150-40L109 0H-104Z" />
          <path d="M-116-19Q0-8 119-22" fill="none" stroke="var(--icon-coral)" />
        </g>
      </g>
      <g transform="translate(953 156) scale(.53)">
        <g className="sailboat">
          <path d="M-61-16H59L39 0H-37Z" fill="var(--tomato)" />
          <path d="M0-18V-111M-6-102L-49-25H-6Z" fill="white" />
          <path d="M7-90L47-26H7Z" fill="var(--sun)" />
          <path d="M0-111L27-104 0-96Z" fill="var(--icon-coral)" />
        </g>
      </g>
    </>
  )
}

function PageDetail({ scene }: { scene: Scene }) {
  switch (scene) {
    case "post-office":
      return <g transform="translate(607 55) rotate(-12)">
        <g className="airmail">
          <rect x="-29" y="-18" width="58" height="36" rx="4" fill="white" />
          <path d="M-26 15L0-6 26 15M-27-16L0 6 27-16M-42-11H-58M-41 2H-73" fill="none" />
          <circle r="5" cy="5" fill="var(--tomato)" />
        </g>
      </g>
    case "construction":
      return <g transform="translate(796 43)">
        <g className="crane-load">
          <path d="M0 0V24L-33 50H33L0 24" fill="none" />
          <rect x="-40" y="50" width="80" height="32" rx="3" fill="var(--icon-coral)" />
          <path d="M-25 57V75M-13 57V75M0 57V75M13 57V75M25 57V75" />
        </g>
      </g>
    case "books":
      return <g transform="translate(563 77)">
        <g className="quill">
          <path d="M0 14Q-74-17-60-65Q-13-61-10-29L-24-30L-8-20Z" fill="var(--sun)" />
          <path d="M-49-49L0 24" />
        </g>
      </g>
    case "castle":
    case "camp":
      return <g className="fireflies" fill="var(--sun)" strokeWidth="2">
        <path d="M612 38q1 14 12 15-11 1-12 15-1-14-12-15 11-1 12-15Z" />
        <circle cx="646" cy="31" r="5" /><circle cx="916" cy="75" r="5" />
      </g>
    case "fort":
    case "court":
      return <g transform={scene === "fort" ? "translate(578 33)" : "translate(831 134)"}>
        <path d={scene === "fort" ? "M0 0V-26" : "M0 0V-96"} />
        <g transform={scene === "fort" ? "translate(0 -26)" : "translate(0 -96)"}>
          <path className="pennant" d="M0 0L51 11 0 23Z" fill="var(--tomato)" />
        </g>
      </g>
    case "bakery":
      return <path className="oven-steam" d="M794 29q-11-9 1-21m12 18q9-8 2-17" fill="none" stroke="var(--sheet-ink)" strokeDasharray="9 8" />
    case "launch":
      return <g transform="translate(735 125)">
        <g className="rocket-launch">
          <path d="M-10 0L0 27 10 0Z" fill="var(--sun)" />
          <path d="M-18-43Q-43-28-41 7L0-11 41 7Q43-28 18-43Z" fill="var(--tomato)" />
          <path d="M-16 0Q-36-59 0-94Q36-59 16 0Z" fill="white" />
          <path d="M-14-75L0-94 14-75Z" fill="var(--icon-coral)" />
          <circle cy="-49" r="12" fill="var(--icon-blue)" />
        </g>
      </g>
    case "typewriter":
      return <path className="typing" d="M654 57H731" strokeDasharray="78" />
    case "repairs":
      return <path className="signal" d="M686 12L663 8M754 12L777 8M686 28L665 39M754 28L775 39" stroke="var(--sheet-ink)" strokeWidth="5" />
  }
  return null
}

export default function Landscape({ scene }: { scene: Scene }) {
  const falls = scene === "about-waterfall"
  return (
    <div className={`landscape ${scene}`} aria-hidden="true">
      {/* The backdrop and moving details share the original drawing coordinates. */}
      <svg className="landscape-stage" viewBox={falls ? "0 0 1440 200" : "0 0 1440 180"}
        style={{ backgroundImage: `url(/art/${scene}.webp)` }}
        fill="var(--ink)" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <PageDetail scene={scene} />
        {scene === "windfarm" && <Windfarm />}
        {scene === "railway" && <Train />}
        {scene === "backwaters" && <Boats />}
        {falls && <path className="cascade" stroke="var(--icon-blue)" fill="none" strokeDasharray="17 22"
          d="M411 72q-12 17-12 62M431 78l-7 57M461 100l13 43M376 122l-16 34" />}
        <path className="ripples" stroke="white" strokeDasharray="36 54 14 72" d={falls ? "M685 189H1060" : "M395 173H1045"} />
      </svg>
      <svg className="landscape-birds" viewBox="0 0 120 60" fill="none" stroke="var(--sheet-ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {["translate(32 35) rotate(-9)", "translate(94 17) scale(.8)", "translate(88 49) scale(.7)"].map(position => (
          <g key={position} transform={position}>
            <path d="M0 0Q-10-13-23-9" />
            <path d="M0 0Q10-13 23-9" />
          </g>
        ))}
      </svg>
    </div>
  )
}
