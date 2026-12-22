import type { CSSProperties } from 'react'
import styles from './RollingText.module.css'

export function RollingText({ children }: { children: string }) {
  return (
    <span className={styles.label}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className={styles.window}>
        {Array.from(children, (character, index) => (
          <span
            key={index}
            className={styles.letter}
            data-letter={character}
            style={{ '--delay': `${index * 12}ms` } as CSSProperties}
          />
        ))}
      </span>
    </span>
  )
}
