import styles from './Directions.module.css'

const directions = [
  {
    name: 'Разработка концепции',
    description:
      'Придумываю мир проекта. Выстраиваю сюжет, выбираю визуальный язык и определяю, как зритель будет участвовать в происходящем.',
  },
  {
    name: 'Креативное продюсирование',
    description:
      'Собираю команду под идею. Соединяю работу художников, режиссёров и технических специалистов, от эскизов до первой репетиции.',
  },
  {
    name: 'Постановка шоу',
    description:
      'Ставлю номера, работаю с артистами и свожу в единый ритм музыку, свет, движение и видео на сцене.',
  },
]

export function Directions() {
  return (
    <section className={styles.directions} aria-label="Направления">
      {directions.map(({ name, description }) => (
        <details name="directions" key={name}>
          <summary>
            <span>{name}</span>
            <span className={styles.toggle} aria-hidden="true" />
          </summary>
          <p>{description}</p>
        </details>
      ))}
    </section>
  )
}
