import type { Project } from '@/entities/project'
import { links } from '@/shared/config'
import { DialogLink } from '@/shared/ui'
import styles from './ProjectList.module.css'

interface ProjectListProps {
  works: Project[]
  current: Project
  onSelect: (work: Project) => void
}

export function ProjectList({ works, current, onSelect }: ProjectListProps) {
  return (
    <>
      <div aria-hidden="true" className={styles.backdrop}>
        {works.map((work) => (
          <img
            key={work.slug}
            src={work.poster}
            alt=""
            style={{ objectPosition: work.focus + '% center' }}
            data-current={work === current}
          />
        ))}
      </div>
      <section aria-label="Список проектов" className={styles.list}>
        {works.map((work) => (
          <DialogLink
            lang="en"
            key={work.slug}
            aria-label={work.title}
            className={styles.row}
            to={links.project(work.slug)}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') onSelect(work)
            }}
            onFocus={() => onSelect(work)}
            onClick={() => onSelect(work)}
          >
            <img alt="" src={work.poster} />
            <div className={styles.caption}>
              <h2>{work.title}</h2>
              <span>{work.category}</span>
            </div>
          </DialogLink>
        ))}
      </section>
    </>
  )
}
