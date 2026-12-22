import { useCallback, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { projects } from '@/entities/project'
import { links } from '@/shared/config'
import { DialogLink, RollingText } from '@/shared/ui'
import { useSlideNavigation } from '../model/useSlideNavigation'
import { useProjectTransition } from '../model/useProjectTransition'
import { ProjectStage } from './ProjectStage'
import { ProjectFilters, type Filter } from './ProjectFilters'
import { ProjectList } from './ProjectList'
import { MoscowClock } from './MoscowClock'
import styles from './Portfolio.module.css'

export function Portfolio() {
  const [params] = useSearchParams()
  const [isList, setList] = useState(false)
  const [filter, setFilter] = useState<Filter>('all')
  const [selection, setSelection] = useState(() => {
    const slug = params.get('project') ?? window.location.hash.slice(1)
    return projects.find((project) => project.slug === slug) ?? projects[0]
  })
  const works = useMemo(
    () => projects.filter((item) => filter === 'all' || item.section === filter),
    [filter],
  )
  const requested = works.includes(selection) ? selection : (works[0] ?? projects[0])
  const { stage, current, previous } = useProjectTransition(requested, isList)
  const isPlaying = !isList && !params.has('project') && !params.has('view')
  const step = useCallback(
    (direction: number) => {
      setSelection((selected) => {
        const index = Math.max(0, works.indexOf(selected))
        return works[(index + direction + works.length) % works.length] ?? selected
      })
    },
    [works],
  )
  const gestures = useSlideNavigation(isPlaying && works.length > 1, step)

  function chooseFilter(key: Filter) {
    if (key === filter) return
    setFilter(key)
    setSelection(
      key === 'all' ? requested : (projects.find((item) => item.section === key) ?? requested),
    )
  }

  return (
    <main
      className={`${styles.portfolio} relative isolate flex size-full flex-col overflow-hidden`}
      data-layout={isList ? 'list' : 'slider'}
      aria-label="Проекты Даши Мартин"
    >
      {isList ? (
        <ProjectList key={filter} works={works} current={requested} onSelect={setSelection} />
      ) : (
        <>
          <DialogLink
            to={links.project(current.slug)}
            className={styles.viewportLink}
            draggable={false}
            {...gestures}
            aria-label={`О проекте ${current.title}`}
          >
            <div className="relative size-full overflow-hidden" ref={stage} data-stage="">
              {projects.map((work) => (
                <ProjectStage
                  key={work.slug}
                  project={work}
                  selected={work === current}
                  outgoing={work === previous}
                  entering={work === current && !!previous}
                  active={isPlaying && work === current}
                />
              ))}
            </div>
          </DialogLink>
          <span className="sr-only" aria-live="polite" lang="en">
            {current.title}
          </span>
          {works.length > 1 && (
            <nav className={styles.steps} aria-label="Кадры проектов">
              {works.map((work) => (
                <button
                  type="button"
                  key={work.slug}
                  aria-label={work.title}
                  aria-current={work === current}
                  onClick={() => setSelection(work)}
                />
              ))}
            </nav>
          )}
        </>
      )}
      <footer className={styles.footer}>
        <div className={styles.controls}>
          <div className={styles.modes} role="group" aria-label="Вид портфолио">
            <button type="button" aria-pressed={!isList} onClick={() => setList(false)}>
              <RollingText>Слайдер</RollingText>
            </button>
            <button type="button" aria-pressed={isList} onClick={() => setList(true)}>
              <RollingText>Список</RollingText>
            </button>
          </div>
          <MoscowClock />
        </div>
        <ProjectFilters current={filter} onChange={chooseFilter} />
      </footer>
    </main>
  )
}
