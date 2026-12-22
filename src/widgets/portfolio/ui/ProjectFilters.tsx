import { projects, sections, type Section } from '@/entities/project'
import { RollingText } from '@/shared/ui'
import styles from './ProjectFilters.module.css'

export type Filter = 'all' | Section
const filters = { all: 'Все проекты', ...sections }
const keys = (Object.keys(filters) as Filter[]).filter(
  (key) => key === 'all' || projects.some((work) => work.section === key),
)

interface ProjectFiltersProps {
  current: Filter
  onChange: (filter: Filter) => void
}

export function ProjectFilters({ current, onChange }: ProjectFiltersProps) {
  return (
    <>
      <nav className={styles.filters} aria-label="Категории">
        {keys.map((key) => (
          <button
            type="button"
            key={key}
            aria-pressed={key === current}
            onClick={() => onChange(key)}
          >
            <RollingText>{filters[key]}</RollingText>
          </button>
        ))}
      </nav>
      <label className={styles.picker}>
        <span aria-hidden="true">{filters[current]}</span>

        <select
          aria-label="Категория проектов"
          value={current}
          onChange={(event) => onChange(event.target.value as Filter)}
        >
          {keys.map((key) => (
            <option key={key} value={key}>
              {filters[key].toUpperCase()}
            </option>
          ))}
        </select>
      </label>
    </>
  )
}
