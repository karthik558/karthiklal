import { Clouds, Wordmark } from "@/components/ui/sky-art"
import Link from "next/link"
import { ArrowRight, ArrowUp } from "lucide-react"
import SmoothLink from "@/components/smooth-link"
import SocialLinks from "@/components/ui/social-links"
import { PROFILE_DATA } from "@/lib/static-data"

const footerLinks = [
  ["Home", "/"], ["About", "/#about"], ["Projects", "/projects"],
  ["Services", "/#services"], ["Blog", "/blog"], ["Stories", "/stories"], ["Contact", "/contact"],
] as const

export default function Footer() {
  return (
    <footer id="landing" className="landing">
      <div className="landing-sky">
        <Clouds className="landing-edge" count={2} />
        <Clouds className="landing-clouds" />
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
            <div className="landing-signature">From Kerala, India
              <span>Karthik Lal</span>
            </div>
          </div>
          <div className="landing-legal">
            <span>© {new Date().getFullYear()} Karthik Lal</span>
            <nav aria-label="Legal">
              <Link href="/terms">Terms</Link><Link href="/privacy-policy">Privacy</Link><Link href="/cookies">Cookies</Link>
            </nav>
          </div>
        </div>
      </div>
      <div className="landing-poster">
        <SmoothLink href="#main-content"><span className="crew" aria-hidden="true" />Back to top <ArrowUp size={20} /></SmoothLink>
      </div>
    </footer>
  )
}
