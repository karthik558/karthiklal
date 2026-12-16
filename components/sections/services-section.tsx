"use client"

import { ChapterHeading } from "@/components/sections/section-heading"
import { useState } from "react"
import { ToolSticker } from "@/components/ui/tool-sticker"
import { ArrowUpRight, Check } from "lucide-react"
import Link from "next/link"
import servicesData from "@/public/data/services.json"

const serviceDetails: Record<string, { title: string; outcome: string; deliverables: string[] }> = {
  "Network Security & Penetration Testing": {
    title: "Security & penetration testing",
    outcome: "Find weaknesses, strengthen your defenses, and prepare your team to respond.",
    deliverables: ["Network testing & vulnerability assessment", "Firewall configuration & threat protection", "Incident response & security training"],
  },
  "Full Stack Web Development": {
    title: "Web development",
    outcome: "Turn your idea into a responsive application that is fast, usable, and easy to maintain.",
    deliverables: ["React & Next.js applications", "APIs, databases & integrations", "Performance, SEO & deployment"],
  },
  "Cloud Hosting & Virtualization": {
    title: "Cloud & infrastructure",
    outcome: "Keep your systems dependable, with infrastructure built for daily operations and recovery.",
    deliverables: ["Cloud hosting & server virtualization", "Backups & disaster recovery", "Linux administration & monitoring"],
  },
  "Graphic Design & Branding": {
    title: "Design & branding",
    outcome: "Give your brand a consistent visual identity across screens, campaigns, and print.",
    deliverables: ["Visual identity & brand guidelines", "Interface design & prototypes", "Digital campaigns & print collateral"],
  },
}

export default function ServicesSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  return (
    <section id="services" tabIndex={-1} className="section-shell border-t-2 border-border">
      <div className="section-container">
        <ChapterHeading title="Services" accent="How I can help" model="gears" />
        <div className="service-list">
          {servicesData.services.map((service) => {
            const details = serviceDetails[service.title] || { title: service.title, outcome: service.description, deliverables: [] }
            const isExpanded = expandedId === service.id
            const panelId = `service-details-${service.id}`
            return (
              <article key={service.id} className="service-card">
                <h3>
                  <button
                    className="panel-toggle"
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : service.id)}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    aria-labelledby={`${panelId}-title`}
                    aria-describedby={`${panelId}-outcome`}
                  >
                    <span className="sticker-panel"><ToolSticker icon={service.icon} /></span>
                    <span className="ticket-divider" aria-hidden="true" />
                    <span id={`${panelId}-title`} className="service-title">{details.title}</span>
                    <span id={`${panelId}-outcome`} className="service-outcome">{details.outcome}</span>
                  </button>
                </h3>
                <div id={panelId} className="panel-fold" role="region" aria-labelledby={`${panelId}-title`} inert={!isExpanded}>
                  <div>
                    <ul>
                      {details.deliverables.map(item => (
                        <li key={item}><Check size={18} aria-hidden="true" />{item}</li>
                      ))}
                    </ul>
                    <Link href="/contact">Let’s talk <ArrowUpRight size={17} aria-hidden="true" /></Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
