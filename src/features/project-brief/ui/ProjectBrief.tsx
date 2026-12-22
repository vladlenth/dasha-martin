import { useState, type FormEvent } from 'react'
import { contacts } from '@/shared/config'
import { Dialog } from '@/shared/ui'
import styles from './ProjectBrief.module.css'

export function ProjectBrief() {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  const { email, telegram } = contacts
  const message = [
    'Даша, здравствуйте!',
    name.trim() && `Меня зовут ${name.trim()}.`,
    description.trim(),
  ]
    .filter(Boolean)
    .join('\n\n')
  const body = encodeURIComponent(message)
  const draft = name.trim() || description.trim() ? `?text=${body}` : ''

  async function copyBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!description.trim()) {
      setCopyStatus('Добавьте короткое описание проекта.')
      return
    }

    try {
      await navigator.clipboard.writeText(message)
      setCopyStatus('Бриф скопирован. Его можно вставить в письмо или сообщение.')
    } catch {
      setCopyStatus('Не удалось скопировать. Выделите текст в поле и скопируйте его вручную.')
    }
  }

  return (
    <Dialog title="Обсудить проект">
      <form className={styles.form} onSubmit={copyBrief} onChange={() => setCopyStatus('')}>
        <h2>Обсудить проект</h2>
        <p>
          {email || telegram
            ? 'Расскажите о задумке или сразу переходите к переписке.'
            : 'Набросайте короткий бриф и скопируйте его для переписки. Данные останутся в браузере.'}
        </p>
        <label>
          Как к вам обращаться?
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            name="name"
            maxLength={80}
            placeholder="Ваше имя"
          />
        </label>
        <label>
          О проекте
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            name="description"
            rows={4}
            maxLength={800}
            placeholder="Что хотите создать? Где и когда планируете проект?"
          />
        </label>
        <div className={styles.actions}>
          {telegram && (
            <a href={`https://t.me/${telegram}${draft}`} target="_blank" rel="noreferrer">
              Написать в Telegram
            </a>
          )}
          {email && <a href={`mailto:${email}?subject=Проект&body=${body}`}>Email</a>}
          <button type="submit">Скопировать бриф</button>
        </div>
        <p role="status">{copyStatus}</p>
      </form>
    </Dialog>
  )
}
