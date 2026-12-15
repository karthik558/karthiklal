"use client"

import { createContext, useState, type ReactNode } from "react"
import { ThemeProvider as NextThemesProvider, useTheme, type ThemeProviderProps } from "next-themes"
import { motion } from "framer-motion"
import { Clouds, Luminary } from "@/components/ui/sky-art"

type Palette = "light" | "dark"
export const ThemeTransition = createContext<(theme: Palette) => void>(() => {})

function SkyTransition({ children }: { children: ReactNode }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [target, setTarget] = useState<Palette | null>(null)

  const switchTheme = (theme: Palette) => {
    if (target || theme === resolvedTheme) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setTheme(theme)
    else setTarget(theme)
  }

  // Change the palette only when the sky covers the page. The reverse trip
  // follows the same arc in the opposite direction.
  const covered = target === resolvedTheme
  const direction = target === "dark" ? 1 : -1
  return (
    <ThemeTransition.Provider value={switchTheme}>
      {children}
      {target && (
        <div className="sky-transition" aria-hidden="true">
          <motion.div
            className="sky-screen"
            data-sky={target}
            initial={{ y: `${direction * 115}%` }}
            animate={{ y: covered ? `${direction * -115}%` : "0%" }}
            transition={{ duration: .46, ease: covered ? [.6,0,.82,.35] : [.18,.65,.4,1] }}
            onAnimationComplete={() => covered ? setTarget(null) : setTheme(target)}
          >
            <Clouds className="sky-border" />
            <div className="sky-orbit">
              <Luminary night={target === "dark"} />
              <i className="sky-cloud" />
            </div>
          </motion.div>
        </div>
      )}
    </ThemeTransition.Provider>
  )
}

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider {...props}>
      <SkyTransition>{children}</SkyTransition>
    </NextThemesProvider>
  )
}
