import { SiteHeader } from '@/widgets/site-header'
import { contacts } from '@/shared/config'
import { DialogLink, RollingText } from '@/shared/ui'
import styles from './ContactPage.module.css'

export function ContactPage() {
  return (
    <main className={styles.page}>
      <SiteHeader page="contacts" />
      <section className={styles.sheet}>
        <h1>Контакты</h1>
        <a href={'https://t.me/' + contacts.telegram} target="_blank" rel="noreferrer">
          <RollingText>Telegram</RollingText>
          <strong>@{contacts.telegram}</strong>
        </a>
        <a href={'mailto:' + contacts.email}>
          <RollingText>Email</RollingText>
          <strong>{contacts.email}</strong>
        </a>
        <span aria-disabled="true">Instagram</span>
        <DialogLink to="?contacts&view=brief">
          <RollingText>Написать мне</RollingText>
        </DialogLink>
      </section>
    </main>
  )
}
