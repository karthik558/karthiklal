"use client"

import { ReturnFlightLink } from "@/components/back-to-top"
import SmoothLink from "@/components/smooth-link"
import { type RefObject, useEffect, useId, useRef } from "react"

const homeStops = [
  ["home", "Hello"],
  ["about", "About me"],
  ["principles", "How I build"],
  ["portfolio", "Projects"],
  ["services", "Services"],
  ["skills", "Toolkit"],
  ["experience", "Experience"],
  ["certifications", "Credentials"],
  ["journal", "Journal"],
  ["testimonials", "Testimonials"],
  ["landing", "Contact"],
] as const

// Share a single curve between the inked contrail, stops and draggable rocket.
const bends = Math.PI * 4
const routeX = (progress: number) => 50 + 26 * Math.sin(progress * bends)
const route = Array.from({ length: 121 }, (_, i) => {
  const p = i / 120
  return `${i ? "L" : "M"}${routeX(p).toFixed(2)} ${(p * 400).toFixed(2)}`
}).join(" ")

function Rocket() {
  const hull = useId()
  return (
    <svg className="journey-rocket" viewBox="0 0 44 64" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round">
      <defs>
        <linearGradient id={hull} x1="0" x2="1" y1="0" y2=".12">
          <stop stopColor="var(--icon-coral)" />
          <stop offset=".24" stopColor="#ffe992" />
          <stop offset=".55" stopColor="var(--sun)" />
          <stop offset="1" stopColor="#ee8723" />
        </linearGradient>
      </defs>
      <g className="rocket-fire">
        <path fill="var(--icon-coral)" d="M15 20Q14 10 22 2Q30 10 29 20Z" />
        <path fill="#fff499" stroke="none" d="M19 20Q19 15 22 11Q25 15 25 20Z" />
      </g>
      <path fill="var(--icon-blue)" d="M15 18H29L31 26H13Z" />
      <path fill="var(--tomato)" d="M14 24Q0 18 3 42L13 36H31L41 42Q44 18 30 24Z" />
      <path fill="var(--ink)" opacity=".26" stroke="none" d="M30 24Q39 30 40 40L30 35Z" />
      <path fill={`url(#${hull})`} d="M13 23H31Q39 44 22 61Q5 44 13 23Z" />
      <path fill="var(--tomato)" d="M13.5 48Q22 51 30.5 48Q28 55 22 61Q16 55 13.5 48Z" />
      <path fill="var(--ink)" opacity=".26" stroke="none" d="M26 50L29 49Q27 54 22 59Z" />
      <circle cx="22" cy="35" r="7" fill="var(--icon-blue)" />
      <path fill="var(--ink)" opacity=".3" stroke="none" d="M16 35A6 6 0 0 1 28 35Q22 29 16 35" />
      <path d="M19 35L22 33M15 28L14 31M17 51L19 54" stroke="var(--icon-cream)" strokeLinecap="round" />
      <path d="M12 23Q22 26 32 23" strokeWidth="2.5" fill="none" />
    </svg>
  )
}

