"use client"

import { useLayoutEffect, useRef } from "react"
import { ArrowUp } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { resetScrollPosition } from "@/lib/scroll-utils"

function flyHome(start: DOMRect, fromSubpage = false) {
  const plane = document.querySelector<HTMLCanvasElement>(".tour-plane")
  const sky = document.querySelector<HTMLElement>(".return-sky")
  if (sky?.hasAttribute("data-returning")) return
  const origin = document.querySelector(".flight-origin")?.getBoundingClientRect()
  document.getElementById("main-content")?.focus({ preventScroll: true })
  if (!plane || !sky || !origin || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    resetScrollPosition()
    return
  }

  // Move the page only while the clouds cover it. The canvas keeps flying
  // in viewport coordinates and finishes at the cover's actual plane slot.
  const x = start.left + start.width / 2
  const y = start.top + start.height / 2
  const endX = origin.left + origin.width / 2
  const endY = origin.top + window.scrollY + origin.height / 2
  const turn = x > endX
  const duration = 1400
  const width = parseFloat(getComputedStyle(plane).width)
  const lift = Math.min(innerHeight * .18, endY * (turn ? .5 : .16))
  const reach = turn ? Math.min(innerWidth * .28, endX * .65) : innerWidth * .09

  // Sample one cubic arc so the plane banks through the turn without hard corners.
  // Keep the same transform list as the scroll flight for a seamless handoff.
  const path = Array.from({ length: 41 }, (_, index) => {
    const t = index / 40
    const u = 1 - t
    const arc = (a: number, b: number, c: number, d: number) =>
      u ** 3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t ** 3 * d
    const cx = arc(x, x + (turn ? reach * .25 : -reach), endX - reach, endX)
    const cy = arc(y, y - lift, endY - lift, endY)
    const size = start.width * u + origin.width * t + Math.sin(t * Math.PI) * Math.min(42, innerWidth * .09)
    const bank = turn ? -20 * Math.sin(t * Math.PI * 2) : -32 * Math.sin(t * Math.PI) * u
    return { transform: `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%) scale(${size / width}) rotate(${bank}deg)` }
  })

  sky.setAttribute("data-returning", "")
  const flight = plane.animate(path, { duration, easing: "cubic-bezier(.34,0,.26,1)" })
  flight.id = turn ? "return-turn" : "return-climb"

  // A subpage has already swapped to the hero. Start covered on that first paint.
  const cover = sky.animate([
    { opacity: fromSubpage ? 1 : 0, transform: "scale(1.18)" },
    { opacity: 1, transform: "scale(1)" },
  ], { duration: duration * .2, easing: "ease-out" })
  cover.onfinish = () => {
    if (sky.isConnected) resetScrollPosition()
  }

  // Schedule both phases at launch so a slow scroll reset can't delay the reveal.
  const reveal = sky.animate([
    { opacity: 1, transform: "scale(1)" },
    { opacity: 0, transform: "scale(1.22)" },
  ], { delay: duration * .62, duration: duration * .34, easing: "ease-in-out", fill: "forwards" })
  const finish = () => {
    cover.cancel()
    reveal.cancel()
    sky.removeAttribute("data-returning")
  }
  flight.onfinish = flight.oncancel = finish
}

export default function BackToTop() {
  const pathname = usePathname()
  const launch = useRef<HTMLSpanElement>(null)
  const departure = useRef<DOMRect | null>(null)

  // The footer persists across routes. Wait for the homepage before measuring its cover.
  useLayoutEffect(() => {
    if (pathname === "/" && departure.current) flyHome(departure.current, true)
    departure.current = null
  }, [pathname])

  return (
    <Link className="landing-return" href="/" onNavigate={event => {
      if (!launch.current) return
      const start = launch.current.getBoundingClientRect()
      if (pathname !== "/") {
        departure.current = start
        return
      }
      event.preventDefault()
      if (window.location.hash) window.history.pushState(null, "", pathname + window.location.search)
      flyHome(start)
    }}>
      <span ref={launch} className="landing-plane" aria-hidden="true" />
      <span className="landing-return-label">Back to top <ArrowUp size={20} aria-hidden="true" /></span>
    </Link>
  )
}
