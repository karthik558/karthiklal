import CategoryFilter from "@/components/ui/category-filter"
import data from "@/public/data/projects.json"

export const PROJECT_FILTERS_STORAGE_KEY = "karthiklal_project_filters"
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
    <CategoryFilter
      label="Project categories"
      categories={options}
      value={value}
      onChange={onChange}
      count={includeFeatured ? undefined : category => projects.filter(project => matchesCategory(project, category)).length}
    />
  )
}
