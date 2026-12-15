"use client"

import { useEffect } from "react"
import { useReducedMotion } from "framer-motion"

const revealSelector = [
  ".section-heading-copy",
  ".profile-poster",
  ".profile-summary p",
  ".profile-spread .cover-actions",
  ".profile-facts > div",
  ".registry-toolbar",
  ".collection-expand",
  ".principle-footnote",
  ".section-heading-row a",
  "#skills article",
  "#services article",
  ".record-grid > article",
  ".about-practice-grid > article",
  ".principle-grid > article",
  "#portfolio .book-filters",
  ".landing-columns > *",
  ".review-card",
  "#journal .journal-card",
].join(",")

const mix = (a: number, b: number, t: number) => a + (b - a) * t
const ease = (t: number) => t * t * (3 - 2 * t)

function waypoint(node: Element) {
  const rect = node.getBoundingClientRect()
  let y = rect.top + rect.height / 2
  // Teamwork pins its heading. Use its original row for the flight so the
  // last leg still spans the section, even when the reviews are expanded.
  const intro = node.closest(".review-intro")
  if (intro?.parentElement) y += intro.parentElement.getBoundingClientRect().top - intro.getBoundingClientRect().top
  return { x: rect.left + rect.width / 2, y, size: rect.width }
}

// Follow the heading while it's readable. Between headings the plane climbs
// into the upper part of the viewport, then descends beside the next title.
function followChapters() {
  const plane = document.querySelector<HTMLCanvasElement>(".tour-plane")
  const origin = document.querySelector<HTMLElement>(".flight-origin")
  if (!plane || !origin) return
  // Enable the phone's heading slots before measuring a restored scroll position.
  plane.classList.add("flying")
  const stops = document.querySelectorAll<HTMLElement>(".flight-stop")
  const destination = () => {
    const { innerWidth: w, innerHeight: h, scrollY } = window
    const phone = w < 768
    const arrival = Math.min(h * .38, 350)
    let from = waypoint(origin)
    let to = null
    for (const stop of stops) {
      const point = waypoint(stop)
      if (!point.size) continue
      if (point.y > arrival) {
        to = point
        break
      }
      from = point
    }

    const end = to ?? {
      x: w * (phone ? .8 : .75),
      y: h - Math.min(h * .42, phone ? 206 : 115),
      size: phone ? 96 : 169,
    }
    const leave = Math.min(arrival, Math.max(Math.min(h * .17, 150), from.size * .8))
    const passed = Math.max(0, leave - from.y)
    const ahead = Math.max(0, to ? to.y - arrival : document.documentElement.scrollHeight - h - scrollY)
    if (!to && !ahead) return { ...end, bank: 0 }
    if (!passed) return { ...from, bank: 0 }

    const length = Math.max(1, passed + ahead)
    const p = passed / length
    const cruiseSize = Math.min(from.size, end.size, phone ? Math.max(68, w * .19) : w * .068, 78)
    const altitude = Math.max(cruiseSize * .58, Math.min(h * .06, 64))
    const climb = Math.min(length * .4, Math.max(1, 2 * (leave - altitude)))
    const descent = Math.min(length * .6, h * (to ? .66 : .95))
    const u = Math.min(1, passed / climb)
    const v = 1 - Math.min(1, ahead / descent)
    const size = mix(mix(from.size, cruiseSize, ease(u)), end.size, ease(v))

    // Match the heading's vertical velocity at each join. Approach from
    // above and to the left so the nose leads the plane into the title.
    const lift = (leave - altitude) * (1 - ease(u)) - climb * u * (1 - u) ** 2
    const drop = ((to ? arrival : end.y) - altitude) * ease(v)
      + (to ? descent * v * v * (1 - v) : 0)
    const turn = Math.sin(Math.PI * p) ** 2
    const approach = end.x - Math.min(w * .19, h * .21, 185)
    const arc = Math.min(w * .09, w * .84 - from.x) * turn
    const x = mix(mix(from.x, approach, ease(p)) + arc, end.x, ease(v))
    const y = altitude + lift + drop
    const bank = -12 * Math.sin(Math.PI * u) + 30 * Math.sin(Math.PI * v) + 6 * Math.sin(2 * Math.PI * p) * turn
    return { x, y, size, bank }
  }

  let target = destination()
  const pose = { ...target }
  let frame = 0
  let dirty = false
  let previous = 0
  const fly = (now: number) => {
    if (dirty) {
      target = destination()
      dirty = false
    }
    // One time-based response for position, scale and bank. Bound catch-up
    // after a big wheel event or dropped frame without overshooting on reversal.
    const dt = Math.max(1, Math.min(32, now - previous))
    previous = now
    const distance = Math.hypot(target.x - pose.x, target.y - pose.y, target.size - pose.size, target.bank - pose.bank)
    const speed = Math.max(1.8, window.innerHeight * .003)
    const step = distance < .35 ? 1 : Math.min(1 - Math.exp(-dt / 24), speed * dt / distance)
    pose.x = mix(pose.x, target.x, step)
    pose.y = mix(pose.y, target.y, step)
    pose.size = mix(pose.size, target.size, step)
    pose.bank = mix(pose.bank, target.bank, step)
    plane.style.transform = `translate3d(${pose.x}px,${pose.y}px,0) translate(-50%,-50%) scale(${pose.size / 256}) rotate(${pose.bank}deg)`
    frame = step < 1 ? requestAnimationFrame(fly) : 0
  }
  const schedule = () => {
    dirty = true
    if (!frame) {
      previous = performance.now() - 16
      frame = requestAnimationFrame(fly)
    }
  }
  const observer = new ResizeObserver(schedule)
  observer.observe(document.body)
  observer.observe(origin)
  for (const stop of stops) observer.observe(stop.parentElement!)
  window.addEventListener("scroll", schedule, { passive: true })
  window.addEventListener("resize", schedule)
  fly(performance.now())
  return () => {
    observer.disconnect()
    window.removeEventListener("scroll", schedule)
    window.removeEventListener("resize", schedule)
    cancelAnimationFrame(frame)
    plane.classList.remove("flying")
    plane.style.removeProperty("transform")
  }
}

