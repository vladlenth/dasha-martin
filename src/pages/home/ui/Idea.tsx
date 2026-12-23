import { useState } from 'react'
import { Dialog, RollingText } from '@/shared/ui'
import { contacts } from '@/shared/config'

export const actions = [
  {
    label: 'Найти идею',
    question: 'С чего начнём?',
    intro: 'Хочу придумать концепцию.',
    choices: ['Камерная встреча', 'Съёмка', 'Презентация'],
  },
  {
    label: 'Собрать событие',
    question: 'Что будем отмечать?',
    intro: 'Хочу собрать команду для события.',
    choices: ['Свадьба', 'День рождения', 'Юбилей'],
  },
  {
    label: 'Создать шоу',
    question: 'Какую сцену представляем?',
    intro: 'Хочу поставить шоу.',
    choices: ['Праздник компании', 'Фестиваль', 'Большой семейный праздник'],
  },
]
export function Idea({ index, close }: { index: number; close: () => void }) {
  const { question, intro, choices } = actions[index]!
  const [choice, pick] = useState('')
  const message = ['Даша, здравствуйте!', intro, choice && 'Формат — ' + choice + '.']
    .filter(Boolean)
    .join(' ')
  return (
    <Dialog title={question} onDismiss={close}>
      <div className="flex flex-col gap-6 p-inset pt-16">
        <h2 className="text-3xl">{question}</h2>
        <div className="flex flex-wrap gap-2">
          {choices.map((c) => (
            <button
              key={c}
              aria-pressed={choice === c}
              className="rounded-full border px-4 py-2 text-sm transition-colors hover:bg-line aria-pressed:bg-ink aria-pressed:text-paper"
              onClick={() => pick(choice === c ? '' : c)}
            >
              {c}
            </button>
          ))}
        </div>
        <p aria-live="polite">{message}</p>
        <a
          className="rounded-full bg-ink px-3 py-4 text-center text-sm text-paper transition-colors hover:bg-black"
          href={'https://t.me/' + contacts.telegram + '?text=' + encodeURIComponent(message)}
          target="_blank"
          rel="noreferrer"
        >
          <RollingText>Написать Даше в Telegram</RollingText>
        </a>
        <small>Текст можно изменить перед отправкой в Telegram.</small>
      </div>
    </Dialog>
  )
}
