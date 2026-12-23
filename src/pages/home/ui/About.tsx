import { SiteHeader } from '@/widgets/site-header'
import { links, showreelUrl } from '@/shared/config'
import { ActionLink, Dialog } from '@/shared/ui'
import { Directions } from './Directions'
import styles from './About.module.css'

export function About() {
  return (
    <Dialog title="Обо мне" paper>
      <SiteHeader page="about" />
      <article className={styles.sheet}>
        <div className={styles.copy}>
          <p className={styles.roles}>Креативный продюсер • Концепт-директор • Режиссёр</p>
          <h2>
            Создаю миры, которые
            <br /> превращаются в шоу,
            <br /> события и бренд-опыт.
          </h2>
          <p>
            Концепция, креативное продюсирование и создание шоу — для проектов, которым нужно
            больше, чем просто мероприятие.
          </p>
          {showreelUrl && (
            <video
              className="max-h-[10dvh]"
              controls
              playsInline
              src={showreelUrl}
              aria-label="Шоурил Даши Мартин"
              preload="none"
            />
          )}
          <Directions />
          <ActionLink to={links.brief}>Обсудить проект</ActionLink>
        </div>
        <img src="./media/about.png" alt="" width="1024" height="1536" />
      </article>
    </Dialog>
  )
}