/** One passive scroll listener; no React renders or layout reads on scroll. */
export default function PortfolioScrollbar({ home = false, scrollRef }: {
  home?: boolean
  scrollRef?: RefObject<HTMLElement | null>
}) {
  const root = useRef<HTMLElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const handle = useRef<HTMLSpanElement>(null)
  const trail = useRef<SVGPathElement>(null)
  const readout = useRef<HTMLSpanElement>(null)
  const dragOffset = useRef(0)
  const slider = useRef<HTMLDivElement>(null)
  const positions = useRef<number[]>([0])
  const limit = useRef(1)
  const go = (top: number, immediate = false) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!scrollRef && window.lenis) window.lenis.scrollTo(top, { immediate: immediate || reduced })
    else (scrollRef?.current ?? window).scrollTo({ top, behavior: immediate || reduced ? "instant" : "smooth" })
  }

  useEffect(() => {
    const container = scrollRef?.current
    const scroller = container ?? window
    const links = Array.from(root.current!.querySelectorAll<HTMLAnchorElement>("a.journey-stop"))
    let frame = 0
    let width = 0
    let height = 0
    let lastScroll = 0
    let lastPercent = -1
    let lastSegment = -1
    const update = () => {
      frame = 0
      const scroll = Math.max(0, Math.min(container?.scrollTop ?? window.scrollY, limit.current))
      const progress = scroll / limit.current
      const offsets = positions.current
      let segment = 0
      while (segment + 1 < offsets.length && scroll >= offsets[segment + 1] - 1) segment++
      // The rocket, paint and drag target use the same continuous page fraction.
      const x = (routeX(progress) - 50) * width / 100
      const slope = .26 * width * bends * Math.cos(progress * bends)
      if (handle.current) {
        // Ignore tiny reversals as scrolling settles, but accumulate slow movement.
        const delta = scroll - lastScroll
        if (delta && (Math.abs(delta) >= 4 || scroll === 0 || scroll === limit.current)) {
          handle.current.toggleAttribute("data-ascending", delta < 0)
          lastScroll = scroll
        }
        handle.current.style.transform = `translate3d(${x}px,${progress * height}px,0)`
        handle.current.style.setProperty("--heading", `${-Math.atan2(slope, height)}rad`)
      }
      trail.current?.style.setProperty("--progress", `${progress * 100}%`)
      const percent = Math.round(progress * 100)
      if (percent !== lastPercent || lastSegment !== segment) {
        lastPercent = percent
        slider.current?.setAttribute("aria-valuenow", String(percent))
        const value = home ? `${homeStops[segment][1]} · ${percent}%` : `${percent}%`
        slider.current?.setAttribute("aria-valuetext", value)
        if (readout.current) readout.current.textContent = value
      }
      if (segment === lastSegment) return
      lastSegment = segment
      links.forEach((link, i) => {
        link.toggleAttribute("data-passed", i < segment)
        if (i === segment) link.setAttribute("aria-current", "location")
        else link.removeAttribute("aria-current")
      })
    }
    const schedule = () => { if (width && !frame) frame = requestAnimationFrame(update) }
    const measure = () => {
      if (!rail.current) return
      const distance = container
        ? container.scrollHeight - container.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight
      if (root.current) root.current.hidden = distance <= 0
      const rect = rail.current.getBoundingClientRect()
      width = rect.width
      height = rect.height
      // ResizeObserver measures the rail again when it becomes visible.
      if (!width) return
      limit.current = Math.max(1, distance)
      // A page without homepage chapters is one continuous scroll range.
      positions.current = home ? homeStops.map(([id]) => {
        const section = document.getElementById(id)
        const top = section ? section.getBoundingClientRect().top + window.scrollY - 100 : 0
        return id === "landing" ? limit.current : Math.min(limit.current, Math.max(0, top))
      }) : [0]
      links.forEach((link, i) => {
        const p = positions.current[i] / limit.current
        link.style.top = `${p * 100}%`
        link.style.left = `${routeX(p)}%`
      })
      schedule()
    }
    const resize = new ResizeObserver(measure)
    resize.observe(container ?? document.body)
    if (rail.current) resize.observe(rail.current)
    if (container?.firstElementChild) resize.observe(container.firstElementChild)
    window.addEventListener("resize", measure)
    scroller.addEventListener("scroll", schedule, { passive: true })
    measure()
    return () => {
      resize.disconnect()
      window.removeEventListener("resize", measure)
      scroller.removeEventListener("scroll", schedule)
      cancelAnimationFrame(frame)
    }
  }, [home, scrollRef])

  const scrub = (clientY: number) => {
    const bounds = rail.current?.getBoundingClientRect()
    if (!bounds) return
    const p = Math.max(0, Math.min(1, (clientY - bounds.top) / bounds.height))
    go(p * limit.current, true)
  }

  return <aside ref={root} className="portfolio-journey" aria-label="Portfolio reading progress">
    <div ref={rail} className="journey-rail">
      <svg aria-hidden="true" viewBox="0 0 100 400" preserveAspectRatio="none" className="journey-track" fill="none" strokeLinecap="round">
        <path d={route} stroke="white" strokeWidth="6" />
        <path d={route} stroke="var(--ink)" strokeWidth="3.5" />
        <path ref={trail} d={route} className="journey-trail" stroke="var(--sun)" strokeWidth="3" />
        <path d={route} stroke="white" strokeDasharray="1 9" strokeWidth="2" />
      </svg>
      <div ref={slider} className="journey-scrubber" role="slider" tabIndex={0} aria-label={home ? "Scroll through portfolio" : "Scroll through page"} aria-orientation="vertical" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return
          event.currentTarget.setPointerCapture(event.pointerId)
          const thumb = handle.current
          if (thumb && thumb.contains(event.target as Node)) {
            const bounds = thumb.getBoundingClientRect()
            dragOffset.current = event.clientY - bounds.top - bounds.height / 2
          } else {
            dragOffset.current = 0
            scrub(event.clientY)
          }
        }}
        onPointerMove={event => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) scrub(event.clientY - dragOffset.current)
        }}
        onKeyDown={event => {
          const top = scrollRef?.current?.scrollTop ?? window.scrollY
          const step = (scrollRef?.current?.clientHeight ?? window.innerHeight) * .8
          const actions: Record<string, number> = {
            Home: 0, End: limit.current, ArrowDown: top + 100, ArrowUp: top - 100,
            PageDown: top + step, PageUp: top - step,
          }
          if (event.key in actions) { event.preventDefault(); go(actions[event.key], true) }
        }}>
        <span ref={handle} className="journey-handle" aria-hidden="true">
          <Rocket />
          <span ref={readout} className="stop-label" />
        </span>
      </div>
      {home ? (
        <nav aria-label="Portfolio chapters">
          {homeStops.map(([id, label]) => {
            const marker = (
              <>
                <span aria-hidden="true" className="journey-dot" />
                <span className="stop-label">{label}</span>
              </>
            )
            return id === "home" ? (
              <ReturnFlightLink key={id} className="journey-stop" aria-label={label}>{marker}</ReturnFlightLink>
            ) : (
              <SmoothLink key={id} href={`/#${id}`} className="journey-stop" aria-label={label}>{marker}</SmoothLink>
            )
          })}
        </nav>
      ) : (
        <button type="button" className="journey-stop" aria-label="Scroll to top" onClick={() => go(0)}>
          <span aria-hidden="true" className="journey-dot" />
          <span className="stop-label">Top</span>
        </button>
      )}
    </div>
  </aside>
}
