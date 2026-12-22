import { contacts, links, showreelUrl } from '@/shared/config'
import { ActionLink, Dialog } from '@/shared/ui'
import { Directions } from './Directions'
import styles from './About.module.css'

export function About() {
  return (
    <Dialog title="Обо мне" paper>
      <article className={styles.sheet}>
        <img className={styles.texture} src="./brand/torn-paper.jpg" alt="" />
        <header className={styles.intro}>
          <h2>
            Креативный продюсер,
            <br />
            концепт-директор и режиссёр
          </h2>
          <p>
            Придумываю и ставлю шоу, снимаю фильмы и создаю события для брендов и частных клиентов.
          </p>
          <p>
            Что зритель увидит, когда войдёт в зал? Что запомнит, когда погаснет свет? С этих
            вопросов я начинаю работу над проектом.
          </p>
        </header>
        <img
          className={styles.signature}
          src="./brand/signature.svg"
          alt="Даша Мартин"
          width="376"
          height="111"
        />
        {showreelUrl && (
          <video
            className="w-full bg-ink"
            controls
            playsInline
            src={showreelUrl}
            aria-label="Шоурил Даши Мартин"
            preload="none"
          />
        )}
        <Directions />
        <footer className={styles.actions}>
          <ActionLink to={links.brief}>Обсудить проект</ActionLink>
          <div className={styles.contacts}>
            {contacts.telegram && (
              <a href={`https://t.me/${contacts.telegram}`} target="_blank" rel="noreferrer">
                Telegram · @{contacts.telegram}
              </a>
            )}
            {contacts.email && <a href={`mailto:${contacts.email}`}>{contacts.email}</a>}
          </div>
        </footer>
      </article>
    </Dialog>
  )
}
