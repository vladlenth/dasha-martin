import { Idea, actions } from './Idea'
import { useSlideNavigation } from '@/shared/lib/useSlideNavigation'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router'
import { SiteHeader } from '@/widgets/site-header'
import { contacts, links } from '@/shared/config'
import { DialogLink, RollingText } from '@/shared/ui'
import { slides } from './slides'
import styles from './Landing.module.css'

const frames = [
  [
    'DASHA MARTIN',
    'Создаю миры, которые превращаются в шоу, события и бренд-опыт.',
    'Концепция, креативное продюсирование и создание шоу — для проектов, которым нужно больше, чем просто мероприятие.',
    'red-thread',
  ],
  ...slides,
  [
    '03 / КАК НАЧАТЬ',
    'Есть задача? Давайте найдём для неё решение.',
    'Можно прийти с готовым брифом, общей идеей или пока только с желанием сделать что-то действительно необычное.',
    'frequency',
  ],
] as const
const paths = ['?', '?slide=1', '?slide=2', '?slide=3', '?#contacts']

export function Landing() {
  const [idea, setIdea] = useState<number | null>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const { key, hash, search } = useLocation()
  const navigation = useNavigationType()
  const step = useCallback((direction: number) => {
    const el = stage.current
    if (!el) return
    const index = Math.round(el.scrollTop / el.clientHeight)
    el.children[index + direction]?.scrollIntoView({ behavior: 'auto' })
  }, [])
  useSlideNavigation(idea === null && !new URLSearchParams(search).has('view'), step, true)
  const previous = useRef('')
  useLayoutEffect(() => {
    const params = new URLSearchParams(search)
    const returning = navigation === 'POP' && previous.current.includes('view=')
    previous.current = search
    if (params.has('view') || returning) return
    const index = hash === '#contacts' ? 4 : Math.max(0, paths.indexOf(search))
    stage.current?.children[index]?.scrollIntoView({
      behavior: navigation === 'POP' ? 'instant' : 'auto',
    })
  }, [key, hash, search, navigation])
  return (
    <main className={styles.page}>
      <SiteHeader page="home" />
      <div className={styles.scenery}>
        {frames.map(([, , , image], i) => (
          <img
            key={image}
            className={styles.photo}
            src={'./media/' + image + '.webp'}
            alt=""
            data-active={active === i}
          />
        ))}
      </div>
      <div
        ref={stage}
        className={styles.stage}
        onScroll={(event) => {
          const el = event.currentTarget
          setActive(Math.round(el.scrollTop / el.clientHeight))
        }}
      >
        {frames.map(([name, title, copy], i) => (
          <section key={name} className={styles.frame} data-active={i === active}>
            {i === 0 ? (
              <>
                <h1>{name}</h1>
                <p>креативный продюсер, концепт-директор, режиссер</p>
              </>
            ) : (
              <p className={styles.caption}>{name}</p>
            )}
            <h2>{title}</h2>
            <p>{copy}</p>
            {i === 0 ? (
              <Link className={styles.action} to="?#contacts">
                <RollingText>Обсудить проект</RollingText>
              </Link>
            ) : i === 4 ? (
              <DialogLink className={styles.action} to={links.brief}>
                <RollingText>Написать мне</RollingText>
              </DialogLink>
            ) : (
              <button className={styles.action} onClick={() => setIdea(i - 1)}>
                <RollingText>{actions[i - 1]!.label}</RollingText>
              </button>
            )}
          </section>
        ))}
      </div>
      {active === 4 ? (
        <footer className={styles.bar}>
          <div>
            DASHA MARTIN
            <br />
            Creative Producer · Concept Director
          </div>
          <nav>
            <Link to="?contacts">
              <RollingText>Контакты</RollingText>
            </Link>
            <a href={'https://t.me/' + contacts.telegram} target="_blank" rel="noreferrer">
              <RollingText>Telegram</RollingText>
            </a>
            <a href={'mailto:' + contacts.email}>
              <RollingText>Email</RollingText>
            </a>
            <DialogLink to={links.about}>
              <RollingText>Обо мне</RollingText>
            </DialogLink>
          </nav>
        </footer>
      ) : (
        <nav className={styles.bar} aria-label="Направления">
          {slides.map(([name, title], index) => (
            <Link key={name} to={paths[index + 1]!} aria-current={active === index + 1}>
              <small>0{index + 1}</small>
              {title}
            </Link>
          ))}
        </nav>
      )}
      {idea !== null && <Idea index={idea} close={() => setIdea(null)} />}
    </main>
  )
}
