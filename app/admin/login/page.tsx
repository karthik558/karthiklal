"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Clouds, Wordmark } from "@/components/ui/sky-art"
import { Lock, User, ArrowRight } from "lucide-react"
import Link from "next/link"
import { ThemeToggleAnimated } from "@/components/theme-toggle-animated"

export default function AdminLoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      })

      if (res.ok) {
        router.push("/admin")
        router.refresh()
      } else {
        const data = await res.json()
        setError(data.error || "INVALID CREDENTIALS")
      }
    } catch {
      setError("AN ERROR OCCURRED. PLEASE RETRY.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="studio-login sky-screen">
      <Clouds className="sky-border" />
      <header>
        <Link href="/" aria-label="Back to portfolio" className="comic-logo"><Wordmark /></Link>
        <ThemeToggleAnimated />
      </header>
      <section className="studio-panel">
        <i aria-hidden="true" className="crew" />
        <h1 className="editorial-heading">Portfolio <span className="studio-serif">Studio</span></h1>
        <form onSubmit={handleLogin}>
          <label>
            Username
            <span>
              <User size={18} aria-hidden="true" />
              <input required autoComplete="username" name="username" value={username}
                onChange={event => setUsername(event.target.value)} />
            </span>
          </label>
          <label>
            Password
            <span>
              <Lock size={18} aria-hidden="true" />
              <input required type="password" name="password" autoComplete="current-password"
                value={password} onChange={event => setPassword(event.target.value)} />
            </span>
          </label>
          {error && <p role="alert" className="text-destructive text-sm">{error}</p>}
          <button type="submit" disabled={isLoading} className="studio-action">
            {isLoading ? "Signing in…" : "Sign in"} <ArrowRight size={19} aria-hidden="true" />
          </button>
        </form>
      </section>
    </main>
  )
}
