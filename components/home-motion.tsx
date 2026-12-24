"use client"

import { useEffect } from "react"
import { useReducedMotion } from "framer-motion"

const revealSelector = [
  ".section-heading-copy",
  ".profile-poster",
  ".profile-summary p",
  ".profile-spread .cover-actions",
  ".profile-notebook",
  ".registry-toolbar",
  ".collection-action",
  ".section-heading-row a",
  "#skills article",
  "#services article",
  ".record-grid > article",
  ".principle-grid > article",
  "#portfolio .book-filters",
  ".landing-columns > *",
  ".review-card",
  ".journal-showcase",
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
  return { x: rect.left + rect.width / 2, y, size: rect.width, stop: node }
}

// Follow each title, then bank into a shallow arc below the header.
function followChapters(onPose: (bank: number, dt: number) => void) {
  const plane = document.querySelector<HTMLCanvasElement>(".tour-plane")
  const accents = document.querySelector<SVGSVGElement>(".flight-accents")
  const origin = document.querySelector<HTMLElement>(".flight-origin")
  if (!plane || !origin || !accents) return
  // Enable the phone's heading slots before measuring a restored scroll position.
  plane.classList.add("flying")
  const stops = document.querySelectorAll<HTMLElement>(".flight-stop")
  const landing = document.querySelector<HTMLElement>(".landing-plane")
  const returnSky = document.querySelector(".return-sky")
  const experience = document.getElementById("experience")
  const destination = () => {
    const { innerWidth: w, innerHeight: h } = window
    const phone = w < 768
    const arrival = Math.min(Math.max(w >= 1200 ? 188 : 168, h * .38), 350)
    let from = waypoint(origin)
    if (window.scrollY === 0) return { ...from, bank: 0, travel: 0 }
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

    const end = to ?? (landing ? waypoint(landing) : from)
    // A wide cover plane needs to start shrinking earlier on short screens.
    const leave = Math.max(Math.min(arrival, phone ? 165 : 192), 90 + from.size * .57)
    const passed = Math.max(0, leave - from.y)
    const ahead = Math.max(0, to ? to.y - arrival : end.y + end.size / 2 - h)
    if (!to && !ahead) return { ...end, bank: 0, travel: 0 }
    if (!passed) return { ...from, bank: 0, travel: 0 }

    const length = Math.max(1, passed + ahead)
    const cruiseSize = phone ? 67 : Math.min(92, w * .11)
    const altitude = phone ? 137 : 152
    const climb = Math.min(length * .42, (leave - altitude) * 3.5)
    const descent = Math.min(length - climb, h * (to ? .58 : .85))
    const u = Math.min(1, passed / climb)
    const v = 1 - Math.min(1, ahead / descent)
    // Hermite curves keep the title's scroll velocity at takeoff and landing.
    const lift = (leave - altitude) * (1 - ease(u)) - climb * u * (1 - u) ** 2
    const drop = ((to ? arrival : end.y - ahead) - altitude) * ease(v)
      + (to ? descent * v * v * (1 - v) : 0)
    const progress = passed / length
    // Longer stacks get more than one swoop. Drive it by distance, not time,
    // so a pause holds the same position and a reversal retraces the turn.
    const arc = Math.sin(Math.PI * progress)
    const turn = 2 * Math.PI * passed / Math.min(length, 1120)
    const travel = ease(u) * (1 - ease(v))
    const sweep = Math.sin(turn) * arc
    let size = mix(mix(from.size, cruiseSize + arc ** 2 * (phone ? 6 : 14), ease(u)), end.size, ease(v))
    const course = phone ? w - 55 + sweep * 13
      : Math.min(w - 128, mix(from.x, end.x, ease(progress)) + w * (.105 * arc ** 2 + .054 * sweep))
    let x = mix(mix(from.x, course, ease(u)), end.x, ease(v))
    const dip = (phone ? 22 : 32) * (1 - Math.cos(turn)) * travel
    const y = Math.max(86 + size * .55, altitude + lift + drop + dip)
    // Follow the timeline rail while the cards pass, even as filters or Highlights resize it.
    const timeline = experience?.contains(from.stop) && experience.querySelector(".record-grid")
    if (timeline) {
      const bounds = timeline.getBoundingClientRect()
      const clearance = Math.min(y - bounds.top, bounds.bottom - y)
      const along = ease(Math.min(1, Math.max(0, (clearance + 160) / 125)))
      const stacked = w <= 740
      x = mix(x, stacked ? bounds.right : bounds.left + 14, along)
      size = mix(size, stacked ? 32 : 56, along)
    }
    const bank = -18 * Math.sin(Math.PI * u) + 21 * Math.sin(Math.PI * v) + 14 * sweep * travel
    const stop = u < .15 ? from.stop : v > .92 && ahead < end.size * .3 ? end.stop : null
    return { x, y, size, bank, stop, travel }
  }

  let target = destination()
  const pose = { ...target }
  let lastStop = target.stop
  let touchdown = -Infinity
  let lastScroll = window.scrollY
  let frame = 0
  let dirty = false
  let previous = 0
  const fly = (now: number) => {
    const scroll = window.scrollY
    const scrolling = scroll !== lastScroll
    lastScroll = scroll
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
    const response = mix(23, 48, target.travel)
    // The return animation owns the visible plane while the page resets.
    // Park the scroll pose underneath it before the animation hands back control.
    const returning = scroll === 0 && returnSky?.hasAttribute("data-returning")
    const step = returning || distance < .35 ? 1 : Math.min(1 - Math.exp(-dt / response), speed * dt / distance)
    pose.x = mix(pose.x, target.x, step)
    pose.y = mix(pose.y, target.y, step)
    pose.size = mix(pose.size, target.size, step)
    pose.bank = mix(pose.bank, target.bank, step)
    // Re-arm only after leaving the title, so small scroll reversals don't
    // repeatedly fire the landing effect. Wait for the canvas on fast jumps.
    if (target.travel > .35) {
      lastStop = null
      touchdown = -Infinity
    }
    if (target.stop && target.stop !== lastStop && distance * (1 - step) < pose.size * .24) {
      lastStop = target.stop
      if (lastStop !== origin) touchdown = now
    }
    const t = Math.min(1, (now - touchdown) / 480)
    const bounce = Math.sin(t * Math.PI * 3) * (1 - t) ** 2
    const bank = pose.bank - bounce * 10
    const y = pose.y + bounce * pose.size * .075
    onPose(bank, dt)
    const transform = `translate3d(${pose.x}px,${y}px,0) translate(-50%,-50%) scale(${pose.size / 256}) rotate(${bank}deg)`
    plane.style.transform = transform
    accents.style.transform = transform
    accents.toggleAttribute("data-arriving", t < 1)
    accents.toggleAttribute("data-cruising", target.travel > .25 && (scrolling || distance > 2))
    frame = step < 1 || t < 1 || scrolling ? requestAnimationFrame(fly) : 0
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
    accents.removeAttribute("data-arriving")
    accents.removeAttribute("data-cruising")
    accents.style.removeProperty("transform")
  }
}

/** Enhance server-rendered sections without transforming modal or sticky ancestors. */
export default function HomeMotion() {
  const reduced = useReducedMotion()

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let stopFlight: (() => void) | undefined
    let sculptures: ReturnType<typeof import("./home-sculptures").mountSculptures>
    let active = true
    async function syncMotion() {
      stopFlight?.()
      sculptures?.dispose()
      sculptures = undefined
      if (preference.matches) return
      let currentBank = 0
      stopFlight = followChapters((bank, dt) => {
        currentBank = bank
        sculptures?.movePlane(bank, dt)
      })
      try {
        const { mountSculptures } = await import("./home-sculptures")
        if (active && !preference.matches && !sculptures) {
          sculptures = mountSculptures()
          sculptures?.movePlane(currentBank, 0)
        }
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
      sculptures?.dispose()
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
