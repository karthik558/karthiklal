import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  path: "/projects",
  title: "Projects",
  keywords: [
    "Karthik Lal projects",
    "Karthik Lal portfolio",
    "Karthik Lal web development",
    "Karthik Lal cybersecurity projects",
    "React projects Karthik Lal",
    "Next.js projects",
    "Python projects",
    "Rust projects",
    "full stack applications",
    "cybersecurity tools",
    "IT solutions portfolio",
    "web applications Keralam",
    "developer portfolio India",
  ],
  description: "Explore Karthik Lal’s projects in network monitoring, AI document search, cybersecurity and web development, including RustPing, Clario and Vistora.",
})

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
