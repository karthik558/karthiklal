"use client"

import { ChapterHeading } from "@/components/sections/section-heading"
import { useState } from "react"
import { ToolSticker } from "@/components/ui/tool-sticker"
import { ArrowRight, Check } from "lucide-react"
import Link from "next/link"
import servicesData from "@/public/data/services.json"

const serviceDetails: Record<string, { label: string; title: string; outcome: string; deliverables: string[] }> = {
  "Network Security & Penetration Testing": {
    label: "Security",
    title: "Security & penetration testing",
    outcome: "Find weaknesses, strengthen your defenses, and prepare your team to respond.",
    deliverables: ["Network testing & vulnerability assessment", "Firewall configuration & threat protection", "Incident response & security training"],
  },
  "Full Stack Web Development": {
    label: "Web dev",
    title: "Web development",
    outcome: "Turn your idea into a responsive application that is fast, usable, and easy to maintain.",
    deliverables: ["React & Next.js applications", "APIs, databases & integrations", "Performance, SEO & deployment"],
  },
  "Cloud Hosting & Virtualization": {
    label: "Cloud",
    title: "Cloud & infrastructure",
    outcome: "Keep your systems dependable, with infrastructure built for daily operations and recovery.",
    deliverables: ["Cloud hosting & server virtualization", "Backups & disaster recovery", "Linux administration & monitoring"],
  },
  "Graphic Design & Branding": {
    label: "Design",
    title: "Design & branding",
    outcome: "Give your brand a consistent visual identity across screens, campaigns, and print.",
    deliverables: ["Visual identity & brand guidelines", "Interface design & prototypes", "Digital campaigns & print collateral"],
  },
}

const services = servicesData.services.map(({ id, icon, title, description }) => ({
  id,
  icon,
  ...(serviceDetails[title] ?? { label: title, title, outcome: description, deliverables: [] }),
}))

export default function ServicesSection() {
  const [selected, setSelected] = useState(services[0]?.id)
  if (!services.length) return null

  return (
    <section id="services" tabIndex={-1} className="section-shell border-t-2 border-border">
      <div className="section-container">
        <ChapterHeading title="Services" accent="How I can help" model="gears" />
        <article className="service-card">
          <fieldset className="service-options">
            <legend className="sr-only">Choose a service</legend>
            {services.map(({ id, label, icon }) => (
              <label key={id}>
                <input
                  className="sr-only" type="radio" name="service" value={id}
                  checked={selected === id} onChange={() => setSelected(id)}
                  aria-controls="service-details"
                />
                <ToolSticker icon={icon} />
                {label}
                <ArrowRight size={24} strokeWidth={3} aria-hidden="true" />
              </label>
            ))}
          </fieldset>
          <span className="ticket-divider" aria-hidden="true" />
          <div className="service-feature">
            <div id="service-details" aria-live="polite" aria-atomic="true">
              {services.map(({ id, title, outcome, deliverables, icon }) => (
                <div key={id} className="service-print" inert={selected !== id}>
                  <div className="service-art" aria-hidden="true">
                    <svg viewBox="0 0 200 200" fill="var(--panel)" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
                      <path d="M100 20 123 3 129 34 167 21 157 56 194 54 171 87 198 106 166 120 185 155 147 151 142 189 111 166 87 198 75 162 37 182 42 145 4 144 27 114 2 89 35 78 13 43 55 50 54 12 86 35Z" />
                    </svg>
                    <ToolSticker icon={icon} />
                  </div>
                  <h3>{title}</h3>
                  <p>{outcome}</p>
                  <ul>
                    {deliverables.map(item => (
                      <li key={item}><Check size={20} strokeWidth={3} aria-hidden="true" />{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link href="/contact" className="collection-button">Let’s talk <ArrowRight size={32} strokeWidth={2.8} aria-hidden="true" /></Link>
          </div>
        </article>
      </div>
    </section>
  )
}
