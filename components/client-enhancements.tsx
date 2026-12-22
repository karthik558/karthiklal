"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { useTicketCutouts } from "@/hooks/use-ticket-cutouts"

const SmoothScroll = dynamic(() => import("@/components/smooth-scroll"), {
  ssr: false,
})

export default function ClientEnhancements() {
  const [enabled, setEnabled] = useState(false)
  const cursorPop = useRef<SVGSVGElement>(null)
  useTicketCutouts()

  useEffect(() => {
    const enable = () => setEnabled(true)
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(enable, { timeout: 1500 })
      return () => window.cancelIdleCallback(id)
    }

    const id = globalThis.setTimeout(enable, 500)
    return () => globalThis.clearTimeout(id)
  }, [])

  // One brief accent at the point of entry. The browser keeps moving the cursor.
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    if (!finePointer) return

    const pop = cursorPop.current

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target as Element | null
      if (!target) return

      const interactive = target.closest(
        'a, button, [role="button"], input[type="button"], input[type="submit"], [data-cursor-type="button"], [data-cursor-type="link"]'
      )
      if (!interactive || (event.relatedTarget instanceof Node && interactive.contains(event.relatedTarget))) return
      if (event.pointerType === "mouse" && !event.buttons && pop?.getClientRects().length &&
          !interactive.matches(':disabled, [aria-disabled="true"]')) {
        pop.getAnimations().forEach(animation => animation.cancel())
        pop.style.left = `${event.clientX}px`
        pop.style.top = `${event.clientY}px`
        pop.animate([
          { transform: "scale(.55)", opacity: 0 },
          { transform: "scale(1)", opacity: 1, offset: .35 },
          { transform: "scale(1.25)", opacity: 0 },
        ], { duration: 240, easing: "ease-out" })
      }
    }

    window.addEventListener("pointerover", handlePointerOver, { capture: true, passive: true })
    return () => window.removeEventListener("pointerover", handlePointerOver, { capture: true })
  }, [])

  return (
    <>
      <svg ref={cursorPop} aria-hidden="true" className="cursor-pop pointer-events-none fixed z-[100000] hidden opacity-0"
        width="36" height="36" viewBox="-18 -18 36 36" style={{ translate: "-50% -50%" }}
        strokeLinecap="round">
        <path d="M-7 0H-12M-5-5L-9-9M2-7L4-12" stroke="var(--ink)" strokeWidth="4" />
        <path d="M-7 0H-12M-5-5L-9-9M2-7L4-12" stroke="var(--sun)" strokeWidth="2" />
      </svg>
      {enabled && <SmoothScroll />}
    </>
  )
}
