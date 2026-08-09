import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { init, miniApp } from '@telegram-apps/sdk-react'
import App from './app/App'
import './shared/config/i18n'
import './shared/styles/global.scss'

const telegram = (window as Window & { Telegram?: { WebApp?: unknown } }).Telegram

if (telegram?.WebApp) {
  init()
  miniApp.mountSync()
  miniApp.ready()
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
