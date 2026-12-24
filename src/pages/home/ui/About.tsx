import { useState } from 'react'
import { SiteHeader } from '@/widgets/site-header'
import { links, showreelUrl } from '@/shared/config'
import { ActionLink, Dialog } from '@/shared/ui'
import { profile } from './profile'
import styles from './About.module.css'

export function About() {
  const [section, select] = useState(0)
  const [page, go] = useState(0)
  const { pages, label } = profile[section]!
  return (
    <Dialog title="Обо мне" paper>
      <SiteHeader page="about" />
      <article className={styles.sheet}>
        <img src="./media/about.png" alt="" width="1024" height="1536" />
        <div className={styles.copy}>
          <header>
            <h2>ДАША МАРТИН</h2>
            <strong>Креативный продюсер · Концепт-директор</strong>
          </header>
          <nav aria-label="Разделы биографии">
            {profile.map((item, i) => (
              <button
                key={item.label}
                aria-pressed={section === i}
                onClick={() => {
                  select(i)
                  go(0)
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <section key={label + page} aria-label={label} aria-live="polite">
            {pages[page]!.map(([title, text]) => (
              <p key={title || text}>
                {title && <strong>{title}</strong>}
                {text}
              </p>
            ))}
            {section === 0 && showreelUrl && (
              <a href={showreelUrl} target="_blank" rel="noreferrer">
                Шоурил
              </a>
            )}
          </section>
          {pages.length > 1 && (
            <nav aria-label={label + ' по годам'}>
              {pages.map((_, i) => (
                <button key={i} aria-pressed={page === i} onClick={() => go(i)}>
                  {section === 2
                    ? ['2025–24', '2023–21', '2020–19', '2017'][i]
                    : i === 0
                      ? 'Основное'
                      : 'Дополнительное'}
                </button>
              ))}
            </nav>
          )}
          <ActionLink to={links.brief}>Обсудить проект</ActionLink>
        </div>
      </article>
    </Dialog>
  )
}
