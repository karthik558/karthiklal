"use client"

import { useEffect, useRef } from "react"
import { ArrowRight, X } from "lucide-react"

export function ContactSuccessModal({ onClose, name }: { onClose: () => void; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialog.current?.showModal() }, [])

  return (
    <dialog ref={dialog} aria-labelledby="contact-confirmation" aria-describedby="contact-receipt" onClose={onClose}
      className="contact-confirmation"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div className="receipt-body relative">
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>
        <div className="receipt-sky" aria-hidden="true">
          <svg viewBox="0 0 260 140" height="100%" fill="var(--ink)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
            <path d="M154 132V90h14v42" />
            <rect x="110" y="32" width="102" height="73" rx="16" fill="var(--tomato)" />
            <rect x="117" y="27" width="88" height="78" rx="13" fill="var(--icon-coral)" />
            <path d="M125 45h72" strokeWidth="11" />
            <g className="receipt-letter">
              <rect x="133" y="30" width="56" height="34" rx="4" fill="white" />
              <path d="m135 32 26 19 26-19" fill="none" />
              <circle cx="161" cy="50" r="5" fill="var(--sun)" strokeWidth="2" />
            </g>
            <path d="M119 50h84v39h-84Z" fill="var(--icon-coral)" stroke="none" />
            <circle cx="161" cy="78" r="18" fill="var(--sun)" />
            <path d="m153 78 6 6 11-13" fill="none" />
            <path d="M48 132h174" />
          </svg>
        </div>
        <h2 id="contact-confirmation">Got it{name ? `, ${name}` : ""}!</h2>
        <p id="contact-receipt">Your message has been received. Thanks for reaching out!</p>
        <button type="button" className="collection-button" onClick={() => dialog.current?.close()}>
          Back to contact <ArrowRight aria-hidden="true" size={32} strokeWidth={2.8} />
        </button>
      </div>
    </dialog>
  )
}