/** Enhance server-rendered sections without transforming modal or sticky ancestors. */
export default function HomeMotion() {
  const reduced = useReducedMotion()

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let stopFlight: (() => void) | undefined
    let dispose: (() => void) | undefined
    let active = true
    async function syncMotion() {
      stopFlight?.()
      dispose?.()
      dispose = undefined
      if (preference.matches) return
      stopFlight = followChapters()
      try {
        const { mountSculptures } = await import("./home-sculptures")
        if (active && !preference.matches && !dispose) dispose = mountSculptures()
      } catch {
        // The illustrated fallback stays visible if the optional scene fails to load.
      }
    }
    syncMotion()
    preference.addEventListener("change", syncMotion)
    return () => {
      active = false
      preference.removeEventListener("change", syncMotion)
      stopFlight?.()
      dispose?.()
    }
  }, [])

  useEffect(() => {
    if (reduced) return
    const main = document.querySelector(".home-experience")
    if (!main) return
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        target.classList.toggle("reveal-arrived", isIntersecting)
      }
    })

    const register = (element: Element) => {
      if (element.matches(revealSelector)) observer.observe(element)
      element.querySelectorAll(revealSelector).forEach(child => observer.observe(child))
    }
    register(main)
    const footer = document.getElementById("landing")
    if (footer) register(footer)
    // Filtered results, expanded lists and streamed sections join the same reveal.
    const contentObserver = new MutationObserver(records => {
      for (const record of records) {
        record.addedNodes.forEach(node => { if (node instanceof Element) register(node) })
        record.removedNodes.forEach(node => {
          if (!(node instanceof Element) || node.isConnected) return
          observer.unobserve(node)
          node.querySelectorAll(revealSelector).forEach(child => observer.unobserve(child))
        })
      }
    })
    contentObserver.observe(main, { childList: true, subtree: true })
    return () => {
      contentObserver.disconnect()
      observer.disconnect()
      document.querySelectorAll(".reveal-arrived").forEach(element => element.classList.remove("reveal-arrived"))
    }
  }, [reduced])

  return null
}
