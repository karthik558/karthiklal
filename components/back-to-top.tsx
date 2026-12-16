"use client"

import { useLayoutEffect, useRef } from "react"
import { ArrowUp } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { resetScrollPosition } from "@/lib/scroll-utils"

function flyHome(start: DOMRect) {
  const plane = document.querySelector<HTMLCanvasElement>(".tour-plane")
  const sky = document.querySelector<HTMLElement>(".return-sky")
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
  const cruise = Math.min(innerWidth * .33, innerHeight * .28, 210)
  const width = parseFloat(getComputedStyle(plane).width)
  const pose = (cx: number, cy: number, size: number, bank: number) =>
    `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%) scale(${size / width}) rotate(${bank}deg)`

  const cover = sky.animate([
    { transform: "translateY(-135%)" },
    { transform: "translateY(0)" },
  ], { duration: 320, easing: "ease-out", fill: "forwards" })
  cover.onfinish = () => {
    cover.cancel()
    if (!sky.isConnected) return
    resetScrollPosition()
    sky.animate([
      { transform: "translateY(0)" },
      { transform: "translateY(0)", offset: .35 },
      { transform: "translateY(135%)" },
    ], { duration: 800, easing: "ease-in-out" })
  }

  const flight = plane.animate([
    { transform: pose(x, y, start.width, 0) },
    { transform: pose(x + innerWidth * .05, y * .8, cruise * .68, -42), offset: .23 },
    { transform: pose(turn ? innerWidth * .55 : x + (endX - x) * .45,
      (y + endY) * .47, cruise, turn ? 16 : -38), offset: .5 },
    { transform: pose(endX * (turn ? .7 : .9), endY * .9, origin.width * .85, -8), offset: .77 },
    { transform: pose(endX, endY, origin.width, 0) },
  ], { duration: 1350, easing: "ease-in-out" })
  flight.id = turn ? "return-turn" : "return-climb"
}

export default function BackToTop() {
  const pathname = usePathname()
  const launch = useRef<HTMLSpanElement>(null)
  const departure = useRef<DOMRect | null>(null)

  // The footer persists across routes. Wait for the homepage before measuring its cover.
  useLayoutEffect(() => {
    if (pathname === "/" && departure.current) flyHome(departure.current)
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
