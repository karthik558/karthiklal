import Sculpture from "@/components/ui/sculpture"
import { Clouds, FlightAccents } from "@/components/ui/sky-art"
import { PROFILE_DATA, PUBLIC_SOCIAL_LINKS } from "@/lib/static-data"
import { pageMetadata, personId, siteKeywords, siteUrl } from "@/lib/seo"
import StructuredData from "@/components/structured-data"
import { projectEvidence } from "@/lib/project-evidence"
import dynamic from 'next/dynamic'
import JournalSection from '@/components/sections/journal-section'
import HomeMotion from '@/components/home-motion'
import HeroSectionStatic from "@/components/sections/hero-section-static"

// Dynamically import below-the-fold sections to optimize initial load
const AboutSection = dynamic(() => import("@/components/sections/about-section"))
const PrinciplesSection = dynamic(() => import("@/components/sections/principles-section"))
const PortfolioSection = dynamic(() => import("@/components/sections/portfolio-section"))
const ServicesSection = dynamic(() => import("@/components/sections/services-section"))
const ExperienceSection = dynamic(() => import("@/components/sections/experience-section"))
const CertificationsSection = dynamic(() => import("@/components/sections/certifications-section"))
const SkillsSection = dynamic(() => import("@/components/sections/skills-section"))
const TestimonialsSection = dynamic(() => import("@/components/sections/testimonials-section"))

const { name, seoDescription } = PROFILE_DATA.personalInfo

export const metadata = pageMetadata({
  path: "/",
  title: name.toUpperCase(),
  keywords: [
    ...siteKeywords,
    "Who is Karthik Lal",
    "Karthik Lal IT Manager",
    "Karthik Lal Certified Ethical Hacker",
    "Karthik Lal Full Stack Developer",
    "Karthik Lal Keralam",
    "Karthik Lal India",
    "Karthik Lal IHCL",
    "Karthik Lal Cybersecurity",
    "Karthik Lal Portfolio",
    "Karthik Lal Developer",
    "Karthik Lal Website",
    "Cybersecurity Expert Keralam",
    "Web Developer Keralam",
    "Threat Intelligence Specialist",
    "IHCL IT Manager",
    "React Developer Keralam",
    "Next.js Developer India",
    "TypeScript Developer",
    "Rust Developer",
    "Python Developer",
    "Cybersecurity Researcher",
    "Penetration Testing Expert",
    "Network Management Specialist",
    "DDOS Mitigation Expert",
    "Phishing Defense Specialist",
    "Information Security Expert",
    "Linux System Administrator",
    "Hotel IT Solutions Expert",
    "Infrastructure Management",
    "CEH Certified Professional",
    "BCA Graduate Keralam",
    "MCA Student",
    "IT Manager",
    "Certified Ethical Hacker",
    "Cybersecurity Expert",
    "Full Stack Developer",
    "Web Developer",
    "Network Security",
    "Threat Intelligence",
    "Keralam India",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Penetration Testing",
    "Network Management",
    "DDOS Mitigation",
    "Phishing Defense",
    "Information Security",
    "Cyberattack Response",
    "Cybercrime Prevention",
    "Hotel IT Solutions",
    "Guest Connectivity",
    "CEH Certified",
    "BCA Graduate",
    "Cybersecurity",
    "React",
    "Next.js",
    "Rust",
    "Python",
    "Keralam",
    "portfolio",
    "developer",
    "designer",
    "3D",
    "web development",
    "UI/UX",
    "Keralam hacker",
    "Ethical hacker Keralam",
    "Karthik Lal ethical hacker",
  ],
  description: seoDescription,
})

const profile = {
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}#website`,
      url: siteUrl.href,
      name,
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}#profile`,
      url: siteUrl.href,
      name,
      description: seoDescription,
      isPartOf: { "@id": `${siteUrl}#website` },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name,
      url: siteUrl.href,
      description: seoDescription,
      image: new URL("/user/hero.webp", siteUrl).href,
      sameAs: PUBLIC_SOCIAL_LINKS.map(link => link.href),
      address: { "@type": "PostalAddress", addressRegion: "Keralam", addressCountry: "IN" },
      knowsAbout: ["Ethical hacking", "Network security", "Incident response", "Full-stack development", "Document search"],
      knowsLanguage: PROFILE_DATA.languages,
      alumniOf: { "@type": "CollegeOrUniversity", name: "Bharathiar University" },
    },
  ],
}

export default function Home() {
  return (
    <div className="relative home-experience">
      <HomeMotion />
      <StructuredData data={profile} />
      <FlightAccents />
      <div className="return-sky sky-screen" aria-hidden="true">
        <Clouds className="sky-border" />
      </div>
      <Sculpture className="tour-plane" name="plane" />
      <HeroSectionStatic />
      <AboutSection />
      <PrinciplesSection />
      <PortfolioSection summaries={Object.fromEntries(
        Object.entries(projectEvidence).map(([title, evidence]) => [title, evidence?.summary])
      )} />
      <ServicesSection />
      <SkillsSection />
      <ExperienceSection />
      <CertificationsSection />
      <JournalSection />
      <TestimonialsSection />
    </div>
  )
}
