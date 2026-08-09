import { Link } from 'react-router-dom'
import { Bomb, Play } from 'lucide-react'
import styles from './HomePage.module.scss'

type Day = {
  day: number
  isCompleted: boolean
  isCurrent: boolean
}

const streakDays: Day[] = [
  { day: 1, isCompleted: true, isCurrent: false },
  { day: 2, isCompleted: true, isCurrent: false },
  { day: 3, isCompleted: true, isCurrent: false },
  { day: 4, isCompleted: false, isCurrent: true },
  { day: 5, isCompleted: false, isCurrent: false },
  { day: 6, isCompleted: false, isCurrent: false },
  { day: 7, isCompleted: false, isCurrent: false },
]

export function HomePage() {
  return (
    <div className={styles.page}>
      <section className={styles.streakCard}>
        <span className={styles.streakLabel}>Ежедневная серия</span>

        <div className={styles.days}>
          {streakDays.map((item) => (
            <div
              className={`${styles.day} ${item.isCompleted ? styles.completed : ''} ${
                item.isCurrent ? styles.current : ''
              }`}
              key={item.day}
            >
              <strong>{item.day}</strong>
            </div>
          ))}
        </div>

        <div className={styles.streakMeta}>
          <div>
            <strong>День 4</strong>
            <span>Завтра: 5 попыток</span>
          </div>
        </div>

        <div className={styles.attemptsBonus}>
          <div>
            <span>База: 4</span>
            <span>Бонус сезона: +2</span>
          </div>
          <strong>Сегодня: 6 попыток</strong>
        </div>
      </section>

      <section className={styles.playCard}>
        <div className={styles.glow} />
        <div className={styles.badge}>
          <Bomb size={15} />
          Осталось 5 попыток
        </div>

        <div className={styles.content}>
          <h1>Найди награды и остановись вовремя.</h1>
          <p>
            Открывай клетки на поле 5 × 5. В каждой безопасной клетке есть
            награда, но бомба завершит игру и сожжёт временную добычу.
          </p>
        </div>

        <Link className={styles.playButton} to="/game">
          <Play size={20} fill="currentColor" />
          Играть
        </Link>
      </section>
    </div>
  )
}
