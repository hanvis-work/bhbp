import { NavLink } from 'react-router-dom'
import { CircleUserRound, Gift, House, ListChecks, UsersRound } from 'lucide-react'
import styles from './BottomNavigation.module.scss'

const items = [
  { to: '/', label: 'Главная', icon: House },
  { to: '/giveaways', label: 'Розыгрыши', icon: Gift },
  { to: '/tasks', label: 'Задания', icon: ListChecks },
  { to: '/friends', label: 'Друзья', icon: UsersRound },
  { to: '/profile', label: 'Профиль', icon: CircleUserRound },
]

export function BottomNavigation() {
  return (
    <nav className={styles.navigation} aria-label="Основная навигация">
      {items.map((item) => (
        <NavLink className={({ isActive }) => `${styles.item} ${isActive ? styles.active : ''}`} end={item.to === '/'} key={item.to} to={item.to}>
          <item.icon aria-hidden="true" className={styles.icon} size={19} strokeWidth={1.8} />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
