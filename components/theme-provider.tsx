"use client"

import { createContext, useState, type ReactNode } from "react"
import { ThemeProvider as NextThemesProvider, useTheme, type ThemeProviderProps } from "next-themes"
import Flower from "@/components/ui/flower"

type Palette = "light" | "dark"
export const ThemeBloom = createContext<(theme: Palette) => void>(() => {})

function BloomProvider({ children }: { children: ReactNode }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [target, setTarget] = useState<Palette | null>(null)

  const switchTheme = (theme: Palette) => {
    if (target) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(theme)
      return
    }
    setTarget(theme)
  }

  return (
    <ThemeBloom.Provider value={switchTheme}>
      {children}
      {target && (
        <div
          className={resolvedTheme === target ? "theme-bloom is-revealing" : "theme-bloom"}
          data-theme={target}
          aria-hidden="true"
          onAnimationEnd={event => {
            if (event.target === event.currentTarget) setTarget(null)
          }}
        >
          <svg viewBox="-24 -24 48 48"><Flower /></svg>
          <svg viewBox="-24 -24 48 48" onAnimationEnd={() => setTheme(target)}>
            <Flower />
          </svg>
        </div>
      )}
    </ThemeBloom.Provider>
  )
}

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider {...props}>
      <BloomProvider>{children}</BloomProvider>
    </NextThemesProvider>
  )
}
