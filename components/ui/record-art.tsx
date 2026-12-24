// Use the timeline IDs so filters and sorting never change a record's drawing.
const graduation = (
  <g transform="rotate(7 90 72)">
    <path d="m32 85 78-18 36 20v22l-78 20-36-20Q23 100 32 85Z" fill="var(--tomato)" />
    <path d="m69 108 73-18q-5 8 0 16l-73 18q-7-6 0-16Z" fill="var(--icon-cream)" />
    <path d="m29 84 78-19 40 21-81 21Z" fill="var(--icon-coral)" />
    <path d="m43 63 80-14 25 20v16l-78 17-29-15q-10-10 2-24Z" fill="#16b7b1" />
    <path d="m71 84 74-15q-5 7 0 13L71 98q-6-6 0-14Z" fill="white" />
    <path d="m43 63 77-16 28 20-79 17Z" fill="var(--icon-blue)" />
    <path d="M51 39v25q35 26 79-4V35Z" fill="#384778" />
    <path d="m13 37 82-26 74 21-80 25Z" fill="#264071" />
    <path d="m34 36 59-18 47 13" stroke="#677fc3" />
    <g className="cap-tassel">
      <path d="M91 33 34 49v21" strokeWidth="7" />
      <path d="M91 33 34 49v21" stroke="var(--sun)" strokeWidth="3.5" />
      <path d="M31 70q-8 10-6 22l16 1q2-12-5-23Z" fill="var(--sun)" />
      <circle cx="34" cy="69" r="5" fill="#ffe480" />
    </g>
    <ellipse cx="91" cy="32" rx="7" ry="4" fill="var(--sun)" />
    <path d="m109 97 12-3v22l-6-4-6 8Z" fill="var(--sun)" strokeWidth="2.5" />
  </g>
)

function Monitor({ terminal = false }: { terminal?: boolean }) {
  return (
    <g transform="rotate(-5 90 71)">
      <path d="M76 97h27l5 20h13q6 0 6 9H52q0-9 7-9h12Z" fill="#96aacf" />
      <rect x="19" y="21" width="142" height="86" rx="10" fill="#567cb0" />
      <rect x="19" y="16" width="142" height="86" rx="10" fill="white" />
      <rect x="27" y="24" width="126" height="63" rx="5" fill="#253256" />
      <path d="M85 94h10" />
      {terminal ? <>
        <path d="m39 39 10 8-10 8m18 0h13" stroke="#82f5d5" strokeWidth="5" />
        <path d="M40 70h21m9 0h14" stroke="var(--aqua)" strokeWidth="5" />
        <path className="record-blink" d="M94 64v12" stroke="var(--sun)" strokeWidth="6" />
      </> : <>
        <path d="M30 45h119M30 65h119M52 26v59m26-59v59m26-59v59m26-59v59" stroke="#44618a" strokeWidth="2" />
        <path className="record-trace" pathLength="1" d="M35 60h15l9-14 12 24 14-35 13 39 10-19h12l12-16 12 8" stroke="#80f8d1" strokeWidth="5" />
      </>}
    </g>
  )
}

