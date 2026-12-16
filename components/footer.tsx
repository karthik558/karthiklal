import { Clouds, Wordmark } from "@/components/ui/sky-art"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import BackToTop from "@/components/back-to-top"
import WorkPreview from "@/components/projects/work-preview"
import SmoothLink from "@/components/smooth-link"
import SocialLinks from "@/components/ui/social-links"
import { PROFILE_DATA } from "@/lib/static-data"

const footerLinks = [
  ["Home", "/"], ["About", "/#about"], ["Projects", "/projects"],
  ["Services", "/#services"], ["Blog", "/blog"], ["Stories", "/stories"], ["Contact", "/contact"],
] as const

export default function Footer() {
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
              <Link href="/contact">Let’s work together</Link>
              <a href={`mailto:${PROFILE_DATA.personalInfo.email}`}>
                {PROFILE_DATA.personalInfo.email}<ArrowRight aria-hidden="true" />
              </a>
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
      </div>
    </footer>
  )
}
