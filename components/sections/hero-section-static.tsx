import Sculpture from "@/components/ui/sculpture"
import { Clouds } from "@/components/ui/sky-art"
import { ArrowDownRight, ArrowUpRight, Facebook, Github, Instagram, Linkedin } from "lucide-react"
import SmoothLink from "@/components/smooth-link"
import { SOCIALS_DATA } from "@/lib/static-data"

const icons = { Github, Linkedin, Instagram, Facebook }
// Each chapter occupies one 627px square in the original 2×2 illustration.
// Trace just the artwork above the common rounded panel, including the gaps
// inside the headphones and the padlock.
const chapters = [
  {
    id: "about", title: "About me", x: 0, y: 0,
    outline: `M110 190Q114 169 124 157Q117 151 121 145C172 57 305 25 391 98L392 104Q410 118 424 144Q432 143 438 163Q460 164 475 190Z
      M175 148Q188 139 202 136Q277 118 354 114Q318 94 290 93Q250 97 238 98Q228 100 218 117L217 113Q192 126 175 148Z
      M392 42Q390 37 395 35L406 32L411 34L411 30L452 16L456 17L458 13L468 10L474 13L478 26L476 29L480 30L502 88L500 92L425 120L420 118Z
      M498 157L532 88Q535 85 539 88L547 92L548 95L552 94L586 111L588 116L592 115L602 122L597 134L592 135L594 140L569 192L499 161Z`,
  },
  {
    id: "portfolio", title: "My projects", x: -627, y: 0,
    outline: `M338 191C407 106 478 78 574 60Q556 134 515 199Z
      M25 94C25 52 60 13 104 13C148 13 182 48 182 91C182 134 148 169 103 169C59 169 25 137 25 94Z
      M198 139L300 106L258 164L245 156L217 174L223 144Z`,
  },
  {
    id: "services", title: "Services", x: 0, y: -627,
    outline: `M204 190C211 132 259 87 315 89C372 91 405 136 412 190H363
      C358 154 337 142 310 142Q269 142 262 190Z`,
  },
  {
    id: "journal", title: "The blog", x: -627, y: -627,
    outline: `M293 190L311 162L442 172L426 155Q406 137 410 111L406 90L408 86L401 88Q393 73 403 64C403 38 455 27 478 82Q496 91 532 142L530 143L550 187Z
      M67 171Q73 145 115 113C134 99 153 100 174 84Q160 130 212 165Q170 164 154 191H137Q107 126 67 171Z
      M297 139Q299 107 319 85C367 67 387 58 376 24Q397 31 397 50C376 74 351 91 350 131Q322 115 297 139Z
      M352 150Q363 124 397 116Q380 133 378 155Q368 144 352 150Z
      M226 164C226 147 248 151 260 171Q255 155 262 157Q268 157 272 190H252L254 174Q248 168 239 170Q228 170 226 164Z
      M278 177C265 168 275 141 253 133C233 125 257 84 274 137Q279 161 278 177Z
      M284 170C289 162 281 148 292 146Q303 147 294 160L286 172Z`,
  },
]

// Mirror only the paper and its inset so the artwork and captions stay upright.
const frame = "M-29 668L-19 235Q-18 173 46 167L581 120Q643 114 645 178L656 668Q657 732 594 732H33Q-30 732 -29 668Z"
const panel = "M2 587L10 237Q11 196 52 192L575 146Q616 142 617 184L625 587Q626 625 588 625H39Q1 625 2 587Z"

function ChapterDeck() {
  return (
    <nav aria-label="Explore my portfolio" className="chapter-deck">
      {chapters.map(({ id, title, x, y, outline }, index) => {
        const mirror = index % 2 ? "translate(627 0) scale(-1 1)" : undefined
        return (
          <SmoothLink key={id} href={`/#${id}`} className="chapter-link">
            <span className="chapter-card">
              <svg aria-hidden="true" viewBox="-32 110 691 628">
                <defs>
                  <clipPath id={`chapter-${id}`}>
                    <path d={panel} transform={mirror} />
                    <path d={outline} clipRule="evenodd" />
                  </clipPath>
                </defs>
                <path className="chapter-shadow" d={frame} transform={mirror} />
                <path className="chapter-face" d={frame} transform={mirror} />
                <g className="chapter-art" clipPath={`url(#chapter-${id})`}>
                  <image href="/art/chapters.webp" x={x} y={y} width="1254" height="1254" />
                </g>
              </svg>
              <span>{title}</span>
            </span>
          </SmoothLink>
        )
      })}
    </nav>
  )
}