const drawings: Record<string, React.ReactNode> = {
  // Hotel operations and the servers behind the front desk.
  "exp-1": (
    <g transform="rotate(-4 90 72)">
      <rect x="22" y="36" width="94" height="85" rx="4" fill="var(--icon-cream)" />
      <path d="M71 36h45v85H71z" fill="var(--peach)" stroke="none" />
      <rect x="14" y="25" width="110" height="14" rx="4" fill="var(--icon-coral)" />
      {[42, 68, 94].map(x => (
        <path key={x} transform={`translate(${x} 14)`} d="m0-10 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="var(--sun)" strokeWidth="2.5" />
      ))}
      {[48, 70].map(y => [33, 56, 79].map(x => (
        <rect key={x} x={x} y={y} width="13" height="14" rx="2" fill="var(--aqua)" />
      )))}
      <path d="M49 120v-19h26v19M62 101v19" fill="var(--icon-blue)" />
      <path d="M34 103l7-13h43l7 13Z" fill="var(--tomato)" />
      <path d="M13 121h145" strokeWidth="6" />
      {[60, 81, 102].map(y => (
        <g key={y} transform={`translate(98 ${y})`}>
          <rect width="65" height="21" rx="5" fill="#354776" />
          <path d="M9 10h18" stroke="var(--aqua)" />
          <circle className="record-blink" cx="52" cy="10" r="4.5" fill="#8affb6" stroke="none" />
        </g>
      ))}
    </g>
  ),
  "exp-2": (
    <>
      <Monitor />
      <g transform="translate(139 102)">
        <circle r="28" fill="var(--sun)" />
        <path d="M-20 3a20 20 0 0 1 40 0Z" fill="white" />
        <path className="record-needle" d="M0 3 12-11" strokeWidth="5" />
        <circle cy="3" r="5" fill="var(--tomato)" />
      </g>
    </>
  ),
  "exp-3": (
    <>
      <Monitor terminal />
      <path d="M105 96q27-9 51 0Z" fill="var(--icon-cream)" />
      <path d="M150 102q24-4 15 11-4 5-16 4" strokeWidth="7" />
      <path d="M105 96h51l-4 23q-1 10-12 10h-20q-10 0-12-10Z" fill="var(--icon-coral)" />
      <path d="M116 104h7" stroke="white" />
      <path className="record-steam" d="M124 87q-7-7 0-15t0-14m13 29q-7-7 0-15t0-14" stroke="var(--aqua)" />
    </>
  ),
  "exp-4": (
    <>
      <path d="M75 12q25 18 59 20-2 71-59 98Q18 103 16 32q34-2 59-20Z" fill="var(--sun)" />
      <path d="M75 27q20 13 45 16-5 50-45 72-40-22-45-72 25-3 45-16Z" fill="#4076b9" />
      <path className="record-trace" pathLength="1" d="m52 67 15 15 30-33" stroke="white" strokeWidth="9" />
      <g className="record-pencil">
        <g transform="translate(101 121) rotate(-57)">
          <path d="M0 0 22-12h89v24H22Z" fill="var(--peach)" />
          <path d="m0 0 8-4v8Z" fill="var(--ink)" />
          <path d="M22-12h76v24H22l5-12Z" fill="var(--sun)" />
          <path d="M30 0h65" stroke="#ef8b2b" />
          <path d="M100-12h10a12 12 0 0 1 0 24h-10Z" fill="var(--icon-coral)" />
          <path d="M94-12h10v24H94Z" fill="white" />
        </g>
      </g>
    </>
  ),
  "exp-5": (
    <>
      <path d="M43 93 24 32m114 61 19-61" strokeWidth="12" />
      <path d="M41 86 25 33m115 53 16-53" stroke="var(--icon-cream)" strokeWidth="5" />
      <path d="M20 96 45 74h90l25 22" fill="white" />
      <rect x="17" y="94" width="146" height="31" rx="9" fill="var(--icon-blue)" />
      <path d="M31 109h26" strokeWidth="6" />
      {[104, 123, 142].map(x => <circle key={x} cx={x} cy="109" r="5" fill="var(--sun)" />)}
      <g strokeWidth="9">
        <path className="record-wave" d="M54 28q36-32 72 0" stroke="var(--tomato)" />
        <path className="record-wave" d="M67 42q23-20 46 0" stroke="#264071" />
        <path className="record-wave" d="M80 55q10-9 20 0" stroke="#264071" />
      </g>
      <circle cx="90" cy="65" r="4" fill="var(--ink)" />
    </>
  ),
  "exp-6": (
    <>
      <g transform="rotate(-8 74 71)">
        <rect x="21" y="18" width="108" height="106" rx="9" fill="#48cbaf" />
        <path d="M33 32h17v13m-17 60h17V93m20 17v-7h20v-9m-9-64v9h17m-65 23h9m-9 14h9" />
        <path d="M51 45V35m13 10V35m13 10V35m13 10V35M51 94v7m13-7v7m13-7v7m13-7v7" stroke="var(--sun)" strokeWidth="5" />
        <rect x="43" y="44" width="55" height="50" rx="5" fill="#243358" />
        <path d="M53 64v-9h18" stroke="white" />
        <path d="M109 29v34" strokeWidth="9" />
      </g>
      <g transform="translate(127 76)">
        <g className="record-driver">
          <path d="M-6 3h12v36l4 14h-20l4-14Z" fill="#c9e9ff" />
          <rect x="-17" y="-62" width="34" height="72" rx="12" fill="var(--icon-coral)" />
          <path d="M-6-48v33M6-48v33" stroke="#9e3224" strokeWidth="5" />
          <rect x="-21" y="-4" width="42" height="14" rx="5" fill="var(--sun)" />
        </g>
      </g>
    </>
  ),
  "edu-1": graduation,
  "edu-2": (
    <>
      <path d="M15 48h150v77H15Z" fill="var(--tomato)" />
      <path d="M90 43Q54 23 22 32v80q38-8 68 8 30-16 68-8V32q-32-9-68 11Z" fill="var(--icon-cream)" />
      <path d="M90 43v77M37 52q17-3 37 5M37 69q17-3 37 5M37 86q17-3 37 5" />
      <path d="m115 59-10 12 10 9m20-24 10 9-10 12m-8-20-5 24" stroke="#295d9d" strokeWidth="4" />
      <g transform="translate(90 120)">
        <path className="record-page" d="M0 0V-77q25-29 60-30v84Q25-22 0 0Z" fill="white" />
      </g>
      <path d="M64 109h14v24l-7-5-7 5Z" fill="var(--sun)" />
    </>
  ),
  "edu-3": (
    <g transform="rotate(-2 90 71)">
      <rect x="21" y="37" width="138" height="86" rx="8" fill="#324572" />
      <path d="M23 55h134" stroke="white" strokeWidth="5" />
      <g className="record-clapper">
        <rect x="21" y="17" width="138" height="22" rx="4" fill="var(--icon-cream)" />
        {[35, 65, 95, 125].map(x => <path key={x} transform={`translate(${x} 18)`} d="M0 0h14l12 20H12Z" fill="var(--ink)" />)}
      </g>
      <path d="M76 70v36l34-18Z" fill="var(--sun)" />
    </g>
  ),
  "edu-4": (
    <>
      <path d="M89 52v25H43v20m46-20h48v20" strokeWidth="7" />
      <rect x="50" y="9" width="78" height="47" rx="7" fill="var(--icon-cream)" />
      <rect x="59" y="18" width="60" height="29" rx="3" fill="#28436d" />
      <path d="m74 33 9 7 20-15" stroke="#8afacc" strokeWidth="5" />
      <path className="record-packet" d="M89 58v19H43v20M89 77h48v20" stroke="var(--sun)" strokeWidth="4" strokeDasharray="9 27" />
      {[43, 137].map(x => <g key={x} transform={`translate(${x} 109)`}>
        <rect x="-28" y="-17" width="56" height="33" rx="5" fill="var(--icon-blue)" />
        <path d="M-17-4h16" stroke="white" />
        <circle cx="15" cy="2" r="5" fill="var(--sun)" />
      </g>)}
    </>
  ),
}

export function RecordArt({ id }: { id: string }) {
  return (
    <svg className="record-art" viewBox="0 0 180 142" fill="none" stroke="var(--ink)" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {drawings[id] ?? (id.startsWith("edu-") ? graduation : <Monitor />)}
    </svg>
  )
}
