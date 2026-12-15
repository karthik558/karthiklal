import Sculpture from "@/components/ui/sculpture"
import { ChapterHeading } from "@/components/sections/section-heading"
const principles = [
  { sculpture: "bulb", title: "Make it clear", text: "Start with the person on the other side of the screen. Give every element a purpose, and every interaction a clear next step." },
  { sculpture: "lock", title: "Build in trust", text: "Think about what can go wrong before it does. Secure defaults and dependable foundations are part of the design from day one." },
  { sculpture: "rocket", title: "Keep it fast", text: "Respect people’s time and devices. Build lean, test the real experience, and refine the details that make everyday use feel effortless." },
] as const
export default function PrinciplesSection() {
  return <section id="principles" className="section-shell studio-principles">
    <div className="section-container">
      <ChapterHeading title="How I build" accent="Three principles" />
      <div className="principle-grid">
        {principles.map(({ title, text, sculpture }, i) => (
          <article key={title}>
            <div className="principle-mark" aria-hidden="true">
              <span>0{i + 1}</span>
              <Sculpture name={sculpture} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <p className="principle-footnote"><span>THE PROCESS</span> Understand → Design → Build → Test → Refine</p>
    </div>
  </section>
}
