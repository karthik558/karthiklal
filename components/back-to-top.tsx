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
  // Bank along the direct route. Keep the centre and scale between their
  // live start and home values, including when Hello is already near home.
  const duration = 1150
  const bank = Math.max(-18, Math.min(18, (x - endX) * .08))
  const path = Array.from({ length: 25 }, (_, index) => {
    const t = index / 24
    const cx = x + (endX - x) * t
    const cy = y + (endY - y) * t
    const size = startSize + (origin.width - startSize) * t
    const angle = startBank * (1 - t) + bank * Math.sin(t * Math.PI)
    return { transform: `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%) scale(${size / width}) rotate(${angle}deg)` }
  })

  sky.setAttribute("data-returning", "")
  const flight = plane.animate(path, { duration, easing: "cubic-bezier(.34,0,.26,1)" })
  flight.id = "return-home"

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
