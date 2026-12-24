import { Link } from 'react-router'
import { links } from '@/shared/config'
import { DialogLink, RollingText } from '@/shared/ui'
import styles from './SiteHeader.module.css'

export function SiteHeader({
  page = 'portfolio',
}: {
  page?: 'home' | 'about' | 'portfolio' | 'contacts'
}) {
  return (
    <header className={styles.header} data-page={page}>
      <div className={styles.brands}>
        <Link to="?" aria-label="Dasha Martin, в начало">
          <img
            className={styles.signature}
            src="./brand/signature.svg"
            width="376"
            height="111"
            alt="Dasha Martin"
          />
        </Link>
        <img
          className={styles.directors}
          src="./brand/oni-directors.png"
          width="1375"
          height="1144"
          alt="O.N.I. directors"
        />
      </div>
      <nav className="flex items-center" aria-label="Главное меню">
        <Link to="?" aria-current={page === 'home' ? 'page' : undefined}>
          <RollingText>Главная</RollingText>
        </Link>
        <Link to="?portfolio" aria-current={page === 'portfolio' ? 'page' : undefined}>
          <RollingText>Проекты</RollingText>
        </Link>
        <DialogLink to={links.about} aria-current={page === 'about' ? 'page' : undefined}>
          <RollingText>Обо мне</RollingText>
        </DialogLink>
        <Link to="?contacts" aria-current={page === 'contacts' ? 'page' : undefined}>
          <RollingText>Контакты</RollingText>
        </Link>
      </nav>
    </header>
  )
}
