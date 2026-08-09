import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './layouts/AppLayout'
import { AdminPage } from '../pages/admin/AdminPage'
import { FriendsPage } from '../pages/friends/FriendsPage'
import { GamePage } from '../pages/game/GamePage'
import { GiveawaysPage } from '../pages/giveaways/GiveawaysPage'
import { HomePage } from '../pages/home/HomePage'
import { ProfilePage } from '../pages/profile/ProfilePage'
import { TasksPage } from '../pages/tasks/TasksPage'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/game" element={<GamePage />} />
        <Route path="/giveaways" element={<GiveawaysPage />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/friends" element={<FriendsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
