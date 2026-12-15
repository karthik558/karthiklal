"use client"

import PageIntro from "@/components/ui/page-intro"
import { useState, useRef } from "react"
import dynamic from "next/dynamic"
import { Send, Check, Copy, LoaderCircle } from "lucide-react"
import { toast } from "sonner"
import SocialLinks from "@/components/ui/social-links"
import SiteSelect from "@/components/ui/site-select"
import { isValidMobile, mobileError } from "@/lib/contact"
import { PROFILE_DATA } from "@/lib/static-data"

const CUSTOM_SUBJECT = "Other / Custom subject"
const quickMessages: Record<string, { label: string; text: string }[]> = {
  "Security audit": [
    { label: "Audit scope", text: "Hi Karthik, we’re planning a security audit. What does your review cover and what would you need from us to get started?" },
    { label: "Get a quote", text: "Hi Karthik, could you share your pricing and next available dates for a security audit?" },
  ],
  "Web development": [
    { label: "New website", text: "Hi Karthik, I’m planning a new website. Could we discuss the features, timeline and budget?" },
    { label: "Redesign", text: "Hi Karthik, I’d like to improve an existing website. Can I send you the link for a review and an estimate?" },
  ],
  "IT consulting": [
    { label: "Book a call", text: "Hi Karthik, I’d like to book an IT consultation. When are you free for a short call?" },
    { label: "Review our setup", text: "Hi Karthik, we’d like a second opinion on our IT setup. Could you help us decide which upgrades to prioritize?" },
  ],
  "Infrastructure and cloud": [
    { label: "Cloud migration", text: "Hi Karthik, we’re considering a move to the cloud. Could you help us compare costs and plan the migration?" },
    { label: "Reliability", text: "Hi Karthik, we’d like to reduce downtime. Could we discuss our current infrastructure and backup plan?" },
  ],
  "Design and branding": [
    { label: "New brand", text: "Hi Karthik, I’m launching a new brand and need a logo and visual identity. Could you share your process and rates?" },
    { label: "Brand refresh", text: "Hi Karthik, we’d like to refresh our brand. Could we talk about updating our existing designs?" },
  ],
  "General inquiry": [
    { label: "Availability", text: "Hi Karthik, are you taking on new projects? I’d love to hear when you’re available and how to get started." },
    { label: "Collaboration", text: "Hi Karthik, I came across your portfolio and have a collaboration in mind. Would you be open to discussing it?" },
  ],
  [CUSTOM_SUBJECT]: [
    { label: "Ask a question", text: "Hi Karthik, could you let me know if this is something you can help with? I’m happy to share more details by email." },
    { label: "Arrange a chat", text: "Hi Karthik, I’d like to discuss this with you. Could you suggest a convenient time for a quick chat?" },
  ],
}
const SUBJECT_OPTIONS = Object.keys(quickMessages).map(label => ({ label, value: label }))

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
  const [subjectMissing, setSubjectMissing] = useState(false)
  const [customSubject, setCustomSubject] = useState("")
  const [draft, setDraft] = useState("")
  const [template, setTemplate] = useState<string | null>(null)
  const messageText = template ?? draft
  const messageLength = messageText.length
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
    const mobile = String(formData.get("mobile") ?? "").trim()
    const website = (formData.get("website") as string) || ""

    const effectiveSubject =
      selectedSubject === CUSTOM_SUBJECT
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

    if (!selectedSubject) {
      setSubjectMissing(true)
      form.querySelector<HTMLButtonElement>("#contact-subject")?.focus()
      return
    }

    if (selectedSubject === CUSTOM_SUBJECT && effectiveSubject.length < 2) {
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
        mobile: mobile || undefined,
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

        <PageIntro title="Get in touch" accent="Say hello!" />

        <div className="contact-layout">

          {/* Left Info Column */}
          <div className="contact-channels font-mono text-xs">
            <div className="relative z-10 flex flex-col justify-between h-full space-y-8">
              <div>
                <div className="space-y-4">
                  <div className="contact-channel">
                    <div className="text-muted-foreground uppercase">Email me</div>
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
                    <div className="text-muted-foreground uppercase">Based in</div>
                    <div className="font-bold text-foreground text-sm uppercase">Kerala, India · IST (UTC+5:30)</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-border">
                <div className="font-bold uppercase tracking-widest text-muted-foreground">
                  Find me online
                </div>
                <SocialLinks />
              </div>
            </div>
          </div>

          {/* Message form */}
          <div className="contact-form-panel">
            <h2>Send a message</h2>
            <div className="relative z-10">
              <form
                onSubmit={handleSubmit}
                aria-busy={isLoading}
                onReset={() => {
                  setSelectedSubject("")
                  setSubjectMissing(false)
                  setCustomSubject("")
                  setDraft("")
                  setTemplate(null)
                }}
                className="space-y-6 font-mono text-xs"
              >
              <div className="opacity-0 absolute -z-50 pointer-events-none select-none h-0 w-0 overflow-hidden" aria-hidden="true" tabIndex={-1}>
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="new-password" />
              </div>
              <div className="contact-fields">
                <div>
                  <label htmlFor="contact-name" className="block uppercase tracking-wider text-muted-foreground mb-2 font-mono text-xs">Your name *</label>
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
                  <label htmlFor="contact-email" className="block uppercase tracking-wider text-muted-foreground mb-2 font-mono text-xs">Your email *</label>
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

                <div>
                  <label htmlFor="contact-mobile" className="block mb-2">Mobile number (optional)</label>
                  <input
                    id="contact-mobile"
                    name="mobile"
                    type="tel"
                    autoComplete="tel"
                    maxLength={32}
                    placeholder="+91 98765 43210"
                    onChange={event => {
                      const field = event.currentTarget
                      field.setCustomValidity(isValidMobile(field.value.trim()) ? "" : mobileError)
                    }}
                    className="w-full text-foreground"
                  />
                </div>

                <div>
                  <label
                    id="contact-subject-label"
                    htmlFor="contact-subject"
                    className="block uppercase tracking-wider text-muted-foreground mb-2 font-mono text-xs cursor-pointer select-none"
                  >
                    Subject *
                  </label>
                  <SiteSelect
                    id="contact-subject"
                    label="Subject"
                    placeholder="Select a subject"
                    required
                    invalid={subjectMissing}
                    value={selectedSubject}
                    options={SUBJECT_OPTIONS}
                    onChange={value => {
                      setSubjectMissing(false)
                      if (value === selectedSubject) return
                      setSelectedSubject(value)
                      setTemplate(draft.trim() ? null : quickMessages[value][0].text)
                    }}
                  />
                  {subjectMissing && <p role="alert" className="mt-3 text-sm font-semibold text-primary">Please select a subject.</p>}
                </div>
              </div>

              {selectedSubject === CUSTOM_SUBJECT && (
                <div className="mt-3 animate-in fade-in-0 slide-in-from-top-1 duration-150">
                  <label
                    htmlFor="custom-subject"
                    className="block uppercase tracking-wider text-muted-foreground mb-1.5 font-mono text-[11px]"
                  >
                    Your subject *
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

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="contact-message" className="block uppercase tracking-wider text-muted-foreground font-mono text-xs">
                    Your message *
                  </label>
                  <span id="message-count" className={`font-mono text-[11px] ${messageLength > 0 && messageLength < 10 ? "text-destructive font-bold" : "text-muted-foreground"}`}>
                    {messageLength > 0 && messageLength < 10
                      ? `MIN 10 CHARS (${messageLength}/10)`
                      : `${messageLength}/5000`}
                  </span>
                </div>
                {selectedSubject && (
                  <div className="quick-messages" role="group" aria-label="Quick messages">
                    {quickMessages[selectedSubject].map(({ label, text }) => (
                      <button key={label} type="button" aria-pressed={template === text}
                        onClick={() => setTemplate(text)}>
                        {template === text && <Check size={16} aria-hidden="true" />}
                        {label}
                      </button>
                    ))}
                    {draft && template && (
                      <button type="button" onClick={() => setTemplate(null)}>Restore my draft</button>
                    )}
                  </div>
                )}
                <textarea
                  ref={messageInputRef}
                  id="contact-message"
                  aria-describedby="message-count"
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={6}
                  value={messageText}
                  onChange={event => {
                    setTemplate(null)
                    setDraft(event.target.value)
                  }}
                  placeholder="What are you working on? Tell me a little about it."
                  className="w-full bg-background border-2 border-border p-3.5 text-foreground focus:outline-none focus:border-foreground"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="paper-button w-full py-4 bg-foreground text-background font-mono text-xs font-bold uppercase tracking-wider border-2 border-foreground hover:bg-background hover:text-foreground transition-all duration-300 flex items-center justify-center gap-2 select-none cursor-pointer"
              >
                  <span aria-live="polite">{isLoading ? "Sending…" : "Send message"}</span>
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
