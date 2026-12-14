import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  path: "/privacy-policy",
  title: "Privacy Policy",
  description: "How Karthik Lal’s portfolio collects, uses and protects information when you browse the site or send a message.",
})

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
