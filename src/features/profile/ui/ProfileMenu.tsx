import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, ChevronRight, Languages, Link2, ShieldCheck, X } from 'lucide-react'
import styles from './ProfileMenu.module.scss'

type MenuItem = { id: string; label: string; icon: React.ReactNode; tone: string; title: string; description: string }

const menuItems: MenuItem[] = [
  { id: 'trade', label: 'Steam Trade URL', icon: <Link2 size={22} />, tone: 'blue', title: 'Steam Trade URL', description: 'Ссылка нужна для получения выигранных CS2-скинов.' },
  { id: 'language', label: 'Язык', icon: <Languages size={22} />, tone: 'indigo', title: 'Язык', description: 'Выберите язык интерфейса приложения.' },
  { id: 'admin', label: 'Админ-панель', icon: <ShieldCheck size={22} />, tone: 'orange', title: 'Админ-панель', description: 'Раздел доступен только пользователю с ролью Admin.' },
]

export function ProfileMenu({ isAdmin }: { isAdmin: boolean }) {
  const items = isAdmin ? menuItems : menuItems.filter((item) => item.id !== 'admin')
  const [activeMenu, setActiveMenu] = useState<MenuItem | null>(null)
  const [tradeUrl, setTradeUrl] = useState('https://steamcommunity.com/tradeoffer/new/?partner=123456789&token=bhbp')
  const [saved, setSaved] = useState(false)
  const saveTradeUrl = () => { setSaved(true); window.setTimeout(() => setSaved(false), 1800) }

  return <><div className={styles.menuCard}>{items.map((item) => <MenuRow item={item} key={item.id} onSelect={setActiveMenu} />)}</div>{activeMenu && <ProfileSheet item={activeMenu} close={() => setActiveMenu(null)} tradeUrl={tradeUrl} setTradeUrl={setTradeUrl} saved={saved} saveTradeUrl={saveTradeUrl} />}</>
}

function MenuRow({ item, onSelect }: { item: MenuItem; onSelect: (item: MenuItem) => void }) {
  return <button className={styles.menuRow} type="button" onClick={() => onSelect(item)}><span className={`${styles.menuIcon} ${styles[item.tone]}`}>{item.icon}</span><span className={styles.menuLabel}>{item.label}</span><ChevronRight className={styles.chevron} size={21} /></button>
}

function ProfileSheet({ item, close, tradeUrl, setTradeUrl, saved, saveTradeUrl }: { item: MenuItem; close: () => void; tradeUrl: string; setTradeUrl: (value: string) => void; saved: boolean; saveTradeUrl: () => void }) {
  const touchStart = useRef(0)
  const [dragY, setDragY] = useState(0)
  const handleTouchStart = (event: React.TouchEvent) => { touchStart.current = event.touches[0].clientY }
  const handleTouchMove = (event: React.TouchEvent) => { const delta = event.touches[0].clientY - touchStart.current; if (delta > 0) setDragY(delta) }
  const handleTouchEnd = () => { if (dragY > 70) close(); else setDragY(0) }
  return createPortal(<div className={styles.sheetBackdrop} onClick={close}><section className={styles.sheet} style={{ transform: `translateY(${dragY}px)` }} onClick={(event) => event.stopPropagation()} onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}><div className={styles.sheetHeader}><span className={styles.handle} /><button className={styles.closeButton} type="button" onClick={close} aria-label="Закрыть"><X size={19} /></button></div><div className={styles.sheetContent}><span className={`${styles.sheetIcon} ${styles[item.tone]}`}>{item.icon}</span><h2>{item.title}</h2>{item.id === 'trade' ? <p>Найди свою ссылку обмена <a href="https://steamcommunity.com/my/tradeoffers/privacy" rel="noreferrer" target="_blank">на странице обмена в Steam</a></p> : <p>{item.description}</p>}{item.id === 'trade' && <TradeForm tradeUrl={tradeUrl} setTradeUrl={setTradeUrl} saved={saved} saveTradeUrl={saveTradeUrl} />}{item.id === 'language' && <div className={styles.languageOptions}><button className={styles.selectedLanguage} type="button">Русский <Check aria-hidden="true" size={16} /></button><button type="button">English</button></div>}{item.id === 'admin' && <button className={styles.primaryButton} type="button" onClick={() => { window.location.href = '/admin' }}>Открыть админ-панель</button>}</div></section></div>, document.body)
}

function TradeForm({ tradeUrl, setTradeUrl, saved, saveTradeUrl }: { tradeUrl: string; setTradeUrl: (value: string) => void; saved: boolean; saveTradeUrl: () => void }) {
  return <div className={styles.tradeForm}><div className={styles.inputWrap}><input aria-label="Steam Trade URL" onChange={(event) => setTradeUrl(event.target.value)} value={tradeUrl} /></div><button className={styles.primaryButton} type="button" onClick={saveTradeUrl}>{saved ? 'Сохранено' : 'Сохранить Trade URL'}</button></div>
}
