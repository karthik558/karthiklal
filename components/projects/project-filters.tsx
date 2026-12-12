import data from "@/public/data/projects.json"

export const categories = ["All", ...new Set(data.projects.map(project => project.category))]

type Project = typeof data.projects[number]

export function matchesCategory(project: Project, category: string) {
  if (category === "Featured") return project.featured
  return category === "All" || project.category === category
}

export default function ProjectFilters({ value, onChange, projects = data.projects, includeFeatured = false }: {
  value: string
  onChange: (category: string) => void
  projects?: Project[]
  includeFeatured?: boolean
}) {
  const options = includeFeatured ? ["Featured", ...categories] : categories
  return (
    <div className="book-filters" role="group" aria-label="Project categories">
      {options.map(category => (
        <button key={category} aria-pressed={value === category} onClick={() => onChange(category)}>
          {category} <span>{projects.filter(project => matchesCategory(project, category)).length}</span>
        </button>
      ))}
    </div>
  )
}
