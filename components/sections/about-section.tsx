import Landscape from "@/components/sections/landscape"
import { PROFILE_DATA } from "@/lib/static-data"
import { Clouds } from "@/components/ui/sky-art"
import Image from "next/image"
import { ArrowDownRight, ArrowUpRight, Cake, CodeXml, ConciergeBell, GraduationCap, Hotel, MapPin, ShieldCheck } from "lucide-react"
import SmoothLink from "@/components/smooth-link"

const profileFacts = [
  { label: "Age", value: "26", icon: Cake },
  { label: "Field", value: "Hospitality IT", icon: Hotel },
  { label: "Based in", value: "Keralam, India", icon: MapPin },
  { label: "Studying", value: "MCA · 2025–27", icon: GraduationCap },
]

const practices = [
  { title: "Operate", icon: ConciergeBell, text: "From guest Wi-Fi to the front desk, I keep the systems behind a hotel stay running." },
  { title: "Secure", icon: ShieldCheck, text: "I help teams protect their networks and respond when something goes wrong." },
  { title: "Build", icon: CodeXml, text: "I turn daily tasks like tracking devices and searching documents into tools my colleagues can use." },
]

export default function AboutSection() {
  return (
    <section id="about" tabIndex={-1} className="section-shell">
      <div className="profile-sky">
        <Clouds className="cloud-sky" count={6}>
          <Landscape scene="about-waterfall" />
        </Clouds>
        <div className="section-container profile-spread">
          <div>
            <div className="section-heading-copy">
              <h2 className="profile-title">Hacking <strong>systems,</strong> <span className="studio-serif">not relationships.</span></h2>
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
              <svg className="portrait-rays" viewBox="0 0 80 66" aria-hidden="true" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round">
                <path d="M56 48L11 30 18 18Z" fill="var(--sun)" />
                <path d="M70 37L49 7 61 3Z" fill="white" />
                <path d="M46 59L4 62 5 51Z" fill="white" />
              </svg>
            </div>
            <figcaption><strong>Karthik Lal</strong><span><MapPin aria-hidden="true" /> Keralam, India</span></figcaption>
            <i className="crew" aria-hidden="true" />
          </figure>
        </div>
      </div>
      <div className="section-container">
        <div className="profile-notebook">
          <dl className="profile-facts">
            {profileFacts.map(({ label, value, icon: Icon }) => (
              <div key={label}>
                <dt><Icon aria-hidden="true" />{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="about-practice-grid">
            {practices.map(({ title, icon: Icon, text }) => (
              <article key={title}>
                <header>
                  <Icon aria-hidden="true" />
                  <h3>{title}</h3>
                </header>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
