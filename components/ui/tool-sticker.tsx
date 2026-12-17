/** Ink-outlined illustrations shared by the About, Services and Toolkit cards. */
const stickers = {
  Bell: (
    <>
      <path d="M48 23v10M14 20l7 6m-1-16 8 11m54-1-7 6m1-16-8 11" />
      <rect x="38" y="14" width="20" height="9" rx="4" fill="var(--icon-coral)" />
      <path d="M13 66a35 35 0 0 1 70 0Z" fill="var(--sun)" />
      <path d="M23 58q4-15 18-18" stroke="white" strokeWidth="6" />
      <path d="M74 53q2 6 2 12H51q17-3 23-12Z" fill="#e88e26" stroke="none" />
      <rect x="9" y="65" width="78" height="10" rx="5" fill="var(--icon-cream)" />
      <rect x="5" y="74" width="86" height="11" rx="5" fill="var(--tomato)" />
    </>
  ),
  Terminal: (
    <>
      <rect x="6" y="12" width="82" height="68" rx="9" fill="var(--icon-blue)" />
      <rect x="6" y="12" width="82" height="60" rx="9" fill="var(--icon-cream)" />
      <path d="M6 30h82M16 21h1m8 0h1m8 0h1" strokeWidth="4.5" />
      <path d="m21 40 11 10-11 10m17 0h13" strokeWidth="6" />
      <path d="m59 49 32 17-13 4 8 13-9 5-8-14-8 10Z" fill="var(--sun)" />
    </>
  ),
  Code2: (
    <>
      <rect x="9" y="13" width="80" height="60" rx="9" fill="var(--icon-coral)" />
      <rect x="17" y="21" width="64" height="43" rx="4" fill="#253256" />
      <path d="M16 18h20m43 0h2" stroke="white" strokeWidth="2.5" />
      <path d="m35 35-9 8 9 7m28-15 9 8-9 7M53 31l-8 23" stroke="#92f2e1" strokeWidth="5" />
      <path d="M5 72h88q-1 11-11 11H16Q6 83 5 72Z" fill="var(--sun)" />
      <path d="M40 73h18" strokeWidth="5" />
    </>
  ),
  Shield: (
    <>
      <path d="M48 5Q31 18 10 19q0 53 38 72 38-19 38-72Q65 18 48 5Z" fill="var(--sun)" />
      <path d="M48 16q-15 10-28 11 1 34 28 53 27-19 28-53-13-1-28-11Z" fill="#398fce" />
      <path d="M48 19v57Q25 59 23 29q12-1 25-10Z" fill="#76dbff" stroke="none" />
      <path d="M38 45v-6a10 10 0 0 1 20 0v6" strokeWidth="7" />
      <rect x="32" y="43" width="32" height="23" rx="5" fill="var(--icon-cream)" />
      <path d="M48 52v5" strokeWidth="6" />
    </>
  ),
  Cloud: (
    <>
      <path d="M25 70a20 20 0 0 1-2-40 25 25 0 0 1 49 4 18 18 0 0 1 0 36Z" fill="#7edafa" />
      <path d="M21 60a15 15 0 0 1 5-26 23 23 0 0 1 43 3q16 0 16 16-8-8-19-5-7-14-21-5-6 8-24 17Z" fill="white" stroke="none" />
      <path d="M43 40h23L53 57h12L36 91l7-24H31Z" fill="var(--sun)" />
    </>
  ),
  Palette: (
    <>
      <path d="M72 46C101 35 74 7 42 12 2 19-7 75 34 84q31 8 25-16Q55 50 72 46Z" fill="#ffe2a9" />
      <circle cx="26" cy="58" r="7" fill="var(--icon-coral)" />
      <circle cx="30" cy="35" r="7" fill="var(--sun)" />
      <circle cx="53" cy="27" r="7" fill="#48ceb7" />
      <path d="M45 75 77 29l10 9Z" fill="var(--tomato)" />
      <path d="m69 39 9-13 11 10-11 10Z" fill="white" />
      <path d="M78 26Q75 16 91 6q-4 8 0 15 4 10-5 12Z" fill="var(--icon-blue)" />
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
  Wrench: (
    <>
      <path d="M59 47A21 21 0 0 0 85 20L72 33l-10-2-2-10L73 8A21 21 0 0 0 46 34L13 67a10 10 0 0 0 14 14Z" fill="#9adffa" />
      <path d="m32 61 21-21" stroke="white" strokeWidth="5" />
      <path d="M40 50 61 71l9-9-21-21Z" fill="var(--sun)" />
      <path d="m11 23 9-10 25 20 6-7q9 6 4 13L38 56Q31 61 25 52l7-6Z" fill="var(--tomato)" />
      <path d="m24 26 13 11" stroke="#ffb680" />
      <path d="m61 71 9-9 12 6 5 13-6 5-13-4Z" fill="var(--icon-cream)" />
    </>
  ),
}

export function ToolSticker({ icon }: { icon: string }) {
  return (
    <svg className="tool-sticker" viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {stickers[icon as keyof typeof stickers] ?? stickers.Code2}
    </svg>
  )
}
