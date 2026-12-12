import { PROFILE_DATA } from "@/lib/static-data"
import dynamic from 'next/dynamic'
import JournalSection from '@/components/sections/journal-section'
import HomeMotion from '@/components/home-motion'
import HeroSectionStatic from "@/components/sections/hero-section-static"
import MarqueeSection from "@/components/sections/marquee-section"

// Dynamically import below-the-fold sections to optimize initial load
const AboutSection = dynamic(() => import("@/components/sections/about-section"))
const PrinciplesSection = dynamic(() => import("@/components/sections/principles-section"))
const PortfolioSection = dynamic(() => import("@/components/sections/portfolio-section"))
const ServicesSection = dynamic(() => import("@/components/sections/services-section"))
const ExperienceSection = dynamic(() => import("@/components/sections/experience-section"))
const CertificationsSection = dynamic(() => import("@/components/sections/certifications-section"))
const SkillsSection = dynamic(() => import("@/components/sections/skills-section"))
const TestimonialsSection = dynamic(() => import("@/components/sections/testimonials-section"))

// Enhanced Structured Data for SEO - targeting "Karthik Lal" searches
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Karthik Lal",
  "description": PROFILE_DATA.personalInfo.seoDescription,
  "url": "https://karthiklal.in",
  "image": [
    "https://karthiklal.in/user/hero.webp",
    "https://karthiklal.in/user/about.jpg"
  ],
  "sameAs": [
    "https://linkedin.com/in/karthiklal",
    "https://github.com/karthik558",
    "https://x.com/_karthiklal",
    "https://instagram.com/_karthiklal"
  ],
  "jobTitle": ["IT Manager", "Full-Stack Developer", "Cybersecurity Specialist", "AI Engineer"],
  "worksFor": {
    "@type": "Organization",
    "name": "IHCL (Indian Hotels Company Limited)",
    "url": "https://www.ihcltata.com/"
  },
  "alumniOf": [
    {
      "@type": "CollegeOrUniversity", 
      "name": "Uttaranchal University",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Dehradun",
        "addressRegion": "Uttarakhand",
        "addressCountry": "IN"
      }
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Kerala",
    "addressCountry": "IN"
  },
  "email": PROFILE_DATA.personalInfo.email,
  "knowsAbout": [
    "AI Engineering",
    "Document Intelligence",
    "Retrieval-Augmented Generation",
    "Cybersecurity",
    "Network Security", 
    "Penetration Testing",
    "Ethical Hacking",
    "React Development",
    "Next.js Development",
    "TypeScript Programming",
    "Rust Programming",
    "Python Development",
    "Linux System Administration",
    "Hotel IT Solutions",
    "Infrastructure Management",
    "Threat Intelligence",
    "DDOS Mitigation",
    "Phishing Defense",
    "Information Security"
  ],
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "name": "Certified Ethical Hacker (CEH)",
      "credentialCategory": "Professional Certification",
      "recognizedBy": {
        "@type": "Organization",
        "name": "EC-Council"
      }
    },
    {
      "@type": "EducationalOccupationalCredential", 
      "name": "Bachelor of Computer Applications (BCA)",
      "credentialCategory": "Degree"
    }
  ],
  "hasOccupation": {
    "@type": "Occupation",
    "name": "IT Manager",
    "occupationLocation": {
      "@type": "Country",
      "name": "India"
    },
    "skills": [
      "Cybersecurity",
      "Network Management", 
      "Web Development",
      "System Administration",
      "Threat Analysis"
    ]
  },
  "brand": {
    "@type": "Brand",
    "name": "Karthik Lal",
    "description": PROFILE_DATA.personalInfo.seoDescription
  }
}

export default function Home() {
  // Additional Website/Organization structured data
  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Karthik Lal - Official Portfolio",
    "alternateName": "Karthik Lal Website",
    "url": "https://karthiklal.in",
    "description": PROFILE_DATA.personalInfo.seoDescription,
    "author": {
      "@type": "Person",
      "name": "Karthik Lal"
    }
  }

  return (
    <div className="relative home-experience">
      <HomeMotion />
      {/* Enhanced Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
      />
      
      <HeroSectionStatic />
      <MarqueeSection />
      <AboutSection />
      <PrinciplesSection />
      <PortfolioSection />
      <ServicesSection />
      <SkillsSection />
      <ExperienceSection />
      <CertificationsSection />
      <JournalSection />
      <TestimonialsSection />
    </div>
  )
}
