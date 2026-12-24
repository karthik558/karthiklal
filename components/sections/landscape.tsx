type Scene = "about-waterfall" | "viaduct" | "windfarm" | "railway" | "summit" | "backwaters" | "village"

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
          <path d="M-150-31Q0-15 150-37L109 0H-104Z" />
          <path d="M-117-29V-48Q-110-88-58-88H60Q103-88 114-51V-29Z" fill="var(--sun)" />
          <path d="M-110-60H108M-81-63Q-77-80-60-87M81-62Q77-82 60-87" fill="none" />
          {[-92, -60, -28, 4, 36, 68].map(x => <rect key={x} x={x} y="-55" width="24" height="25" rx="3" fill="var(--icon-cream)" />)}
          <path d="M-103-15H104" stroke="var(--icon-coral)" />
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

export default function Landscape({ scene }: { scene: Scene }) {
  const falls = scene === "about-waterfall"
  return (
    <div className={`landscape ${scene}`} aria-hidden="true">
      {/* The backdrop and moving details share the original drawing coordinates. */}
      <svg className="landscape-stage" viewBox={falls ? "0 0 1440 200" : "0 0 1440 180"}
        style={{ backgroundImage: `url(/art/${scene}.webp)` }}
        fill="var(--ink)" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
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
