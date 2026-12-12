"use client"

import { type RefObject, useEffect, useRef } from "react"
import Flower from "@/components/ui/flower"

const homeStops = [
  ["home", "Hello"],
  ["about", "About me"],
  ["principles", "Principles"],
  ["portfolio", "Selected work"],
  ["services", "Services"],
  ["skills", "Toolkit"],
  ["experience", "Experience"],
  ["certifications", "Credentials"],
  ["journal", "Journal"],
  ["testimonials", "Testimonials"],
] as const

const point = (p: number) => ({ x: 28 + 9 * Math.sin(p * Math.PI * 4), y: 20 + p * 360 })
const path = Array.from({ length: 121 }, (_, i) => {
  const { x, y } = point(i / 120)
  return `${i ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`
}).join(" ")

const distances = [0]
for (let i = 1; i <= 120; i++) {
  const a = point((i - 1) / 120), b = point(i / 120)
  distances.push(distances[i - 1] + Math.hypot(b.x - a.x, b.y - a.y))
}

/** One passive scroll listener; no React renders or layout reads on scroll. */
export default function PortfolioScrollbar({ home = false, scrollRef }: {
  home?: boolean
  scrollRef?: RefObject<HTMLElement | null>
}) {
  const root = useRef<HTMLElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const handle = useRef<HTMLSpanElement>(null)
  const dragOffset = useRef(0)
  const ink = useRef<SVGPathElement>(null)
  const counter = useRef<HTMLOutputElement>(null)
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
    const links = Array.from(root.current!.querySelectorAll<HTMLAnchorElement>(".journey-stop"))
    let frame = 0
    let lastSegment = -1
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => {
      frame = 0
      const scroll = Math.max(0, Math.min(container?.scrollTop ?? window.scrollY, limit.current))
      const progress = scroll / limit.current
      const offsets = positions.current
      let segment = 0
      while (segment + 1 < offsets.length && scroll >= offsets[segment + 1] - 1) segment++
      const start = offsets[segment]
      const end = offsets[segment + 1] ?? limit.current
      const withinChapter = Math.max(0, Math.min(1, (scroll - start) / Math.max(1, end - start)))
      const railProgress = (segment + withinChapter) / offsets.length
      const { x, y } = point(railProgress)
      if (handle.current) {
        handle.current.style.left = `${x / 56 * 100}%`
        handle.current.style.top = `${y / 400 * 100}%`
        handle.current.style.setProperty("--spin", `${reduced.matches ? 0 : progress * 540}deg`)
      }
      const sample = Math.min(119, Math.floor(railProgress * 120))
      const travelled = distances[sample] + (distances[sample + 1] - distances[sample]) * (railProgress * 120 - sample)
      if (ink.current) ink.current.style.strokeDashoffset = `${1 - travelled / distances[120]}`
      const percent = Math.round(progress * 100)
      const counterText = `${String(percent).padStart(2, "0")}%`
      const label = homeStops[segment][1]
      if (counter.current?.textContent !== counterText || lastSegment !== segment) {
        if (counter.current) counter.current.textContent = counterText
        slider.current?.setAttribute("aria-valuenow", String(percent))
        slider.current?.setAttribute("aria-valuetext", home ? `${label}, ${percent}%` : `${percent}%`)
        if (handle.current) handle.current.dataset.chapter = home ? label : counterText
      }
      if (segment === lastSegment) return
      lastSegment = segment
      links.forEach((link, i) => {
        if (i === segment) link.setAttribute("aria-current", "location")
        else link.removeAttribute("aria-current")
        link.dataset.passed = String(i <= segment)
      })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const measure = () => {
      const distance = container
        ? container.scrollHeight - container.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight
      if (root.current) root.current.hidden = distance <= 0
      limit.current = Math.max(1, distance)
      // A page without homepage chapters is one continuous scroll range.
      positions.current = home ? homeStops.map(([id]) => {
        const section = document.getElementById(id)
        const top = section ? section.getBoundingClientRect().top + window.scrollY - 100 : 0
        return Math.min(limit.current, Math.max(0, top))
      }) : [0]
      schedule()
    }
    const resize = new ResizeObserver(measure)
    resize.observe(container ?? document.body)
    if (container?.firstElementChild) resize.observe(container.firstElementChild)
    window.addEventListener("resize", measure)
    scroller.addEventListener("scroll", schedule, { passive: true })
    reduced.addEventListener("change", schedule)
    measure()
    return () => {
      resize.disconnect()
      window.removeEventListener("resize", measure)
      scroller.removeEventListener("scroll", schedule)
      reduced.removeEventListener("change", schedule)
      cancelAnimationFrame(frame)
    }
  }, [home, scrollRef])

  const scrub = (clientY: number) => {
    const bounds = rail.current?.getBoundingClientRect()
    if (!bounds) return
    const p = Math.max(0, Math.min(1, ((clientY - bounds.top) / bounds.height * 400 - 20) / 360))
    const chapter = p * positions.current.length
    const index = Math.min(Math.floor(chapter), positions.current.length - 1)
    const start = positions.current[index]
    const end = positions.current[index + 1] ?? limit.current
    go(start + (end - start) * (chapter - index), true)
  }

  return <aside ref={root} className="portfolio-journey" aria-label="Portfolio reading progress">
    <span className="journey-caption" aria-hidden="true">{home ? "EXPLORE" : "SCROLL"}</span>
    <div ref={rail} className="journey-rail">
      <svg viewBox="0 0 56 400" preserveAspectRatio="none" aria-hidden="true" className="journey-art">
        <path d={path} className="journey-track" />
        <path ref={ink} d={path} pathLength="1" className="journey-ink" />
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
          <svg viewBox="-24 -24 48 48"><Flower /></svg>
        </span>
      </div>
      {home && <nav aria-label="Portfolio chapters">
        {homeStops.map(([id, label], i) => (
          <a key={id} href={`#${id}`} className="journey-stop" aria-label={label}
            style={{ left: `${point(i / homeStops.length).x / 56 * 100}%`, top: `${point(i / homeStops.length).y / 400 * 100}%` }}
            onClick={event => { event.preventDefault(); go(positions.current[i] ?? 0) }}>
            <span className="journey-dot" />
            <span className="journey-label"><b>{String(i + 1).padStart(2, "0")}</b>{label}</span>
          </a>
        ))}
      </nav>}
    </div>
    <output ref={counter} className="journey-counter" aria-label="Page read" aria-live="off">00%</output>
  </aside>
}
