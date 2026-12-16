"use client"

import { useEffect, useRef } from "react"
import { X, ShieldCheck } from "lucide-react"

export function ContactSuccessModal({ onClose, name }: { onClose: () => void; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialog.current?.showModal() }, [])

  return (
    <dialog ref={dialog} aria-labelledby="contact-confirmation" aria-describedby="contact-receipt" onClose={onClose}
      className="contact-confirmation"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div className="relative border border-border p-8 md:p-10">
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="absolute right-5 top-5 grid h-11 w-11 place-items-center border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground z-20"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative z-10 flex flex-col items-start text-left">
          <div className="mb-5 grid h-11 w-11 place-items-center border border-primary/40 bg-primary/10 text-primary">
            <ShieldCheck className="h-5 w-5" />
          </div>

          <p className="studio-label">MESSAGE RECEIVED</p>

          <h2 id="contact-confirmation" className="break-words mt-2 mb-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Thank you for reaching out{name ? `, ${name}` : ""}.
          </h2>

          <p id="contact-receipt" className="mb-6 border-y border-border py-4 text-sm leading-relaxed text-muted-foreground">
            Your message has been received safely.
          </p>

          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="review-toggle"
          >
            Back to contact <span>→</span>
          </button>
        </div>
      </div>
    </dialog>
  )
}
