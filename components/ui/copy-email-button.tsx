"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"
import { toast } from "sonner"

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  const reset = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(reset.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      window.clearTimeout(reset.current)
      setCopied(true)
      reset.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
      toast.error("Couldn’t copy the address", { description: `Select and copy ${email} instead.` })
    }
  }

  const Icon = copied ? Check : Copy
  return (
    <button type="button" className="email-copy" onClick={copy} data-copied={copied || undefined}>
      <Icon size={18} aria-hidden="true" />
      <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
      {copied && (
        <svg className="copy-burst" viewBox="0 0 96 96" fill="none" strokeWidth="5" strokeLinecap="round" aria-hidden="true">
          <path stroke="#eb4934" d="m19 19 7 7m45 45 7 7M48 10v8" />
          <path stroke="#149d88" d="m70 26 8-8M8 48h10m30 30v9" />
          <path stroke="#2877e2" d="m26 70-8 8m59-30h10" />
        </svg>
      )}
    </button>
  )
}
