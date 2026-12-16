import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  path: "/blog",
  title: "Blogs",
  keywords: [
    "Karthik Lal blog",
    "Karthik Lal articles",
    "cybersecurity blog",
    "web development blog",
    "IT management blog",
    "technology blog Keralam",
    "ethical hacking tutorials",
    "security insights",
    "tech tutorials India",
    "programming blog",
  ],
  description: "Read Karthik Lal’s articles on network monitoring with Rust, file encryption, Linux kernels and building full-stack applications.",
})

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
