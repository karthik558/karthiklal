import type { Metadata } from "next"
import { PROFILE_DATA } from "@/lib/static-data"

const { name, website } = PROFILE_DATA.personalInfo
export const siteUrl = new URL(website)
export const personId = new URL("#person", siteUrl).href

export const siteKeywords = [
  "Karthik Lal",
  "IT Manager Keralam",
  "Certified Ethical Hacker India",
  "Full Stack Developer India",
  "AI Engineer",
  "Document Intelligence",
  "Network Security Expert",
  "Hospitality Technology",
  "Cybersecurity Portfolio",
]

export function pageMetadata({ path, title, description, keywords, image = "/user/hero.webp", published }: {
  path: string
  title: string
  description: string
  keywords?: string[]
  image?: string
  published?: string
}): Metadata {
  const url = new URL(path, siteUrl)
  const pageTitle = path === "/" ? title : `${name.toUpperCase()} - ${title}`
  const images = [new URL(image, siteUrl)]
  return {
    title: { absolute: pageTitle },
    description,
    ...(keywords && { keywords }),
    alternates: { canonical: url },
    openGraph: {
      ...(published ? { type: "article", publishedTime: published, authors: [website] } : { type: "website" }),
      url, siteName: name, title: pageTitle, description, images,
    },
    twitter: {
      card: "summary_large_image", creator: "@_karthiklal", title: pageTitle, description, images,
    },
  }
}
