"use client"

import type { ReactNode } from "react"
import { ArrowUp } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { resetScrollPosition } from "@/lib/scroll-utils"

function flyHome() {
  const plane = document.querySelector<HTMLCanvasElement>(".tour-plane.flying")
  const sky = document.querySelector<HTMLElement>(".return-sky")
  if (sky?.hasAttribute("data-returning")) return
  if (window.location.hash) window.history.pushState(null, "", window.location.pathname + window.location.search)
  const origin = document.querySelector(".flight-origin")?.getBoundingClientRect()
  document.getElementById("main-content")?.focus({ preventScroll: true })
  if (!window.scrollY || !plane || !sky || !origin || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    resetScrollPosition()
    return
  }

  // Move the page only while the clouds cover it. The canvas keeps flying
  // in viewport coordinates and finishes at the cover's actual plane slot.
  // Hello can launch mid-chapter. Continue from the live plane's position,
  // scale and bank, leaving the independent bobbing animation untouched.
  const style = getComputedStyle(plane)
  const width = parseFloat(style.width)
  const pose = new DOMMatrixReadOnly(style.transform)
  const x = pose.e + width / 2
  const y = pose.f + width / 2
  const startSize = width * Math.hypot(pose.a, pose.b)
  const startBank = Math.atan2(pose.b, pose.a) * 180 / Math.PI
  const endX = origin.left + origin.width / 2
  const endY = origin.top + window.scrollY + origin.height / 2
  const turn = x > endX
  const duration = 1400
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
    const size = startSize * u + origin.width * t + Math.sin(t * Math.PI) * Math.min(42, innerWidth * .09)
    const bank = startBank * u ** 3 + (turn ? -20 * Math.sin(t * Math.PI * 2) : -32 * Math.sin(t * Math.PI) * u)
    return { transform: `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%) scale(${size / width}) rotate(${bank}deg)` }
  })

  sky.setAttribute("data-returning", "")
  const flight = plane.animate(path, { duration, easing: "cubic-bezier(.34,0,.26,1)" })
  flight.id = turn ? "return-turn" : "return-climb"

  const cover = sky.animate([
    { opacity: 0, transform: "scale(1.18)" },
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

export function ReturnFlightLink({ children, ...props }: {
  children: ReactNode
  className: string
  "aria-label"?: string
}) {
  return (
    <Link href="/" {...props} onNavigate={event => {
      event.preventDefault()
      flyHome()
    }}>
      {children}
    </Link>
  )
}

export default function BackToTop() {
  const pathname = usePathname()
  if (pathname !== "/") return null

  return (
    <ReturnFlightLink className="landing-return">
      <span className="landing-plane" aria-hidden="true" />
      <span className="landing-return-label">Back to top <ArrowUp size={20} aria-hidden="true" /></span>
    </ReturnFlightLink>
  )
}
