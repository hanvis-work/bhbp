import { Outlet } from 'react-router-dom'
import { BottomNavigation } from '../../shared/ui/bottom-navigation/BottomNavigation'
import { TopBar } from '../../shared/ui/top-bar/TopBar'
import styles from './AppLayout.module.scss'

export function AppLayout() {
  return (
    <div className={styles.app}>
      <div className={styles.grid} />
      <TopBar />
      <main className={styles.main}>
        <Outlet />
      </main>
      <BottomNavigation />
    </div>
  )
}
