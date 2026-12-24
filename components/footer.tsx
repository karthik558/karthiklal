import { Clouds, Wordmark } from "@/components/ui/sky-art"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import CopyEmailButton from "@/components/ui/copy-email-button"
import BackToTop from "@/components/back-to-top"
import WorkPreview from "@/components/projects/work-preview"
import SmoothLink from "@/components/smooth-link"
import SocialLinks from "@/components/ui/social-links"
import { PROFILE_DATA } from "@/lib/static-data"

// Flame centres in panorama.webp, measured before object-fit cropping.
const lamps = [
  [182, 558], [396, 590], [419, 523, 12], [1219, 575], [1317, 582],
  [1433, 569], [1479, 576], [1536, 595],
]

const footerLinks = [
  ["Home", "/"], ["About", "/#about"], ["Projects", "/projects"],
  ["Services", "/#services"], ["Blog", "/blog"], ["Stories", "/stories"], ["Contact", "/contact"],
] as const

export default function Footer() {
  const { email } = PROFILE_DATA.personalInfo
  return (
    <footer id="landing" tabIndex={-1} className="landing">
      <div className="landing-sky">
        <Clouds className="landing-edge" count={2} />
        <div className="section-container">
          <div className="landing-columns">
            <div className="landing-brand">
              <SmoothLink href="/" className="comic-logo"><Wordmark /></SmoothLink>
              <SocialLinks />
            </div>
            <nav aria-label="Footer navigation">
              {footerLinks.map(([label, href]) => <SmoothLink key={href} href={href}>{label}</SmoothLink>)}
            </nav>
            <div className="landing-contact">
              <Link href="/contact">
                Let’s work together
                <svg className="mail-plane" viewBox="0 0 102 80" stroke="currentColor" fill="none" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                  <path d="M3 65c27 25 36-17 18-13S20 85 57 44" strokeDasharray="4 7" strokeWidth="2.5" />
                  <path d="M13 27 96 5 68 67 49 43Z" fill="white" />
                  <path d="m49 43-3 20 14-11 8 15 28-62Z" fill="var(--aqua)" />
                  <path d="M46 63 38 38 96 5 49 43Z" fill="var(--icon-coral)" />
                </svg>
              </Link>
              <div className="landing-mail">
                <a href={`mailto:${email}`}>{email}<ArrowRight size={17} aria-hidden="true" /></a>
                <CopyEmailButton email={email} />
              </div>
            </div>
            <div className="landing-signature">From Keralam, India
              <span>
                Karthik Lal
                <svg aria-hidden="true" viewBox="0 0 180 16" fill="none">
                  <path d="M3 11Q76 -2 176 5Q108 6 78 14" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </div>
          <div className="landing-legal">
            <span>© {new Date().getFullYear()} Karthik Lal</span>
            <nav aria-label="Legal">
              <Link href="/terms">Terms</Link><Link href="/privacy-policy">Privacy</Link><Link href="/cookies">Cookies</Link>
            </nav>
            <BackToTop />
          </div>
        </div>
      </div>
      <div className="landing-poster">
        <WorkPreview image="/art/panorama.webp" title="Keralam at sunset" sizes="100vw" panorama />
        <svg aria-hidden="true" className="lamp-lights" viewBox="0 0 1920 640">
          <defs>
            <radialGradient id="flame-glow">
              <stop stopColor="var(--icon-cream)" />
              <stop offset=".38" stopColor="var(--sun)" stopOpacity=".9" />
              <stop offset="1" stopColor="var(--icon-coral)" stopOpacity="0" />
            </radialGradient>
          </defs>
          {lamps.map(([x, y, radius = 33]) => (
            <g key={x} fill="url(#flame-glow)">
              <circle cx={x} cy={y} r={radius} />
              <ellipse cx={x} cy={y + radius + 2} rx={radius / 2} ry="5" opacity=".7" />
            </g>
          ))}
        </svg>
      </div>
    </footer>
  )
}
