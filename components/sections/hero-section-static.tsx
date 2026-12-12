"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import Image from "next/image"
import { ArrowUpRight, Download, Facebook, Github, Instagram, Linkedin } from "lucide-react"
import { AnimatedButton } from "@/components/ui/animated-button"
import { PROFILE_DATA, SOCIALS_DATA } from "@/lib/static-data"

const icons = { Github, Linkedin, Instagram, Facebook }
const orbitPoint = (angle: number) => [
  250 + 245 * Math.cos(angle * Math.PI / 180),
  300 + 270 * Math.sin(angle * Math.PI / 180),
] as const
const flowerPath = Array.from({ length: 61 }, (_, index) => {
  const [x, y] = orbitPoint(145 + index * 2.5)
  return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`
}).join(" ")

export default function HeroSectionStatic() {
  const heroRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] })
  const orbitProgress = useSpring(scrollYProgress, { stiffness: 95, damping: 20 })
  const portraitScale = useTransform(orbitProgress, [0, 1], [1, 0.94])
  // The ellipse and marker share coordinates, so resizing never detaches the star.
  const starX = useTransform(orbitProgress, value => orbitPoint(145 + value * 150)[0])
  const starY = useTransform(orbitProgress, value => orbitPoint(145 + value * 150)[1])
  const progressOpacity = useTransform(orbitProgress, [0, 0.015], [0, 1])
  const flowerZ = useTransform(orbitProgress, value => (value < 0.35 ? 2 : 0))

  return (
    <section ref={heroRef} id="home" className="studio-hero">
      <div className="section-container">
        <div className="studio-hero-grid">
          <div className="studio-copy">
            <h1>KARTHIK<br /><span>LAL</span></h1>
            <div className="studio-statement"><span aria-hidden="true">↳</span><p>I build things that <em>work beautifully.</em><br />And systems you can trust.</p></div>
            <div className="hero-actions">
              <AnimatedButton href="/#portfolio" variant="primary">EXPLORE WORK <ArrowUpRight className="h-4 w-4" /></AnimatedButton>
              <AnimatedButton href="https://drive.google.com/file/d/1y1PklhkLbM9iFLGCOP4dFPj6DzDIzd7u/view?usp=drive_link" target="_blank" rel="noopener noreferrer" variant="outline">DOWNLOAD CV <Download className="h-4 w-4" /></AnimatedButton>
            </div>
          </div>
          <div className="studio-portrait-wrap">
            <svg className="studio-orbit-track" viewBox="0 0 500 600" preserveAspectRatio="none" aria-hidden="true">
              <path className="studio-flower-path-track" d={flowerPath} pathLength="1" />
              <motion.path
                className="studio-flower-path-progress"
                d={flowerPath}
                pathLength="1"
                style={{
                  pathLength: reducedMotion ? 1 : orbitProgress,
                  opacity: reducedMotion ? 1 : progressOpacity,
                }}
              />
            </svg>
            <motion.figure className="studio-portrait" style={{ scale: reducedMotion ? 1 : portraitScale }}>
              <Image src="/user/hero.webp" alt="Karthik Lal, IT manager and ethical hacker" fill priority sizes="(min-width: 601px) 40vw, 100vw" className="object-cover" />
            </motion.figure>
            <motion.svg
              className="studio-orbit-marker"
              viewBox="0 0 500 600"
              preserveAspectRatio="none"
              aria-hidden="true"
              style={{ zIndex: reducedMotion ? 2 : flowerZ }}
            >
              <motion.g style={{ x: reducedMotion ? 49.3 : starX, y: reducedMotion ? 454.9 : starY }}>
                <circle cx="0" cy="0" r="6" fill="currentColor" />
                {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
                  <ellipse key={angle} cx="0" cy="-14" rx="5" ry="9" fill="currentColor" transform={`rotate(${angle})`} />
                ))}
              </motion.g>
            </motion.svg>
          </div>
        </div>
        <div className="studio-baseline">
          <p className="hero-availability">{PROFILE_DATA.availability}</p>
          <div className="studio-social-group">
            {SOCIALS_DATA.socials.filter(s => s.active).sort((a, b) => a.priority - b.priority).map(s => {
              const Icon = icons[s.icon as keyof typeof icons];
              return Icon ? (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name} (${s.username})`}
                  className="studio-social-link"
                >
                  <Icon size={17} />
                  <span className="studio-social-tooltip" aria-hidden="true">
                    {s.username}
                  </span>
                </a>
              ) : null
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
