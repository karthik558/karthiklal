"use client"

import Landscape from "@/components/sections/landscape"
import Link from "next/link"
import { Home, RotateCcw } from "lucide-react"
import { Clouds, LostFlight, Luminary } from "@/components/ui/sky-art"

type ErrorFallbackProps = {
  error: Error & { digest?: string }
  reset: () => void
  title?: string
}

export default function ErrorFallback({
  error,
  reset,
  title = "Something went wrong",
}: ErrorFallbackProps) {
  return (
    <section className="lost-page recovery-page">
      <Clouds className="lost-sky cloud-sky" count={2} />
      <div className="lost-art" aria-hidden="true">
        <Luminary night={false} />
        <Luminary night />
        <LostFlight />
      </div>
      <h1>{title}</h1>
      <p>This page didn’t load. Let’s give it another try.</p>
      <div className="cover-actions">
        <button type="button" onClick={reset}><RotateCcw aria-hidden="true" />Try again</button>
        <Link href="/"><Home aria-hidden="true" />Return home</Link>
      </div>
      {error.digest && <small>Reference {error.digest}</small>}
      <Landscape scene="repairs" />
    </section>
  )
}
