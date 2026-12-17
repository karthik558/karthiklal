import { Bug, Check, Cloud, Code2, Fingerprint, GitBranch, Network, Palette, Radar, Search, ShieldCheck, Terminal } from "lucide-react"

/** The artwork is decorative. Track, date, and status are printed separately. */
export function RecordArt({ track }: { track: "work" | "education" }) {
  return (
    <svg className="record-art" viewBox="0 0 180 142" fill="none" stroke="var(--ink)" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {track === "work" ? (
        <g transform="rotate(-9 90 72)">
          <path d="M67 39V23q0-9 10-9h32q10 0 10 9v16h-10V24H77v15Z" fill="var(--sun)" />
          <rect x="29" y="34" width="130" height="92" rx="14" fill="#912c25" />
          <rect x="19" y="30" width="130" height="92" rx="14" fill="var(--tomato)" />
          <path d="M26 78v26q0 11 11 11h96" stroke="#be3829" strokeWidth="7" />
          <path d="M20 48q0-18 15-18h98q16 0 16 16v17l-65 17-65-17Z" fill="var(--icon-coral)" />
          <path d="M28 52v-8q0-7 9-7h67" stroke="white" strokeWidth="5" />
          <rect x="65" y="62" width="38" height="35" rx="7" fill="var(--sun)" />
          <path d="M72 70h19" stroke="var(--icon-cream)" strokeWidth="5" />
          <path d="M84 80v7" strokeWidth="7" />
        </g>
      ) : (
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
          <path d="M91 33 34 49v21" strokeWidth="7" />
          <path d="M91 33 34 49v21" stroke="var(--sun)" strokeWidth="3.5" />
          <path d="M31 70q-8 10-6 22l16 1q2-12-5-23Z" fill="var(--sun)" />
          <circle cx="34" cy="69" r="5" fill="#ffe480" />
          <ellipse cx="91" cy="32" rx="7" ry="4" fill="var(--sun)" />
          <path d="m109 97 12-3v22l-6-4-6 8Z" fill="var(--sun)" strokeWidth="2.5" />
        </g>
      )}
    </svg>
  )
}

const emblems = {
  search: Search, radar: Radar, cloud: Cloud, network: Network, shield: ShieldCheck, privacy: Fingerprint,
  branch: GitBranch, terminal: Terminal, design: Palette, code: Code2, bug: Bug,
}

export function CredentialSeal({ emblem }: { emblem?: string }) {
  const Mark = emblems[emblem as keyof typeof emblems] ?? Check
  return (
    <svg className="credential-seal" viewBox="0 0 96 114" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
      <path d="m28 58-14 50 17-8 10 11 9-51m18-2 14 50-17-8-10 11-9-51" fill="var(--tomato)" />
      <path d="m33 78-4 14m34-14 4 14" stroke="var(--icon-coral)" strokeWidth="5" />
      <path d="m48 2 10 6 12-1 6 10 11 5v12l6 11-6 10v12l-11 6-6 10-12-1-10 6-10-6-12 1-6-10-11-6V55L3 45l6-11V22l11-5 6-10 12 1Z" fill="var(--sun)" />
      <circle cx="48" cy="45" r="32" fill="var(--icon-cream)" />
      <circle cx="48" cy="45" r="27" fill="#234573" strokeWidth="2" />
      <path d="M23 18Q32 9 47 8" fill="none" stroke="white" strokeLinecap="round" />
      <Mark x="30" y="27" size={36} color="white" strokeWidth={2.5} />
    </svg>
  )
}
