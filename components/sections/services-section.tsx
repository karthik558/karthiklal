"use client"

import { useState } from "react"
import { ChapterHeading } from "@/components/sections/section-heading"
import CollectionAction from "@/components/ui/collection-action"
import { ToolSticker } from "@/components/ui/tool-sticker"
import servicesData from "@/public/data/services.json"

const serviceDetails: Record<string, { title: string; summary: string; deliverables: string[] }> = {
  "Network Security & Penetration Testing": {
    title: "Security",
    summary: "Find weak spots and protect your network.",
    deliverables: ["Penetration testing", "Firewall configuration", "Incident response"],
  },
  "Full Stack Web Development": {
    title: "Web development",
    summary: "Build fast, accessible websites and apps.",
    deliverables: ["React & Next.js apps", "APIs & databases", "SEO & deployment"],
  },
  "Cloud Hosting & Virtualization": {
    title: "Cloud hosting",
    summary: "Keep servers running and data backed up.",
    deliverables: ["Hosting & virtualization", "Backups & recovery", "Linux monitoring"],
  },
  "Graphic Design & Branding": {
    title: "Design & branding",
    summary: "Bring your brand to life on screen and in print.",
    deliverables: ["Brand guidelines", "Interface prototypes", "Print & digital campaigns"],
  },
}

const services = servicesData.services.map(({ id, icon, title, description }) => ({
  id,
  icon,
  ...(serviceDetails[title] ?? { title, summary: description, deliverables: [] }),
}))

export default function ServicesSection() {
  const [expanded, setExpanded] = useState<number | null>(null)
  if (!services.length) return null

  return (
    <section id="services" tabIndex={-1} className="section-shell border-t-2 border-border">
      <div className="section-container">
        <ChapterHeading title="Services" accent="How I can help" model="gears" />
        <div className="service-grid">
          {services.map(({ id, title, icon, summary, deliverables }) => {
            const open = expanded === id
            const detailsId = `service-details-${id}`
            return (
              <article key={id} className="service-card">
                <div className="sticker-panel" aria-hidden="true">
                  <ToolSticker icon={icon} />
                </div>
                <span className="ticket-divider" aria-hidden="true" />
                <div className="service-copy">
                  <h3>{title}</h3>
                  {deliverables.length > 0 && (
                    <button
                      type="button"
                      className="panel-toggle"
                      aria-label={`${title} details`}
                      aria-controls={detailsId}
                      aria-expanded={open}
                      onClick={() => setExpanded(open ? null : id)}
                    />
                  )}
                  <p inert={open}>{summary}</p>
                  {deliverables.length > 0 && (
                    <ul id={detailsId} inert={!open}>
                      {deliverables.map(item => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                </div>
              </article>
            )
          })}
        </div>
        <CollectionAction href="/contact">Let’s talk</CollectionAction>
      </div>
    </section>
  )
}
