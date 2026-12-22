import type { Project } from '@/entities/project'
import { links } from '@/shared/config'
import { ActionLink, Dialog } from '@/shared/ui'

export function ProjectDialog({ project }: { project: Project }) {
  const { poster, video, stream, alt, title, category, brief, idea, result, concept } = project
  const story = [
    { heading: 'Задача', text: brief },
    { heading: 'Творческое решение', text: idea },
    { heading: concept ? 'Финал' : 'Результат', text: result },
  ]

  return (
    <Dialog title={title} wide>
      {stream ? (
        <iframe
          className="aspect-video max-h-[72svh] w-full bg-ink"
          title={title}
          src={`https://customer-${stream.customerCode}.cloudflarestream.com/${stream.videoId}/iframe`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : video ? (
        <video
          className="aspect-video max-h-[72svh] w-full bg-ink object-contain"
          aria-label={title}
          controls
          playsInline
          poster={poster}
          preload="none"
          src={video}
        />
      ) : (
        <img
          className="max-h-[42svh] w-full object-cover object-[55%_25%] max-md:aspect-video"
          src={poster}
          alt={alt}
        />
      )}
      <article className="flex flex-col gap-6 p-inset lg:flex-row lg:gap-12">
        <div className="flex flex-1 flex-col items-start gap-4">
          <div className="flex flex-wrap items-center gap-4 text-[12px] tracking-[1px] uppercase">
            {concept && <span className="text-accent">Концепт</span>}
            <span lang="en">{category}</span>
          </div>
          <h2 className="text-[40px] tracking-[-1px] md:text-[56px]" lang="en">
            {title}
          </h2>
        </div>
        <div className="flex flex-col items-start gap-5 lg:w-[56%]">
          {story.map(({ heading, text }) => (
            <section key={heading}>
              <h3 className="mb-2 text-[16px] font-medium">{heading}</h3>
              <p className="text-muted">{text}</p>
            </section>
          ))}
          <ActionLink to={links.brief}>Обсудить проект</ActionLink>
        </div>
      </article>
    </Dialog>
  )
}
