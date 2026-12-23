import { Link } from 'react-router'
import { links } from '@/shared/config'
import { DialogLink, RollingText } from '@/shared/ui'
import styles from './SiteHeader.module.css'

export function SiteHeader({ page = 'portfolio' }: { page?: 'home' | 'about' | 'portfolio' }) {
  return (
    <header className={styles.header} data-page={page}>
      <Link to="?" aria-label="Dasha Martin, в начало">
        <img
          className={styles.signature}
          src="./brand/signature.svg"
          width="376"
          height="111"
          alt="Dasha Martin"
        />
      </Link>
      <nav className="flex items-center" aria-label="Главное меню">
        <Link to="?">
          <RollingText>Главная</RollingText>
        </Link>
        {page !== 'portfolio' && (
          <Link to="?portfolio">
            <RollingText>Проекты</RollingText>
          </Link>
        )}
        {page === 'about' ? (
          <span aria-current="page">
            <RollingText>Обо мне</RollingText>
          </span>
        ) : (
          <DialogLink to={links.about}>
            <RollingText>Обо мне</RollingText>
          </DialogLink>
        )}
        <Link to="?#contacts">
          <RollingText>Контакты</RollingText>
        </Link>
      </nav>
    </header>
  )
}
