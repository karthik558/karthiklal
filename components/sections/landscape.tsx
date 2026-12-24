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
          {[19, 74].map(hub => (
            <g key={hub} transform={`translate(${hub} 41)`}>
              <circle r="7" />
              <path className="rail-spoke" d="M-5 0H5" stroke="white" />
            </g>
          ))}
        </g>
      ))}
    </g>
  )
}

function Waterfall() {
  return (
    <g fill="none">
      <path fill="var(--aqua)" stroke="none"
        d="M421 65Q409 89 406 119Q420 86 421 65M448 80Q450 129 466 143Q453 116 448 80" />
      <g className="cascade" stroke="var(--icon-blue)" strokeWidth="3.5" strokeDasharray="19 29">
        <path d="M395 65C363 85 392 112 357 158M417 75Q406 107 400 151M438 92Q438 120 426 157M455 78Q457 111 481 146" />
        <path stroke="white" strokeWidth="5" d="M401 97Q388 142 377 158M445 108L436 159M464 119L470 148" />
      </g>
      <g className="water-spray" fill="white" stroke="var(--icon-blue)" strokeWidth="2">
        <circle cx="367" cy="157" r="4" />
        <circle cx="387" cy="163" r="2.5" />
        <circle cx="450" cy="154" r="3" />
        <circle cx="472" cy="150" r="4" />
      </g>
    </g>
  )
}

function River({ scene }: { scene: Scene }) {
  const falls = scene === "about-waterfall"
  // The railway piers leave space for only the lower current.
  const start = falls ? 715 : 411
  const wave = "q19 -5 38 0t38 0".repeat(falls ? 4 : 8)
  return (
    <g className="ripples" fill="none" transform={falls ? "translate(0 20)" : undefined}>
      {scene !== "railway" && (
        <path className="river-current river-current-far" d={`M${start} 164${wave}`} stroke="#319fc8" strokeOpacity=".65"
          strokeWidth="2.5" strokeDasharray="24 52 8 76" />
      )}
      <path className="river-current" d={`M${start} 173${wave}`} stroke="white"
        strokeWidth="3.5" strokeDasharray="32 47 12 69" />
    </g>
  )
}

