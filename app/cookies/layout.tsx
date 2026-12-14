import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  path: "/cookies",
  title: "Cookie Policy",
  description: "Learn how Karthik Lal’s portfolio uses cookies, analytics and browser storage, and how to manage your preferences.",
})

export default function CookiesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
