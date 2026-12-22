import { links } from '@/shared/config'
import { DialogLink, RollingText } from '@/shared/ui'
import styles from './SiteHeader.module.css'

export function SiteHeader({ onHome }: { onHome: () => void }) {
  return (
    <header
      className={`${styles.header} absolute inset-x-0 top-0 z-10 flex items-center justify-between px-gutter pt-header`}
    >
      <h1>
        <button
          type="button"
          className="flex min-h-11 items-center"
          aria-label="Dasha Martin, в начало"
          onClick={onHome}
        >
          <img
            className={styles.signature}
            src="./brand/signature.svg"
            width="376"
            height="111"
            alt="Dasha Martin"
          />
        </button>
      </h1>
      <nav className="flex items-center" aria-label="Главное меню">
        <DialogLink to={links.about}>
          <RollingText>Обо мне</RollingText>
        </DialogLink>
        <DialogLink to={links.brief}>
          <RollingText>Контакты</RollingText>
        </DialogLink>
      </nav>
    </header>
  )
}