function Boats() {
  return (
    <>
      <g transform="translate(610 159)">
        <g className="houseboat">
          <path className="boat-wake" d="M-148 5q14-5 28 0t28 0M88 4q14-6 28 0t20 0" fill="none" stroke="white" />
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
          <path className="boat-wake" d="M-59 6q12-5 24 0t24 0M20 6q12-5 24 0t24 0" fill="none" stroke="white" strokeWidth="5" />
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
    case "viaduct":
      return <g transform="translate(561 112)">
        <g className="bridge-bus">
          <rect x="-34" y="-34" width="68" height="30" rx="7" fill="var(--sun)" />
          <path d="M-33-13H33V-6H-33Z" fill="var(--icon-coral)" stroke="none" />
          <path d="M-25-27H9V-16H-25ZM-8-27V-16M18-27H33V-16H18Z" fill="var(--aqua)" />
          {[-20, 21].map(x => <circle key={x} cx={x} cy="-5" r="6" />)}
        </g>
      </g>
    case "railway":
      return <g transform="translate(473 80)">
        <path d="M0 49V0" strokeWidth="6" />
        <rect x="-11" y="-28" width="22" height="40" rx="9" />
        <circle className="rail-stop" cy="-17" r="6" fill="var(--icon-coral)" stroke="none" />
        <circle className="rail-go" r="6" fill="#77f1c3" stroke="none" />
      </g>
    case "summit":
      return <>
        <g transform="translate(919 44) rotate(-22)">
          <g className="scope-lens">
            <path d="M0-10H29V10H0Z" fill="var(--peach)" />
            <rect x="24" y="-14" width="10" height="28" rx="3" fill="var(--aqua)" />
          </g>
          <rect x="-10" y="-18" width="14" height="36" rx="3" fill="var(--icon-coral)" />
        </g>
        <path className="scope-stars" fill="var(--sun)" strokeWidth="2" d="M984 10l4 10 9 4-9 3-4 10-4-10-9-3 9-4ZM732 27l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" />
      </>
    case "village":
      return <>
        <path className="window-light" stroke="none" fill="var(--sun)" d="M714 113h18v21h-18zM787 113h18v21h-18zM617 128h10v12h-10zM663 128h10v12h-10zM853 124h12v14h-12zM907 124h12v14h-12z" />
        <g transform="translate(760 151)" strokeWidth="2.5">
          <path d="M-10 0V-10Q0-19 10-10V0Z" fill="var(--aqua)" />
          <g transform="translate(8 -10)">
            <path className="neighbor-wave" d="M0 0Q9 2 10-10m-2 0a4 4 0 1 1 5 0Z" fill="var(--peach)" />
          </g>
          <circle cy="-22" r="10" fill="var(--peach)" />
          <path d="M-11-22Q-12-36 0-34Q10-34 11-25L3-28Q-2-23-11-22Z" />
          <path d="M-4-21v1m8-1v1m-6 3q2 2 4 0" fill="none" strokeWidth="1.6" />
        </g>
      </>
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
          <path d="M0 0V24L-33 50H33L0 24" fill="none" stroke="var(--sheet-ink)" />
          <rect x="-40" y="50" width="80" height="32" rx="3" fill="var(--icon-coral)" />
          <path d="M-25 57V75M-13 57V75M0 57V75M13 57V75M25 57V75" />
        </g>
      </g>
    case "books":
      return <>
        <g transform="translate(710 60)">
          <path vectorEffect="non-scaling-stroke" strokeWidth="1.6" className="book-leaf" d="M0 0V-8Q50-47 118-40L94 0Z" fill="white" />
        </g>
        <g transform="translate(563 77)">
          <g className="quill">
            <path d="M0 14Q-74-17-60-65Q-13-61-10-29L-24-30L-8-20Z" fill="var(--sun)" />
            <path d="M-49-49L0 24" />
          </g>
        </g>
      </>
    case "castle":
    case "camp":
      return <g className="fireflies" fill="var(--sun)" strokeWidth="2">
        <path d="M612 38q1 14 12 15-11 1-12 15-1-14-12-15 11-1 12-15Z" />
        <circle cx="646" cy="31" r="5" /><circle cx="916" cy="75" r="5" />
      </g>
    case "fort":
    case "court":
      return <g transform={scene === "fort" ? "translate(578 33)" : "translate(831 134)"}>
        {scene === "fort" && <g transform="translate(102 40)">
          <rect x="-22" y="-33" width="44" height="34" fill="var(--sun)" stroke="none" />
          <path className="fort-shackle" d="M-17 0V-8a17 17 0 0 1 34 0V0" strokeWidth="7" fill="none" />
          <path d="M-20 1H20" strokeWidth="3" />
        </g>}
        <path d={scene === "fort" ? "M0 0V-26" : "M0 0V-96"} />
        <g transform={scene === "fort" ? "translate(0 -26)" : "translate(0 -96)"}>
          <path className="pennant" d="M0 0L51 11 0 23Z" fill="var(--tomato)" />
        </g>
      </g>
    case "bakery":
      return <>
        <path className="window-light" fill="var(--sun)" stroke="none" d="M771 99h26v19h-26z" />
        <path className="oven-steam" d="M787 32q-9-6 0-14t0-14m10 28q-9-6 0-14t0-14m10 28q-9-6 0-14t0-14" fill="none" stroke="var(--sheet-ink)" strokeDasharray="14 10" />
      </>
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
        {scene === "castle" && <>
          <path className="window-light" fill="var(--sun)" stroke="none" d="M685 99V88a5 5 0 0 1 10 0v11ZM855 99V88a5 5 0 0 1 10 0v11Z" />
          <g transform="translate(775 142)">
            <path className="drawbridge" d="M-19 0H19L30 19H-30ZM-23 6H23M-26 13H26" fill="var(--peach)" strokeWidth="2.5" />
          </g>
        </>}
        <PageDetail scene={scene} />
        {scene === "windfarm" && <Windfarm />}
        {scene === "railway" && <Train />}
        <River scene={scene} />
        {scene === "backwaters" && <Boats />}
        {falls && <Waterfall />}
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
