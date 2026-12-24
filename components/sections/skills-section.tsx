"use client"

import Landscape from "@/components/sections/landscape"
import { Fragment, useState } from "react"
import { flushSync } from "react-dom"
import {
  Atom, BrainCircuit, Cloud, Container, Database, Github, Hotel, Monitor,
  Radar, ScanSearch, Terminal, Utensils, type LucideIcon,
} from "lucide-react"
import { ChapterHeading } from "@/components/sections/section-heading"
import { scrollToPosition } from "@/lib/scroll-utils"
import skillsData from "@/public/data/skills.json"

// Use the full inventory names as keys so the preview and expanded list agree.
const featuredTools: Record<string, { icon: LucideIcon; short?: string }> = {
  Python: { icon: Terminal },
  React: { icon: Atom },
  "Local LLMs": { icon: BrainCircuit },
  "Dense Vector Search": { icon: Database, short: "Vector search" },
  Wireshark: { icon: ScanSearch },
  Nmap: { icon: Radar },
  AWS: { icon: Cloud },
  Docker: { icon: Container },
  "Linux Administration": { icon: Terminal, short: "Linux" },
  "Windows Server": { icon: Monitor, short: "Windows" },
  "Oracle OPERA PMS": { icon: Hotel, short: "OPERA" },
  "MICROS Simphony POS": { icon: Utensils, short: "Simphony" },
}

// Group the live inventory by name so editing or reordering it never drops a tool.
const purposes: Record<string, string[]> = {
  "Languages & scripting": ["Python", "Rust", "TypeScript", "JavaScript", "C", "C++", "Bash", "Shell Scripting", "PowerShell"],
  "Web interfaces": ["React", "Next.js", "Vue.js", "Browser Extensions", "Responsive Design", "HTML5", "CSS3", "Tailwind CSS", "Vite", "TanStack Query", "Progressive Web Apps"],
  "APIs & services": ["Multi-Tenant Architecture", "Authentication", "Audit Logging", "Zod", "Rocket", "Tokio", "REST APIs"],
  "Databases": ["Supabase", "PostgreSQL", "SQLite"],
  "Search & retrieval": ["Retrieval-Augmented Generation (RAG)", "Dense Vector Search", "Hybrid Retrieval", "Semantic Search", "Reciprocal Rank Fusion (RRF)"],
  "Models & documents": ["Local LLMs", "Document Intelligence", "LLM Evaluation"],
  "Incident response & monitoring": ["Incident Response", "Digital Forensics", "Wireshark", "SOC Operations", "Security Automation"],
  "Testing & investigation": ["Penetration Testing", "Burp Suite", "Nmap", "Metasploit", "Acunetix", "Maltego", "Vulnerability Assessment", "OSINT"],
  "Access & infrastructure": ["Network Security", "Web Application Security", "Identity & Access Management (IAM)", "Role-Based Access Control (RBAC)", "Cloud Security"],
  "Privacy & cryptography": ["GRC & Data Privacy", "Applied Cryptography", "AES-256-GCM", "Argon2", "Browser Privacy"],
  "Cloud & virtualization": ["AWS", "Cloudflare", "Docker", "VMware", "Virtualization"],
  "Delivery & automation": ["GitHub Actions", "Git", "Cross-Platform Automation"],
  "Servers & devices": ["Linux Administration", "Windows Server", "Active Directory", "Group Policy (GPO)", "Disaster Recovery", "macOS"],
  "Networking": ["Network Monitoring", "VLANs", "Firewall Administration", "VPN"],
  "Kernel & Android builds": ["Linux Kernel Development", "Clang / LLVM", "Make", "Android / AOSP Builds", "Android Device Trees"],
  "Hotel systems": ["Oracle OPERA PMS", "MICROS Simphony POS", "ShawMan PMS", "Guest IT Portals"],
  "Operations & support": ["Microsoft 365 Administration", "IT Operations", "Network Support", "Hardware Support", "cPanel"],
  "Assets & backups": ["Asset Management", "QR-based Asset Tracking", "Database Backups"],
}

const categories = skillsData.skillCategories.map(category => {
  const remaining = new Set(category.skills)
  const groups = Object.entries(purposes).map(([purpose, names]) => ({
    purpose,
    tools: names.filter(name => remaining.delete(name)),
  })).filter(group => group.tools.length > 0)

  if (remaining.size) groups.push({ purpose: "Other tools", tools: [...remaining] })
  return { ...category, groups }
})

function ToolBadge({ skill, compact = false }: { skill: string; compact?: boolean }) {
  const tool = featuredTools[skill]
  const Icon = tool?.icon
  return (
    <li>
      {Icon && <Icon aria-hidden="true" />}
      {compact ? tool?.short ?? skill : skill}
    </li>
  )
}

export default function SkillsSection() {
  const [expanded, setExpanded] = useState<string | null>(null)

  function toggleTools(name: string, button: HTMLButtonElement) {
    if (!expanded || expanded === name) {
      setExpanded(expanded ? null : name)
      return
    }

    // Closing a list in an earlier row can move the tapped button off screen.
    const before = button.getBoundingClientRect().top
    flushSync(() => setExpanded(name))
    const shift = button.getBoundingClientRect().top - before
    if (Math.abs(shift) > 1) scrollToPosition(window.scrollY + shift, true)
  }

  return (
    <section id="skills" tabIndex={-1} className="section-shell border-t-2 border-border">
      <div className="section-container">
        <ChapterHeading title="My toolkit" accent="From code to cloud">
          <a href="https://github.com/karthik558" target="_blank" rel="noopener noreferrer" className="collection-button w-fit">
            Explore my GitHub <Github size={32} aria-hidden="true" />
          </a>
        </ChapterHeading>
        <div className="toolkit-grid">
          {categories.map(({ name, summary, skills, groups }, index) => {
            const isExpanded = expanded === name
            const panelId = `skill-tools-${index}`
            const featured = Object.keys(featuredTools).filter(skill => skills.includes(skill))
            return (
              <Fragment key={name}>
                <article className="toolkit-card">
                  <h3>{name}</h3>
                  {isExpanded ? <p>{summary}</p> : (
                    <ul className="tool-badges" aria-label={`${name} highlights`}>
                      {featured.map(skill => <ToolBadge key={skill} skill={skill} compact />)}
                    </ul>
                  )}
                  <span className="ticket-divider" aria-hidden="true" />
                  <button
                    type="button"
                    className="panel-toggle"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={event => toggleTools(name, event.currentTarget)}
                  >
                    <span>{isExpanded ? "Hide tools" : `All ${skills.length} tools`}<span className="sr-only"> — {name}</span></span>
                  </button>
                </article>
                <div id={panelId} className="panel-fold" inert={!isExpanded}>
                  <div>
                    <div className="toolkit-list">
                      {groups.map(({ purpose, tools }, groupIndex) => (
                        <div key={purpose} className={groupIndex === 1 ? "ticket-divider" : undefined}>
                          <h4>{purpose}</h4>
                          <ul className="tool-badges" aria-label={purpose}>
                            {tools.map(skill => <ToolBadge key={skill} skill={skill} />)}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Fragment>
            )
          })}
        </div>
      </div>
      <Landscape scene="windfarm" />
    </section>
  )
}
