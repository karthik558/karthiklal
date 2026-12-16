import { pageMetadata } from "@/lib/seo"
import ContactSection from "@/components/sections/contact-section"

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contacts",
  keywords: [
    "contact Karthik Lal",
    "hire Karthik Lal",
    "Karthik Lal services",
    "IT consulting Keralam",
    "cybersecurity services India",
    "web development services",
    "IT Manager for hire",
    "ethical hacker services",
    "freelance developer Keralam",
    "IT consultation India",
  ],
  description: "Contact Karthik Lal in Keralam, India about cybersecurity, web development, infrastructure or a project collaboration.",
})

export default function ContactPage() {
  return <ContactSection />
}
