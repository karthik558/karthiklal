import Landscape from "@/components/sections/landscape"
import Sculpture from "@/components/ui/sculpture"
import { ChapterHeading } from "@/components/sections/section-heading"

const principles = [
  {
    sculpture: "bulb",
    label: "Clarity",
    title: "Make it clear",
    text: "Start with the person on the other side of the screen. Give every element a purpose, and every interaction a clear next step.",
    accents: <>
      <path fill="var(--icon-cream)" d="M38 66l9-10 24 29zM30 91l2-6 24 9zM260 68l11-33 12 6-18 29z" />
      <circle cx="258" cy="79" r="4" fill="var(--icon-cream)" />
      <path d="M273 86l20-7m-22 16 13 1" />
      <path fill="#fffaf0" d="M86 151l-20 15c-12-8-22 5-14 13-6 13 15 18 18 7 12 2 14-10 6-14zM224 153l21 11c10-9 22 0 17 10 9 10-7 23-15 12-11 4-17-8-10-14z" />
    </>,
  },
  {
    sculpture: "lock",
    label: "Trust",
    title: "Build in trust",
    text: "Think about what can go wrong before it does. Secure defaults and dependable foundations are part of the design from day one.",
    accents: <>
      <g transform="rotate(12 265 62)">
        <path fill="var(--icon-cream)" d="M265 34q10 9 24 9c0 23-7 37-24 46-17-9-24-23-24-46q14 0 24-9Z" />
        <path fill="var(--sun)" stroke="none" d="M265 41q9 6 18 7-1 23-18 34-17-11-18-34 9-1 18-7" />
        <path strokeWidth="4" d="m256 60 7 7 12-15" />
      </g>
      <path d="M62 97 37 80m28 30-34-5m32 19-17 4m197 28 27-14m-22 25 35 1m-41 9 21 11" />
      <path fill="var(--sun)" d="M71 142 53 165l12-2-6 18 22-27-13 3z" />
    </>,
  },
  {
    sculpture: "rocket",
    label: "Speed",
    title: "Keep it fast",
    text: "Respect people’s time and devices. Build lean, test the real experience, and refine the details that make everyday use feel effortless.",
    accents: <>
      <path d="M58 129q18-41 59-67M60 102l18-22m132 94q34-20 47-64m-16 52 9-14M62 161l19-15m29 53 14-21" />
      <path fill="#fffaf0" d="M86 171q-8-5-12 3-9 2-4 10 7 6 11-1 9 2 9-6l9-14zM104 198q-7-3-9 4-3 8 6 8 7 1 7-8l4-10z" />
      <path fill="#fffaf0" d="M-3 141q29-1 29 28 20-8 28 13 22-5 27 20 18-6 24 12 14-5 21 14H-3ZM224 228q3-18 22-16 2-21 25-18 4-22 24-17 6-18 29-18v69Z" />
      <path fill="#c9d4de" stroke="none" d="M0 183q21-6 29 16 23-5 28 15 18-3 24 12H0ZM246 226q6-12 22-11 3-20 26-13 8-16 26-16v40Z" />
    </>,
  },
] as const

export default function PrinciplesSection() {
  return <section id="principles" tabIndex={-1} className="section-shell studio-principles">
    <div className="section-container">
      <ChapterHeading title="How I build" accent="Three principles" />
      <div className="principle-grid">
        {principles.map(({ title, text, sculpture, label, accents }, i) => (
          <article key={title} data-principle={sculpture}>
            <span className="ticket-divider" aria-hidden="true" />
            <div className="principle-art" aria-hidden="true">
              <svg viewBox="0 0 320 224" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
                {accents}
              </svg>
              <Sculpture name={sculpture} />
              <span>0{i + 1} · {label}!</span>
              <svg className="principle-tail" viewBox="0 0 36 24">
                <path vectorEffect="non-scaling-stroke" d="M-2 -1V3H6Q9 13 3 21Q18 18 28 3H38V-1" />
              </svg>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </div>
    <Landscape scene="viaduct" />
  </section>
}
