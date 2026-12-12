"use client"

import PageIntro from "@/components/ui/page-intro"
import { useState, useRef } from "react"
import dynamic from "next/dynamic"
import { Send, Check, Copy, LoaderCircle } from "lucide-react"
import { toast } from "sonner"
import { PROFILE_DATA, PUBLIC_SOCIAL_LINKS } from "@/lib/static-data"

const SUBJECT_OPTIONS = [
  "Security audit",
  "Web development",
  "IT consulting",
  "Infrastructure and cloud",
  "Design and branding",
  "General inquiry",
  "Other / Custom subject",
] as const

const ContactSuccessModal = dynamic(
  () => import("@/components/ui/contact-success-modal").then((mod) => mod.ContactSuccessModal),
  { ssr: false },
)

export default function ContactSection() {
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [senderName, setSenderName] = useState("")
  const [copied, setCopied] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState("")
  const [customSubject, setCustomSubject] = useState("")
  const [messageLength, setMessageLength] = useState(0)
  const customInputRef = useRef<HTMLInputElement>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const emailInputRef = useRef<HTMLInputElement>(null)
  const messageInputRef = useRef<HTMLTextAreaElement>(null)

  const email = PROFILE_DATA.personalInfo.email || "contact@karthiklal.in"

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Copy unavailable", { description: `Select and copy ${email} instead.` })
    }
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isLoading) return

    const form = event.currentTarget
    const formData = new FormData(form)
    const name = (formData.get("name") as string)?.trim() || ""
    const emailValue = (formData.get("email") as string)?.trim() || ""
    const message = (formData.get("message") as string)?.trim() || ""
    const website = (formData.get("website") as string) || ""

    const effectiveSubject =
      selectedSubject === "Other / Custom subject"
        ? customSubject.trim()
        : selectedSubject.trim()

    if (name.length < 2) {
      nameInputRef.current?.focus()
      toast.error("Name is required", {
        description: "Please enter your full name (minimum 2 characters).",
      })
      return
    }

    if (!emailValue || !emailValue.includes("@")) {
      emailInputRef.current?.focus()
      toast.error("Valid email is required", {
        description: "Please enter a valid email address.",
      })
      return
    }

    if (selectedSubject === "Other / Custom subject" && effectiveSubject.length < 2) {
      customInputRef.current?.focus()
      toast.error("Custom subject required", {
        description: "Please enter your custom subject (minimum 2 characters).",
      })
      return
    }

    if (message.length < 10) {
      messageInputRef.current?.focus()
      toast.error("Message is too short", {
        description: "Please provide at least 10 characters describing your inquiry.",
      })
      return
    }

    setIsLoading(true)

    try {
      const data = {
        name,
        email: emailValue,
        subject: effectiveSubject,
        message,
        website,
      }

      const controller = new AbortController()
      const timeout = window.setTimeout(() => controller.abort(), 15_000)
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: controller.signal,
      }).finally(() => window.clearTimeout(timeout))

      const responseData = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(responseData.error || "Failed to submit message")
      }

      setSenderName(name)
      setShowSuccessModal(true)
      setSelectedSubject("")
      setCustomSubject("")
      setMessageLength(0)
      form.reset()
    } catch (error) {
      toast.error("Message not sent", {
        description: error instanceof DOMException && error.name === "AbortError"
          ? "The request timed out. Please try again."
          : error instanceof Error
            ? error.message
            : "Failed to send message. Please try again later.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="contact-page page-shell">
      <div className="section-container">

        <PageIntro title="Good things start" accent="with a conversation." />

        <div className="contact-layout">

          {/* Left Info Column */}
          <div className="contact-channels font-mono text-xs">
            <div className="relative z-10 flex flex-col justify-between h-full space-y-8">
              <div>
                <div className="space-y-4">
                  <div className="contact-channel">
                    <div className="text-muted-foreground uppercase">EMAIL ADDRESS</div>
                    <div className="font-bold text-foreground text-sm uppercase">{email}</div>
                    <button
                      onClick={copyEmail}
                      className="inline-flex items-center gap-1.5 pt-2 text-foreground hover:underline font-bold uppercase"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span aria-live="polite">{copied ? "COPIED TO CLIPBOARD" : "COPY EMAIL"}</span>
                    </button>
                  </div>

                  <div className="contact-channel">
                    <div className="text-muted-foreground uppercase">LOCATION & TIMEZONE</div>
                    <div className="font-bold text-foreground text-sm uppercase">KERALA, INDIA // IST (UTC+5:30)</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-border">
                <div className="font-bold uppercase tracking-widest text-muted-foreground">
                  SOCIAL PROFILES
                </div>
                <div className="flex flex-wrap gap-2">
                  {PUBLIC_SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="studio-text-link contact-social"
                    >
                      {s.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Message form */}
          <div className="contact-form-panel">
            <div className="relative z-10">
              <form
                onSubmit={handleSubmit}
                aria-busy={isLoading}
                onReset={() => {
                  setSelectedSubject("")
                  setCustomSubject("")
                  setMessageLength(0)
                }}
                className="space-y-6 font-mono text-xs"
              >
              <div className="opacity-0 absolute -z-50 pointer-events-none select-none h-0 w-0 overflow-hidden" aria-hidden="true" tabIndex={-1}>
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="new-password" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="block uppercase tracking-wider text-muted-foreground mb-2 font-mono text-xs">YOUR NAME *</label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    required
                    type="text"
                    autoComplete="name"
                    minLength={2}
                    maxLength={80}
                    placeholder="Enter your full name"
                    className="w-full bg-background border-2 border-border p-3.5 text-foreground focus:outline-none focus:border-foreground"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block uppercase tracking-wider text-muted-foreground mb-2 font-mono text-xs">YOUR EMAIL *</label>
                  <input
                    ref={emailInputRef}
                    id="contact-email"
                    name="email"
                    required
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    placeholder="Enter your email address"
                    className="w-full bg-background border-2 border-border p-3.5 text-foreground focus:outline-none focus:border-foreground"
                  />
                </div>
              </div>

              <div>
                <label
                  id="contact-subject-label"
                  htmlFor="contact-subject"
                  className="block uppercase tracking-wider text-muted-foreground mb-2 font-mono text-xs cursor-pointer select-none"
                >
                  SUBJECT *
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  required
                  value={selectedSubject}
                  onChange={event => setSelectedSubject(event.target.value)}
                  className="w-full"
                >
                  <option value="" disabled>Select a subject</option>
                  {SUBJECT_OPTIONS.map(option => <option key={option} value={option}>{option}</option>)}
                </select>

                {selectedSubject === "Other / Custom subject" && (
                  <div className="mt-3 animate-in fade-in-0 slide-in-from-top-1 duration-150">
                    <label
                      htmlFor="custom-subject"
                      className="block uppercase tracking-wider text-muted-foreground mb-1.5 font-mono text-[11px]"
                    >
                      SPECIFY CUSTOM SUBJECT *
                    </label>
                    <input
                      ref={customInputRef}
                      id="custom-subject"
                      name="custom_subject"
                      required
                      type="text"
                      minLength={2}
                      maxLength={120}
                      value={customSubject}
                      onChange={(e) => {
                        setCustomSubject(e.target.value)
                      }}
                      placeholder="Enter your custom subject..."
                      className="w-full bg-background border-2 border-border p-3.5 text-foreground font-mono text-xs focus:outline-none focus:border-foreground"
                    />
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="contact-message" className="block uppercase tracking-wider text-muted-foreground font-mono text-xs">
                    YOUR MESSAGE *
                  </label>
                  <span id="message-count" className={`font-mono text-[11px] ${messageLength > 0 && messageLength < 10 ? "text-destructive font-bold" : "text-muted-foreground"}`}>
                    {messageLength > 0 && messageLength < 10
                      ? `MIN 10 CHARS (${messageLength}/10)`
                      : `${messageLength}/5000`}
                  </span>
                </div>
                <textarea
                  ref={messageInputRef}
                  id="contact-message"
                  aria-describedby="message-count"
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={6}
                  onChange={(e) => setMessageLength(e.target.value.length)}
                  placeholder="What are you working on? Tell me a little about it."
                  className="w-full bg-background border-2 border-border p-3.5 text-foreground focus:outline-none focus:border-foreground"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="paper-button w-full py-4 bg-foreground text-background font-mono text-xs font-bold uppercase tracking-wider border-2 border-foreground hover:bg-background hover:text-foreground transition-all duration-300 flex items-center justify-center gap-2 select-none cursor-pointer"
              >
                  <span aria-live="polite">{isLoading ? "SENDING MESSAGE..." : "SEND MESSAGE"}</span>
                  {isLoading ? <LoaderCircle aria-hidden="true" className="h-4 w-4 motion-safe:animate-spin" /> : <Send aria-hidden="true" className="h-4 w-4" />}
              </button>
            </form>
            </div>
          </div>
        </div>

        {showSuccessModal && <ContactSuccessModal
          onClose={() => setShowSuccessModal(false)}
          name={senderName}
        />}
      </div>
    </div>
  )
}
