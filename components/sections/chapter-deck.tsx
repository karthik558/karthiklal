import type { CSSProperties } from "react"
import { ArrowDownRight } from "lucide-react"
import Image from "next/image"
import SmoothLink from "@/components/smooth-link"
import about from "@/public/art/landing/about.webp"
import projects from "@/public/art/landing/projects.webp"
import services from "@/public/art/landing/services.webp"
import journal from "@/public/art/landing/journal.webp"

const chapters = [
  { id: "about", title: "About", art: about, color: "#91e3f9" },
  { id: "portfolio", title: "Projects", art: projects, color: "#ffe396" },
  { id: "services", title: "Services", art: services, color: "#9de6cc" },
  { id: "journal", title: "Journal", art: journal, color: "#d0bfff" },
]

const frame = "M2 244Q2 270 27 270H249Q274 270 274 244L273.5 219A11 11 0 0 1 273 197L270 50Q269 24 244 26L32 45Q6 48 6 73L3 197A11 11 0 0 1 2.5 219Z"
const panel = "M14 184L17 74Q18 57 34 56L241 37Q258 35 259 52L262 184Q262 200 247 200H29Q14 200 14 184Z"

export default function ChapterDeck() {
  return (
    <nav aria-label="Explore my portfolio" className="chapter-deck">
      {chapters.map(({ id, title, art, color }) => (
        <SmoothLink key={id} href={`/#${id}`} className="chapter-link">
          <span className="chapter-card" style={{ "--chapter-color": color } as CSSProperties}>
            <svg className="chapter-paper" aria-hidden="true" viewBox="0 23 276 250">
              <path d={frame} fill="var(--ink)" transform="translate(0 6)" />
              <path d={frame} fill="white" stroke="var(--ink)" strokeWidth="2.5" />
              <path d={panel} fill="var(--chapter-color)" />
              <path d="M20 208H256" stroke="var(--ink)" strokeOpacity=".4" strokeWidth="2" strokeDasharray="6 4" />
            </svg>
            <Image className="chapter-art" src={art} alt="" draggable={false} unoptimized />
            <span className="chapter-caption">
              {title}
              <ArrowDownRight aria-hidden="true" strokeWidth={3} />
            </span>
          </span>
        </SmoothLink>
      ))}
    </nav>
  )
}
