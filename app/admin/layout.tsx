import type { Metadata } from "next"
import "./studio.css"

export const metadata: Metadata = { robots: { index: false, follow: false } }

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin-studio">{children}</div>
}
