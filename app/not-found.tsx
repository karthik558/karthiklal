"use client"

import Landscape from "@/components/sections/landscape"
import Link from "next/link"
import { ArrowLeft, Home, Mail } from "lucide-react"
import { Clouds, LostFlight, Luminary } from "@/components/ui/sky-art"
import { PROFILE_DATA } from "@/lib/static-data"

export default function NotFoundPage() {
  return (
    <section className="lost-page">
      <Clouds className="lost-sky cloud-sky" count={2} />
      <div className="lost-art" aria-hidden="true">
        <span>4</span>
        <Luminary night={false} />
        <Luminary night />
        <span>4</span>
        <LostFlight />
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
      <Landscape scene="crossroads" />
    </section>
  )
}
