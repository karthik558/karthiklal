"use client"

import { ChapterHeading } from "@/components/sections/section-heading"
import { useRef, useMemo, useState } from "react"
import { flushSync } from "react-dom"
import { CredentialSticker } from "@/components/ui/tool-sticker"
import RecordGrid from "@/components/ui/record-grid"
import {
  ArrowUpRight,
  Check,
  Copy,
  X,
} from "lucide-react"
import RegistryFilters from "@/components/ui/registry-filters"
import { CERTIFICATIONS_DATA } from "@/lib/static-data"
import { playClickSound, playModalOpenSound, playSuccessSound } from "@/lib/sound-fx"

interface Certification {
  id: number
  title: string
  emblem?: string
  issuer: string
  date: string
  expiryDate: string
  credentialId: string
  status: string
  link?: string
}

type CredentialFilter = "all" | "active" | "expired"

const INITIAL_ITEMS = 3
const certifications = CERTIFICATIONS_DATA.certifications as Certification[]

const getIssueYear = (date: string) => Number(date.match(/\b20\d{2}\b/)?.[0] ?? 2019)
const getIssueTime = (date: string) => {
  const [month, year] = date.split(" ")
  const monthIndex = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].indexOf(month)
  return new Date(Number(year), Math.max(monthIndex, 0)).getTime()
}

const filterOptions: { label: string; value: CredentialFilter }[] = [
  { label: "All credentials", value: "all" },
  { label: "Active", value: "active" },
  { label: "Archived", value: "expired" },
]

export default function CertificationsSection() {
  const [filter, setFilter] = useState<CredentialFilter>("all")
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [showAll, setShowAll] = useState(false)
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle")
  const [inspectedCredential, setInspectedCredential] = useState<Certification | null>(null)

  const dialog = useRef<HTMLDialogElement>(null)

  const matching = useMemo(() => certifications.filter(item => filter === "all" || item.status === filter), [filter])
  const years = [...new Set(matching.map(item => getIssueYear(item.date)))].sort((a, b) => a - b)
  const selectedCredentials = useMemo(() => matching
    .filter(item => selectedYear === null || getIssueYear(item.date) === selectedYear)
    .sort((a, b) => getIssueTime(b.date) - getIssueTime(a.date) || a.id - b.id),
    [matching, selectedYear]
  )

  const selectFilter = (nextFilter: CredentialFilter) => {
    playClickSound()
    setFilter(nextFilter)
    setShowAll(false)
    setSelectedYear(null)
  }

  const selectYear = (year: number | null) => {
    playClickSound()
    setSelectedYear(year)
    setShowAll(false)
  }

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopyStatus("copied")
      playSuccessSound()
    } catch {
      setCopyStatus("failed")
    }
  }

  return (
    <section id="certifications" tabIndex={-1} className="section-shell overflow-hidden border-t border-border">
      <div className="section-container">
        {/* Section Header */}
        <ChapterHeading title="Certifications" accent="& credentials" />

        <RegistryFilters label="Credential status" options={filterOptions} value={filter} onChange={selectFilter} years={years} selectedYear={selectedYear} onYearChange={selectYear} />

        <RecordGrid
          records={selectedCredentials}
          preview={INITIAL_ITEMS}
          expanded={showAll}
          onExpand={setShowAll}
          empty="No matching credentials"
        >
          {item => (
            <article key={item.id} className="credential-ticket">
              <header className="sticker-panel">
                <p>
                  {item.issuer}
                  <svg className="issuer-tail" viewBox="0 0 22 22" aria-hidden="true">
                    <path d="M-1 -2H3V1C3 8 11 13 19 15Q22 17 18 18C10 19 3 15 3 21V24H-1" />
                  </svg>
                </p>
                <CredentialSticker emblem={item.emblem} />
              </header>
              <h3>{item.title}</h3>
              {item.expiryDate !== "No Expiry" && <p>{item.status === "expired" ? "Expired" : "Expires"} {item.expiryDate}</p>}
              <footer className="ticket-divider">
                <p>Issued <strong>{item.date}</strong></p>
                <span className="record-status" data-archived={item.status !== "active" || undefined}>
                  {item.status === "active" ? "Active" : "Archived"}
                </span>
                <button
                  type="button" className="credential-inspect"
                  aria-label={`Details for ${item.title}`} aria-haspopup="dialog"
                  onClick={() => {
                    playModalOpenSound()
                    setCopyStatus("idle")
                    // Mount the title and close control before native dialog focus runs.
                    flushSync(() => setInspectedCredential(item))
                    dialog.current?.showModal()
                  }}
                >
                  Details <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </footer>
            </article>
          )}
        </RecordGrid>
      </div>

      <dialog ref={dialog} className="credential-dialog" aria-labelledby="credential-modal-title" data-lenis-prevent=""
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        {inspectedCredential && (
            <div className="relative w-full border border-border bg-card p-6 sm:p-8">
              <button
                type="button"
                onClick={() => {
                  playClickSound()
                  dialog.current?.close()
                }}
                className="absolute right-5 top-5 grid h-11 w-11 place-items-center border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                aria-label="Close credential details"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="credential-label"><CredentialSticker emblem={inspectedCredential.emblem} />Credential details</p>

              <h3
                id="credential-modal-title"
                className="mt-3 pr-10 font-display text-2xl font-bold leading-snug tracking-tight text-foreground sm:text-3xl"
              >
                {inspectedCredential.title}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Issued by <span className="font-medium text-foreground">{inspectedCredential.issuer}</span>
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-border py-5 text-sm">
                <div>
                  <dt className="registry-kicker">ISSUE DATE</dt>
                  <dd className="mt-1 font-medium text-foreground">{inspectedCredential.date}</dd>
                </div>
                <div>
                  <dt className="registry-kicker">EXPIRATION</dt>
                  <dd className="mt-1 font-medium text-foreground">{inspectedCredential.expiryDate}</dd>
                </div>
                <div>
                  <dt className="registry-kicker">STATUS</dt>
                  <dd className="mt-1">
                    <span className={`registry-status ${inspectedCredential.status === "active" ? "" : "registry-status-archived"}`}>
                      {inspectedCredential.status === "active" ? "Active" : "Archived"}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="registry-kicker">REGISTRY ID</dt>
                  <dd className="mt-1 break-all font-mono text-xs text-foreground" title={inspectedCredential.credentialId}>
                    {inspectedCredential.credentialId}
                  </dd>
                </div>
              </dl>

              {copyStatus === "failed" && <p role="status" className="mt-3">Select the registry ID above to copy it manually.</p>}
              <div className="credential-links mt-6 flex flex-wrap items-center justify-between gap-4">
                {inspectedCredential.credentialId && inspectedCredential.credentialId !== "Not Available" ? (
                  <button
                    type="button"
                    onClick={() => handleCopy(inspectedCredential.credentialId)}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {copyStatus === "copied" ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
                    <span aria-live="polite">{copyStatus === "copied" ? "Copied ID" : "Copy ID"}</span>
                  </button>
                ) : (
                  <span />
                )}

                {inspectedCredential.link && (
                  <a
                    href={inspectedCredential.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="studio-text-link"
                  >
                    Verify credential <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
        )}
      </dialog>
    </section>
  )
}
