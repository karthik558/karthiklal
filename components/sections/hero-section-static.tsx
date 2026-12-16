import Sculpture from "@/components/ui/sculpture"
import { Clouds } from "@/components/ui/sky-art"
import { ArrowDownRight, ArrowUpRight, Facebook, Github, Instagram, Linkedin } from "lucide-react"
import SmoothLink from "@/components/smooth-link"
import { SOCIALS_DATA } from "@/lib/static-data"

const icons = { Github, Linkedin, Instagram, Facebook }
const chapters = [
  ["about", "About me"],
  ["portfolio", "My projects"],
  ["services", "Services"],
  ["journal", "The blog"],
]

// Keep the cloud edge independent of the illustration so the two can move at different speeds.
function CloudBank() {
  return (
    <svg aria-hidden="true" className="cloud-bank" preserveAspectRatio="none" viewBox="0 0 1440 760">
      <defs>
        <path id="cloud-silhouette" d="M-30 -20 H650 Q720 -2 717 74 C840 60 878 200 793 249 Q826 341 731 382 C813 405 813 504 789 531 Q890 487 938 589 Q1005 574 1034 642 Q1118 600 1165 655 Q1244 602 1295 655 Q1370 541 1480 615 L1480 725 Q1346 783 1273 723 Q1217 796 1107 727 Q1030 785 922 715 Q780 784 690 710 Q594 800 500 719 Q369 791 305 725 Q218 794 145 722 Q39 793 -30 693Z"/>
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
      <nav aria-label="Explore my portfolio" className="chapter-deck">
        {chapters.map(([id, title]) => (
          <SmoothLink key={id} href={`/#${id}`} className="chapter-link">
            <span className="chapter-card">
              <span className="chapter-art">
                <span className="crew" aria-hidden="true" />
              </span>
              <span className="ticket-divider">{title}</span>
            </span>
          </SmoothLink>
        ))}
      </nav>
    </section>
  )
}
