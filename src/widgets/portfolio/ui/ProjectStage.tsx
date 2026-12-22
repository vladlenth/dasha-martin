import { useRef } from 'react'
import type { Project } from '@/entities/project'
import { MirrorLens, RollingText } from '@/shared/ui'
import styles from './ProjectStage.module.css'

interface ProjectStageProps {
  project: Project
  selected: boolean
  active: boolean
  outgoing: boolean
  entering: boolean
}

export function ProjectStage({ project, selected, active, outgoing, entering }: ProjectStageProps) {
  const image = useRef<HTMLImageElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const playVideo =
    active && project.video && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [first, ...rest] = project.title.split(' ')
  const second = rest.join(' ') || project.category
  const Heading = selected ? 'h2' : 'span'
  const objectPosition = project.focus + '% center'

  return (
    <div
      className={styles.frame}
      aria-hidden={!selected}
      data-outgoing={outgoing}
      data-entering={entering}
      data-long={second.length > 7 || project.title.length > 12}
    >
      <div className={styles.media} data-media="">
        <img
          ref={image}
          src={project.poster}
          alt=""
          className={styles.picture}
          style={{ objectPosition }}
          data-current={selected}
          fetchPriority={selected ? 'high' : 'low'}
        />
        {playVideo && (
          <video
            ref={video}
            style={{ objectPosition }}
            className={styles.picture}
            muted
            loop
            playsInline
            autoPlay
            src={project.video}
            poster={project.poster}
          />
        )}
        <MirrorLens image={image} video={video} focus={project.focus} active={active} />
        <div className={styles.light} />
      </div>
      <div className={styles.caption}>
        <Heading
          className={styles.title}
          lang="en"
          data-initial={first?.[0]?.toUpperCase()}
          data-final={second.at(-1)?.toUpperCase()}
        >
          <em data-side="left">{first}</em> <span data-side="right">{second}</span>
        </Heading>
        <div className={styles.meta}>
          <span data-side="left" lang="en" className={styles.category}>
            {project.category}
          </span>
          <span data-side="right" className={styles.details}>
            <RollingText>О проекте</RollingText>
          </span>
        </div>
      </div>
    </div>
  )
}
