import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/seo"
import { blogs } from "@/public/data/blogs.json"
import { projects } from "@/public/data/projects.json"
import { stories } from "@/public/data/stories.json"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/projects", "/blog", "/stories", "/contact", "/privacy-policy", "/terms", "/cookies",
    ...projects.map(project => `/projects/${project.id}`),
    ...blogs.map(post => `/blog/${post.id}`),
    ...stories.filter(story => story.published !== false).map(story => `/stories/${story.id}`),
  ]
  return paths.map(path => ({ url: new URL(path, siteUrl).href }))
}
