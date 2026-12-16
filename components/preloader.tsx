"use client"

import { useEffect } from "react"
import { LoadingFlight } from "@/components/ui/sky-art"

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onComplete()
      return
    }
    // CSS may finish before hydration on a slow connection.
    const fallback = window.setTimeout(onComplete, 1800)
    return () => window.clearTimeout(fallback)
  }, [onComplete])

  return (
    <div className="editorial-preloader sky-screen" role="status" aria-label="Loading Karthik Lal’s portfolio"
      onAnimationEnd={event => { if (event.target === event.currentTarget) onComplete() }}>
      <LoadingFlight />
    </div>
  )
}
