import { Facebook, Github, Instagram, Linkedin } from "lucide-react"
import { PUBLIC_SOCIAL_LINKS } from "@/lib/static-data"

function SocialIcon({ name }: { name: string }) {
  const Icon = { GITHUB: Github, LINKEDIN: Linkedin, INSTAGRAM: Instagram, FACEBOOK: Facebook }[name]
  if (Icon) return <Icon aria-hidden="true" size={20} />
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {name === "BEHANCE"
        ? <path d="M1 5h6c5 0 5.8 5.1 3.2 6.4C14 13 12.6 19 8 19H1zm3 2.5v3h3c2 0 2-3 0-3zm0 5.3v3.7h3.4c2.6 0 2.6-3.7 0-3.7zM15 5.5h6V7h-6zm8 9.1h-7.3c0 2.7 3.6 3.4 4.6 1.5h2.5c-1.1 4.7-9.8 4.6-9.8-2.2 0-7.4 10.5-7.6 10 .7zm-7.3-1.9h4.5c-.3-3-4.2-3-4.5 0Z" fillRule="evenodd" />
        : <path d="M2 2h6.3l5.2 7.1L19.6 2H22l-7.4 8.6L22.7 22h-6.3l-5.7-7.8L4 22H1.6l8-9.3zm3.5 1.8 11.8 16.4h1.9L7.4 3.8Z" fillRule="evenodd" />}
    </svg>
  )
}

const coverLinks = PUBLIC_SOCIAL_LINKS.filter(link => link.active).sort((a, b) => a.priority - b.priority)

export default function SocialLinks({ cover = false }: { cover?: boolean }) {
  return (
    <div className={cover ? "social-links cover-socials" : "social-links"}>
      {(cover ? coverLinks : PUBLIC_SOCIAL_LINKS).map(({ href, name, label }) => (
        <a key={name} data-network={name} href={href} aria-label={cover ? label : name} title={name} target="_blank" rel="noopener noreferrer">
          <SocialIcon name={name} />
        </a>
      ))}
    </div>
  )
}
