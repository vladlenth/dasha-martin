import { labels, slides } from './slides'
import styles from './Directions.module.css'

export function Directions() {
  return (
    <section className={styles.directions} aria-label="Направления">
      {slides.map(([name, title, copy], index) => (
        <details name="directions" key={name} open={index === 0}>
          <summary>
            <span>
              <small>0{index + 1}</small>
              {labels[index]}
            </span>
            <span className={styles.toggle} aria-hidden="true" />
          </summary>
          <p>
            <strong>{title}</strong> {copy}
          </p>
        </details>
      ))}
    </section>
  )
}
