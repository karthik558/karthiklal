"use client"

import Link from "next/link"
import { ArrowLeft, Home, Mail } from "lucide-react"
import { Clouds, Luminary } from "@/components/ui/sky-art"
import { PROFILE_DATA } from "@/lib/static-data"

const flightPath = "M24 160 C76 219 106 139 66 144 C20 151 119 232 307 206 S507 203 564 127"

export default function NotFoundPage() {
  return (
    <section className="lost-page">
      <Clouds className="lost-sky cloud-sky" count={2} />
      <div className="lost-art" aria-hidden="true">
        <span>4</span>
        <Luminary night={false} />
        <Luminary night />
        <span>4</span>
        <svg className="lost-flight" viewBox="0 0 600 240" fill="none" stroke="currentColor" strokeLinecap="round">
          <path d={flightPath} strokeDasharray="5 8" strokeWidth="2.5" />
          <circle cx="24" cy="160" r="5" fill="#ffd040" strokeWidth="3" />
          <g style={{ offsetPath: `path("${flightPath}")` }}>
            <image href="/art/biplane.webp" x="-72" y="-72" width="144" height="144" />
          </g>
        </svg>
      </div>
      <h1><span className="sr-only">404 — </span>Page not found</h1>
      <p>Looks like we flew off course.</p>
      <div className="cover-actions">
        <Link href="/"><Home aria-hidden="true" />Return home</Link>
        <button type="button" onClick={() => window.history.length > 1 ? window.history.back() : window.location.assign("/")}>
          <ArrowLeft aria-hidden="true" />Go back
        </button>
      </div>
      <a className="lost-report" href={`mailto:${PROFILE_DATA.personalInfo.email}?subject=Broken%20link`}>
        <Mail aria-hidden="true" size={17} />Report a broken link
      </a>
    </section>
  )
}
