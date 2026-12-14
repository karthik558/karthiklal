import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  path: "/terms",
  title: "Terms of Use",
  description: "Terms for visiting Karthik Lal’s portfolio, using its content and following links to external websites.",
})

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
