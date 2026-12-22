import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { Portfolio, ProjectDialog } from '@/widgets/portfolio'
import { SiteHeader } from '@/widgets/site-header'
import { ProjectBrief } from '@/features/project-brief'
import { projects } from '@/entities/project'
import { About } from './About'

function ActiveDialog() {
  const [params] = useSearchParams()
  const project = projects.find(({ slug }) => slug === params.get('project'))
  if (project) return <ProjectDialog project={project} />
  switch (params.get('view')) {
    case 'about':
      return <About />
    case 'brief':
      return <ProjectBrief />
    default:
      return null
  }
}

export function HomePage() {
  const [edition, setEdition] = useState(0)
  return (
    <div className="relative isolate h-stage">
      <SiteHeader onHome={() => setEdition((value) => value + 1)} />
      <Portfolio key={edition} />
      <ActiveDialog />
    </div>
  )
}
