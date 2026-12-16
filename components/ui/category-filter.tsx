import { SlidersHorizontal } from "lucide-react"
import SiteSelect from "@/components/ui/site-select"

interface CategoryFilterProps {
  label: string
  categories: string[]
  value: string
  onChange: (category: string) => void
  count?: (category: string) => number
}

export default function CategoryFilter({ label, categories, value, onChange, count }: CategoryFilterProps) {
  const options = categories.map(category => ({ category, total: count?.(category) }))
  return (
    <div className="book-filters" role="group" aria-label={label}>
      <div className="category-picker">
        <SlidersHorizontal aria-hidden="true" />
        <SiteSelect
          label={label}
          value={value}
          onChange={onChange}
          options={options.map(({ category, total }) => ({
            value: category,
            label: (category === "All" ? "All categories" : category) + (total === undefined ? "" : ` (${total})`),
          }))}
        />
      </div>
      {options.map(({ category, total }) => (
        <button key={category} type="button" aria-pressed={value === category} onClick={() => onChange(category)}>
          {category}{total !== undefined && <span>{total}</span>}
        </button>
      ))}
    </div>
  )
}
