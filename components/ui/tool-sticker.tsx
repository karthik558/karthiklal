/** Ink-outlined illustrations shared by Services, Certifications and the Journal. */
const stickers = {
  Search: (
    <>
      <g transform="rotate(-38 36 36)">
        <rect x="29" y="55" width="14" height="38" rx="6" fill="var(--tomato)" />
        <path d="M33 68v16" stroke="var(--icon-coral)" strokeWidth="4" />
        <rect x="27" y="57" width="18" height="10" rx="3" fill="var(--icon-cream)" />
        <circle cx="36" cy="36" r="30" fill="var(--sun)" />
        <circle cx="36" cy="36" r="22" fill="var(--icon-blue)" />
        <path d="M17 36a19 19 0 0 1 38 0q-19-7-33 12a19 19 0 0 1-5-12" stroke="none" fill="var(--aqua)" />
        <path d="M28 24q7-5 15 0m5 6 1 2" stroke="white" strokeWidth="5" />
      </g>
    </>
  ),
  Target: (
    <>
      <circle cx="40" cy="55" r="36" fill="#a02d29" />
      <circle cx="43" cy="51" r="36" fill="var(--tomato)" />
      <circle cx="43" cy="51" r="26" fill="white" />
      <circle cx="43" cy="51" r="16" fill="var(--icon-coral)" />
      <circle cx="43" cy="51" r="6" fill="white" />
      <path d="M43 51 84 10" strokeWidth="8" />
      <path d="M43 51 84 10" stroke="var(--aqua)" />
      <path d="M67 27V15L80 2v11l11 1-13 13Z" fill="var(--sun)" />
      <path d="m68 26 13-13" />
    </>
  ),
  Network: (
    <>
      <path d="M48 29v19M17 69V48h62v21" strokeWidth="6" />
      <rect x="23" y="6" width="50" height="30" rx="6" fill="var(--icon-blue)" />
      <path d="M32 16h16m-16 9h6" stroke="white" />
      <circle cx="61" cy="22" r="5" fill="var(--sun)" />
      <rect x="4" y="62" width="26" height="24" rx="6" fill="var(--icon-coral)" />
      <rect x="66" y="62" width="26" height="24" rx="6" fill="var(--sun)" />
      <path d="M11 69h8m54 0h8" stroke="white" />
    </>
  ),
  Lock: (
    <>
      <path d="M23 46V30a25 25 0 0 1 50 0v16H62V30a14 14 0 0 0-28 0v16Z" fill="var(--aqua)" />
      <rect x="11" y="36" width="74" height="53" rx="12" fill="var(--sun)" />
      <path d="M20 53v-3q0-6 7-6h10" stroke="white" strokeWidth="5" />
      <path d="M44 65a8 8 0 1 1 8 0l2 10H42Z" fill="#253256" />
    </>
  ),
  GitBranch: (
    <>
      <path d="M26 22v52m0-6q0-19 22-19t22-22" strokeWidth="13" />
      <path d="M26 22v52m0-6q0-19 22-19t22-22" stroke="var(--icon-cream)" strokeWidth="6" />
      <circle cx="26" cy="18" r="13" fill="var(--sun)" />
      <circle cx="70" cy="22" r="13" fill="var(--icon-coral)" />
      <circle cx="26" cy="78" r="13" fill="var(--icon-blue)" />
      <path d="m20 16 4-4m40 8 4-4M20 76l4-4" stroke="white" />
    </>
  ),
  Terminal: (
    <>
      <rect x="5" y="12" width="86" height="72" rx="9" fill="#253256" />
      <path d="M5 30v-9q0-9 9-9h68q9 0 9 9v9Z" fill="var(--sun)" />
      <path d="M15 21h1m8 0h1m8 0h1" strokeWidth="5" />
      <path d="m24 44 14 12-14 12m24 0h21" stroke="#92f2e1" strokeWidth="6" />
    </>
  ),
  Bug: (
    <>
      <path d="m37 22-9-12m31 12 9-12M23 45 9 36m64 9 14-9M21 58H6m69 0h15M23 71 10 81m63-10 13 10" strokeWidth="6" />
      <circle cx="48" cy="34" r="20" fill="#253256" />
      <rect x="19" y="35" width="58" height="54" rx="25" fill="var(--tomato)" />
      <path d="M48 36v51" />
      <path d="M29 52q2-6 8-7" stroke="white" />
      <path d="M35 66h1m24-14h1m-1 20h1" strokeWidth="9" />
    </>
  ),
  Code2: (
    <>
      <rect x="9" y="13" width="80" height="60" rx="9" fill="var(--icon-coral)" />
      <rect x="17" y="21" width="64" height="43" rx="4" fill="#253256" />
      <path d="M16 18h20m43 0h2" stroke="white" strokeWidth="2.5" />
      <path className="code-line" d="m35 35-9 8 9 7m28-15 9 8-9 7M53 31l-8 23" stroke="#92f2e1" strokeWidth="5" />
      <path d="M5 72h88q-1 11-11 11H16Q6 83 5 72Z" fill="var(--sun)" />
      <path d="M40 73h18" strokeWidth="5" />
    </>
  ),
  Shield: (
    <>
      <path d="M48 5Q31 18 10 19q0 53 38 72 38-19 38-72Q65 18 48 5Z" fill="var(--sun)" />
      <path d="M48 16q-15 10-28 11 1 34 28 53 27-19 28-53-13-1-28-11Z" fill="#398fce" />
      <path d="M48 19v57Q25 59 23 29q12-1 25-10Z" fill="#76dbff" stroke="none" />
      <path className="shield-lock" d="M38 45v-6a10 10 0 0 1 20 0v6" strokeWidth="7" />
      <rect x="32" y="43" width="32" height="23" rx="5" fill="var(--icon-cream)" />
      <path d="M48 52v5" strokeWidth="6" />
    </>
  ),
  Cloud: (
    <>
      <path d="M25 70a20 20 0 0 1-2-40 25 25 0 0 1 49 4 18 18 0 0 1 0 36Z" fill="#7edafa" />
      <path d="M21 60a15 15 0 0 1 5-26 23 23 0 0 1 43 3q16 0 16 16-8-8-19-5-7-14-21-5-6 8-24 17Z" fill="white" stroke="none" />
      <path className="cloud-bolt" d="M43 40h23L53 57h12L36 91l7-24H31Z" fill="var(--sun)" />
    </>
  ),
  Palette: (
    <>
      <path d="M72 46C101 35 74 7 42 12 2 19-7 75 34 84q31 8 25-16Q55 50 72 46Z" fill="#ffe2a9" />
      <circle cx="26" cy="58" r="7" fill="var(--icon-coral)" />
      <circle cx="30" cy="35" r="7" fill="var(--sun)" />
      <circle cx="53" cy="27" r="7" fill="#48ceb7" />
      <g className="palette-brush">
        <path d="M45 75 77 29l10 9Z" fill="var(--tomato)" />
        <path d="m69 39 9-13 11 10-11 10Z" fill="white" />
        <path d="M78 26Q75 16 91 6q-4 8 0 15 4 10-5 12Z" fill="var(--icon-blue)" />
      </g>
    </>
  ),
  BrainCircuit: (
    <>
      <path d="M48 17v17" strokeWidth="6" />
      <circle cx="48" cy="14" r="8" fill="var(--icon-coral)" />
      <rect x="5" y="42" width="86" height="25" rx="6" fill="var(--sun)" />
      <rect x="14" y="29" width="68" height="52" rx="14" fill="var(--icon-blue)" />
      <path d="M21 37q2-4 10-4h8" stroke="white" strokeWidth="3" />
      <rect x="22" y="38" width="52" height="32" rx="12" fill="#202b4b" />
      <path d="M35 50v7m26-7v7" stroke="var(--sun)" strokeWidth="6" />
      <path d="M44 59q4 5 8 0" stroke="white" />
    </>
  ),
  Cpu: (
    <>
      <path d="M28 8v80M48 8v80M68 8v80M8 28h80M8 48h80M8 68h80" strokeWidth="7" />
      <rect x="16" y="16" width="64" height="64" rx="10" fill="#48cbaf" />
      <rect x="28" y="28" width="40" height="40" rx="5" fill="#26345a" />
      <path d="m51 34-14 17h10l-3 11 15-18H49Z" stroke="none" fill="var(--sun)" />
    </>
  ),
}

const credentialIcons: Record<string, keyof typeof stickers> = {
  search: "Search", radar: "Target", cloud: "Cloud", network: "Network", shield: "Shield",
  privacy: "Lock", branch: "GitBranch", terminal: "Terminal", design: "Palette", code: "Code2", bug: "Bug",
}

export function CredentialSticker({ emblem }: { emblem?: string }) {
  return <ToolSticker icon={credentialIcons[emblem ?? ""] ?? "Shield"} />
}

export function ToolSticker({ icon }: { icon: string }) {
  return (
    <svg className="tool-sticker" viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {stickers[icon as keyof typeof stickers] ?? stickers.Code2}
    </svg>
  )
}
