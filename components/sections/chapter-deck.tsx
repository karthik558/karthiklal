import Image from "next/image"
import SmoothLink from "@/components/smooth-link"
import about from "@/public/art/landing/land_3.webp"
import projects from "@/public/art/landing/land_1.webp"
import services from "@/public/art/landing/land_4.webp"
import journal from "@/public/art/landing/land_2.webp"

const chapters = [
  { id: "about", title: "About", art: about, color: "#91e3f9" },
  { id: "portfolio", title: "Projects", art: projects, color: "#ffd18c" },
  { id: "services", title: "Services", art: services, color: "#9de6cc" },
  { id: "journal", title: "Journal", art: journal, color: "#d0bfff" },
]

// Mirror the paper only. The captions and illustrations stay upright.
const frame = "M2 244A10 10 0 0 0 2.5 224L6 73Q6 48 32 45L244 26Q269 24 270 50L273.5 224A10 10 0 0 0 274 244Q275 270 249 270H27Q2 270 2 244Z"
const panel = "M14 211L17 74Q18 57 34 56L241 37Q258 35 259 52L262 211Q262 227 247 227H29Q14 227 14 211Z"

export default function ChapterDeck() {
  return (
    <nav aria-label="Explore my portfolio" className="chapter-deck">
      {chapters.map(({ id, title, art, color }, index) => {
        const mirror = index % 2 ? "translate(276 0) scale(-1 1)" : undefined
        return (
          <SmoothLink key={id} href={`/#${id}`} className="chapter-link">
            <span className="chapter-card">
              <svg aria-hidden="true" viewBox="0 23 276 250">
                <path className="chapter-shadow" d={frame} transform={mirror} />
                <g transform={mirror}>
                  <path className="chapter-face" d={frame} />
                  <path fill={color} d={panel} />
                  <path d="M16 234H260" stroke="var(--sheet-rule)" strokeWidth="2" strokeDasharray="6 4" />
                </g>
              </svg>
              <Image
                className="chapter-art"
                src={art}
                alt=""
                draggable={false}
                unoptimized
              />
              <span className="chapter-caption">{title}</span>
            </span>
          </SmoothLink>
        )
      })}
    </nav>
  )
}
