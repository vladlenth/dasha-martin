import { useEffect, useState } from 'react'
import styles from './Portfolio.module.css'

const timeZone = 'Europe/Moscow'
const clock = new Intl.DateTimeFormat('ru-RU', { timeZone, hour: '2-digit', minute: '2-digit' })
const calendar = new Intl.DateTimeFormat('ru-RU', { timeZone, year: 'numeric' })
const firstYear = 2027

export function MoscowClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    let timer: number
    function scheduleMinute() {
      timer = window.setTimeout(
        () => {
          setNow(new Date())
          scheduleMinute()
        },
        60_000 - (Date.now() % 60_000),
      )
    }
    scheduleMinute()
    return () => window.clearTimeout(timer)
  }, [])

  const year = Number(calendar.format(now))
  return (
    <div className={styles.clock}>
      <span>© {year > firstYear ? `${firstYear}–${year}` : year}</span>
      <time dateTime={now.toISOString()}>{clock.format(now)} МСК</time>
    </div>
  )
}