// Keep the cloud edge independent of the illustration so the two can move at different speeds.
function CloudBank() {
  return (
    <svg aria-hidden="true" className="cloud-bank" preserveAspectRatio="none" viewBox="0 0 1440 760">
      <defs>
        <path id="cloud-silhouette" d="M-30 -20 H650 Q720 -2 717 74 C840 60 878 200 793 249 Q826 341 731 382 C813 405 813 504 789 531 Q890 487 938 589 Q1005 574 1034 642 Q1118 600 1165 655 Q1244 602 1295 655 Q1370 541 1480 615 L1480 770 Q1346 828 1273 768 Q1217 841 1107 772 Q1030 830 922 760 Q780 829 690 755 Q594 845 500 764 Q369 836 305 770 Q218 839 145 767 Q39 838 -30 738Z"/>
      </defs>
      <use href="#cloud-silhouette" fill="#bbdef3" transform="translate(26 14)" />
      <use href="#cloud-silhouette" fill="#f6fcff" transform="translate(10 6)" />
      <use href="#cloud-silhouette" fill="currentColor" />
    </svg>
  )
}

// The outline follows the original photo in its native 1044 × 1478 coordinate space.
function CoverPortrait() {
  return (
    <div className="cover-scene">
      <i className="sky-cloud" aria-hidden="true" />
      <svg className="cover-portrait" viewBox="0 0 1044 1478" role="img" aria-label="Karthik Lal looking up at the sky">
        <defs>
          <path id="portrait-edge" d="M0 1296L75 1235L143 1247L215 1168Q197 1152 224 1142L246 1123L264 1074Q259 1004 294 946L306 915Q301 875 326 844Q329 796 351 786L417 740Q431 718 453 715L473 685L402 572L361 521Q329 530 323 462Q294 420 296 351Q312 310 352 274L404 220L474 201Q519 194 551 231Q598 264 610 307L609 325Q621 365 615 407L631 492L619 530L634 568L695 526Q742 475 793 481Q876 505 927 624L1044 630V1478H0Z" />
          <clipPath id="portrait-mask"><use href="#portrait-edge" /></clipPath>
          <pattern id="portrait-dots" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.8" fill="#101225" opacity=".14" />
          </pattern>
        </defs>
        <use href="#portrait-edge" stroke="#101225" strokeWidth="39" strokeLinejoin="round" />
        <use href="#portrait-edge" stroke="#fff8dd" strokeWidth="26" strokeLinejoin="round" />
        <image href="/user/hero.webp" width="1044" height="1478" clipPath="url(#portrait-mask)" />
        <use href="#portrait-edge" fill="url(#portrait-dots)" />
        <g stroke="#101225" strokeWidth="6" strokeLinejoin="round" fill="#ffdc4b">
          <path d="M649 246L711 158L735 182Z M677 264L780 229L781 255Z M623 221L640 130L665 137Z" />
        </g>
      </svg>
      <i className="sky-cloud" aria-hidden="true" />
    </div>
  )
}

export default function HeroSectionStatic() {
  return (
    <section id="home" tabIndex={-1} className="comic-cover">
      <div className="cover-stage">
        <CoverPortrait />
        <CloudBank />
        <Clouds className="cover-clouds" />
        <Sculpture name="balloon" className="cover-balloon" />
        <div className="cover-copy">
          <p className="cover-script">Hey, I’m</p>
          <h1>Karthik <br/><span>Lal!</span></h1>
          <p className="cover-intro"><strong>AI &amp; Full-Stack</strong> Developer.<br /><strong>Cybersecurity</strong> Expert.</p>
          <div className="cover-actions">
            <SmoothLink href="/#portfolio">Explore work <ArrowDownRight /></SmoothLink>
            <a href="https://drive.google.com/file/d/1y1PklhkLbM9iFLGCOP4dFPj6DzDIzd7u/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
              View CV <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="cover-socials">
            {SOCIALS_DATA.socials.filter(s => s.active).sort((a, b) => a.priority - b.priority).map(s => {
              const Icon = icons[s.icon as keyof typeof icons];
              return Icon ? (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name} (${s.username})`}
                  className="cover-social"
                >
                  <Icon size={19} />
                  <span className="sr-only" aria-hidden="true">
                    {s.username}
                  </span>
                </a>
              ) : null
            })}
          </div>
          <svg className="mobile-cloud-edge" viewBox="0 0 390 46" aria-hidden="true">
            <defs>
              <path id="cloud-edge" d="M-8 -12H398V23Q364 44 336 18C323 31 296 36 275 21C257 44 220 41 206 22C181 45 139 40 124 16C102 32 82 30 65 20Q31 47 -8 23Z" />
            </defs>
            <use href="#cloud-edge" y="5" fill="#bbdef3" stroke="#101225" strokeWidth="2" />
            <use href="#cloud-edge" fill="white" />
          </svg>
        </div>
        <div className="flight-origin" aria-hidden="true" />
        <svg className="flight-path" viewBox="0 0 320 110" fill="none" aria-hidden="true">
          <path d="M5 87 C67 116 196 44 137 25 C74 6 82 148 313 8" stroke="currentColor" strokeWidth="3" strokeDasharray="8 9" strokeLinecap="round" />
        </svg>
      </div>
      <ChapterDeck />
    </section>
  )
}
