import { ChevronDown, SlidersHorizontal } from "lucide-react"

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
      <label className="category-picker">
        <SlidersHorizontal aria-hidden="true" />
        <select aria-label={label} value={value} onChange={event => onChange(event.target.value)}>
          {options.map(({ category, total }) => (
            <option key={category} value={category}>
              {category === "All" ? "All categories" : category}{total !== undefined ? ` (${total})` : ""}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" />
      </label>
      {options.map(({ category, total }) => (
        <button key={category} type="button" aria-pressed={value === category} onClick={() => onChange(category)}>
          {category}{total !== undefined && <span>{total}</span>}
        </button>
      ))}
    </div>
  )
}
