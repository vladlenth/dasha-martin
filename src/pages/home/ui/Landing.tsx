import { slides } from './slides'
import { SiteHeader } from '@/widgets/site-header'
import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { contacts, links } from '@/shared/config'
import { DialogLink } from '@/shared/ui'
import styles from './Landing.module.css'

function Slider() {
  const [index, setIndex] = useState(0)
  const touch = useRef(0)
  const [name, title, copy, image] = slides[index]!
  function move(step: number) {
    setIndex((i) => (i + step + slides.length) % slides.length)
  }
  return (
    <section
      className={styles.slider}
      aria-label="Направления"
      onTouchStart={(e) => {
        touch.current = e.touches[0]!.clientX
      }}
      onTouchEnd={(e) => {
        const delta = touch.current - e.changedTouches[0]!.clientX
        if (Math.abs(delta) > 60) move(Math.sign(delta))
      }}
    >
      <img key={image} src={'./media/' + image + '.webp'} alt="" />
      <div className={styles.panel}>
        <div className="flex items-center justify-between">
          <span className={styles.label}>0{index + 1} / 03</span>
          <div className="flex gap-2">
            <button aria-label="Предыдущее направление" onClick={() => move(-1)}>
              ←
            </button>
            <button aria-label="Следующее направление" onClick={() => move(1)}>
              →
            </button>
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <p className={styles.label}>{name}</p>
          <h2>{title}</h2>
          <p>{copy}</p>
        </div>
        <Link className={styles.action} to="?portfolio">
          Смотреть портфолио ↗
        </Link>
      </div>
    </section>
  )
}

export function Landing() {
  const { hash, key } = useLocation()
  const footer = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    if (hash === '#contacts') footer.current?.focus()
  }, [hash, key])
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <SiteHeader page="home" />
        <div>
          <h1>DASHA MARTIN</h1>
          <p>креативный продюсер, концепт-директор, режиссер</p>
        </div>
        <div>
          <h2>Создаю миры, которые превращаются в шоу, события и бренд-опыт.</h2>
          <p>
            Концепция, креативное продюсирование и создание шоу — для проектов, которым нужно
            больше, чем просто мероприятие.
          </p>
          <Link className={styles.action} to="#contacts">
            Обсудить проект ↓
          </Link>
        </div>
      </section>
      <Slider />
      <footer id="contacts" ref={footer} tabIndex={-1} className={styles.footer}>
        <div>
          <p className={styles.label}>03 / КАК НАЧАТЬ</p>
          <h2>Есть задача? Давайте найдём для неё решение.</h2>
          <p>
            Можно прийти с готовым брифом, общей идеей или пока только с желанием сделать что-то
            действительно необычное.
          </p>
          <DialogLink className={styles.action} to={links.brief}>
            Написать мне ↗
          </DialogLink>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-current/30 pt-6 text-base">
          <div>
            <strong>DASHA MARTIN</strong>
            <br />
            Creative Producer · Concept Director
          </div>
          <nav>
            Контакты
            {contacts.telegram && (
              <>
                {' '}
                ·{' '}
                <a href={'https://t.me/' + contacts.telegram} target="_blank" rel="noreferrer">
                  Telegram
                </a>
              </>
            )}
            {' · '}
            {contacts.email ? (
              <a href={'mailto:' + contacts.email}>Email</a>
            ) : (
              <span className="opacity-60" aria-disabled="true">
                Email
              </span>
            )}
            {' · '}
            <DialogLink to={links.about}>обо мне</DialogLink>
          </nav>
        </div>
      </footer>
    </main>
  )
}
