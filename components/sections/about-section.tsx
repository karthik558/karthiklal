import { PROFILE_DATA } from "@/lib/static-data"
import { Clouds } from "@/components/ui/sky-art"
import { ToolSticker } from "@/components/ui/tool-sticker"
import Image from "next/image"
import { ArrowDownRight, ArrowUpRight, Cake, GraduationCap, Hotel, MapPin } from "lucide-react"
import SmoothLink from "@/components/smooth-link"

const profileFacts = [
  { label: "Age", value: "26", icon: Cake },
  { label: "Field", value: "Hospitality IT", icon: Hotel },
  { label: "Based in", value: "Keralam, India", icon: MapPin },
  { label: "Studying", value: "MCA · 2025–27", icon: GraduationCap },
]

const practices = [
  { title: "Operate", icon: "Bell", text: "From guest Wi-Fi to the front desk, I keep the systems behind a hotel stay running." },
  { title: "Secure", icon: "Shield", text: "I help teams protect their networks and respond when something goes wrong." },
  { title: "Build", icon: "Terminal", text: "I turn daily tasks like tracking devices and searching documents into tools my colleagues can use." },
]

export default function AboutSection() {
  return (
    <section id="about" tabIndex={-1} className="section-shell">
      <div className="profile-sky">
        <Clouds className="cloud-sky" count={6} />
        <div className="section-container profile-spread">
          <div>
            <div className="section-heading-copy">
              <h2 className="profile-title">I keep complex <strong>systems</strong> <span className="studio-serif">calm.</span></h2>
              <span className="flight-stop" aria-hidden="true" />
            </div>
            <div className="profile-summary">
              {PROFILE_DATA.personalInfo.professionalSummary.split("\n\n").map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="cover-actions">
              <a href="https://www.linkedin.com/in/karthiklal/" target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight aria-hidden="true" />
              </a>
              <SmoothLink href="/#experience">Experience <ArrowDownRight aria-hidden="true" /></SmoothLink>
            </div>
          </div>
          <figure className="profile-poster">
            <div className="poster-print">
              <Image fill className="object-cover" src="/user/about.jpg" alt="Karthik Lal leaning over a white wall under a blue sky" loading="lazy" sizes="(min-width: 1280px) 440px, (min-width: 761px) 36vw, 80vw" />
            </div>
            <figcaption><strong>Karthik Lal</strong><span><MapPin aria-hidden="true" /> Keralam, India</span></figcaption>
            <i className="crew" aria-hidden="true" />
          </figure>
        </div>
      </div>
      <div className="section-container">
        <dl className="profile-facts">
          {profileFacts.map(({ label, value, icon: Icon }) => (
            <div key={label}>
              <dt><Icon aria-hidden="true" />{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="about-practice-grid">
          {practices.map((practice, index) => (
            <article key={practice.title}>
              <header>
                <span aria-hidden="true">0{index + 1}</span>
                <h3>{practice.title}</h3>
                <ToolSticker icon={practice.icon} />
              </header>
              <p className="ticket-divider">{practice.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
