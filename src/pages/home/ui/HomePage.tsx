import { ContactPage } from './ContactPage'
import { Landing } from './Landing'
import { useLocation, useSearchParams } from 'react-router'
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
  const [params] = useSearchParams()
  const { hash, state } = useLocation()
  const portfolio =
    params.has('portfolio') ||
    params.has('project') ||
    state?.portfolio ||
    projects.some(({ slug }) => hash === '#' + slug)
  return (
    <div className="relative isolate h-stage">
      {params.has('contacts') ? (
        <ContactPage />
      ) : portfolio ? (
        <>
          <SiteHeader />
          <Portfolio />
        </>
      ) : (
        <Landing />
      )}
      <ActiveDialog />
    </div>
  )
}
