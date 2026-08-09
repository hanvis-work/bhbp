import { useMemo, useState, type ReactNode } from 'react'
import {
  Bomb,
  Boxes,
  CircleDot,
  Gem,
  Plus,
  Radar,
  RotateCcw,
  ScanSearch,
  Shield,
  Sparkles,
  Ticket,
  Trophy,
} from 'lucide-react'
import styles from './GamePage.module.scss'

type RewardType = 'tickets' | 'radar' | 'scanner' | 'shield' | 'attempt' | 'case' | 'skin'
type CellType = RewardType | 'bomb'
type GameStatus = 'active' | 'claimed' | 'lost'
type BoosterType = 'radar' | 'scanner' | 'shield'

type GameCell = {
  index: number
  type: CellType
  label: string
  value?: number
}

type Loot = {
  tickets: number
  radar: number
  scanner: number
  shield: number
  attempts: number
  cases: number
  skins: string[]
}

const emptyLoot: Loot = {
  tickets: 0,
  radar: 0,
  scanner: 0,
  shield: 0,
  attempts: 0,
  cases: 0,
  skins: [],
}

const bombIndexes = new Set([2, 7, 14, 18, 23])

const rewards: Omit<GameCell, 'index'>[] = [
  { type: 'tickets', label: '1 Ticket', value: 1 },
  { type: 'tickets', label: '2 Tickets', value: 2 },
  { type: 'scanner', label: 'Scanner' },
  { type: 'tickets', label: '1 Ticket', value: 1 },
  { type: 'tickets', label: '5 Tickets', value: 5 },
  { type: 'shield', label: 'Shield' },
  { type: 'tickets', label: '2 Tickets', value: 2 },
  { type: 'case', label: 'Case' },
  { type: 'tickets', label: '1 Ticket', value: 1 },
  { type: 'radar', label: 'Radar' },
  { type: 'tickets', label: '2 Tickets', value: 2 },
  { type: 'attempt', label: '+1 Attempt' },
  { type: 'tickets', label: '1 Ticket', value: 1 },
  { type: 'tickets', label: '5 Tickets', value: 5 },
  { type: 'tickets', label: '2 Tickets', value: 2 },
  { type: 'skin', label: 'AK-47 | Redline' },
  { type: 'tickets', label: '1 Ticket', value: 1 },
  { type: 'shield', label: 'Shield' },
  { type: 'tickets', label: '2 Tickets', value: 2 },
  { type: 'tickets', label: '1 Ticket', value: 1 },
]

const cells: GameCell[] = Array.from({ length: 25 }, (_, index) => ({ index, type: 'bomb', label: 'Bomb' }))
let rewardIndex = 0

for (const cell of cells) {
  if (!bombIndexes.has(cell.index)) {
    Object.assign(cell, rewards[rewardIndex])
    rewardIndex += 1
  }
}

const initialBoosters: Record<BoosterType, number> = {
  radar: 2,
  scanner: 1,
  shield: 3,
}

export function GamePage() {
  const [openedCells, setOpenedCells] = useState<Set<number>>(() => new Set())
  const [scannedCells, setScannedCells] = useState<Set<number>>(() => new Set())
  const [revealedBombs, setRevealedBombs] = useState<Set<number>>(() => new Set())
  const [boosters, setBoosters] = useState(initialBoosters)
  const [loot, setLoot] = useState<Loot>(emptyLoot)
  const [status, setStatus] = useState<GameStatus>('active')
  const [shieldActive, setShieldActive] = useState(false)

  const openedRewards = useMemo(
    () => cells.filter((cell) => openedCells.has(cell.index) && cell.type !== 'bomb').length,
    [openedCells],
  )
  const potentialXp = openedRewards * 25
  const minimumXp = 25
  const canClaim = status === 'active' && openedRewards > 0
  const safeCellsLeft = 20 - openedRewards

  const openCell = (cell: GameCell) => {
    if (status !== 'active' || openedCells.has(cell.index) || revealedBombs.has(cell.index)) {
      return
    }

    setOpenedCells((current) => new Set(current).add(cell.index))

    if (cell.type === 'bomb') {
      if (shieldActive) {
        setShieldActive(false)
        return
      }

      setLoot(emptyLoot)
      setStatus('lost')
      return
    }

    setLoot((current) => addReward(current, cell))
  }

  const useRadar = () => {
    if (status !== 'active' || boosters.radar <= 0) {
      return
    }

    const target = cells.find(
      (cell) => cell.type === 'bomb' && !openedCells.has(cell.index) && !revealedBombs.has(cell.index),
    )

    if (!target) {
      return
    }

    setBoosters((current) => ({ ...current, radar: current.radar - 1 }))
    setRevealedBombs((current) => new Set(current).add(target.index))
  }

  const useScanner = () => {
    if (status !== 'active' || boosters.scanner <= 0) {
      return
    }

    const targets = cells
      .filter((cell) => !openedCells.has(cell.index) && !scannedCells.has(cell.index))
      .slice(0, 3)

    if (targets.length === 0) {
      return
    }

    setBoosters((current) => ({ ...current, scanner: current.scanner - 1 }))
    setScannedCells((current) => {
      const next = new Set(current)
      targets.forEach((cell) => next.add(cell.index))
      return next
    })
  }

  const useShield = () => {
    if (status !== 'active' || shieldActive || boosters.shield <= 0) {
      return
    }

    setBoosters((current) => ({ ...current, shield: current.shield - 1 }))
    setShieldActive(true)
  }

  const claim = () => {
    if (!canClaim) {
      return
    }

    setStatus('claimed')
  }

  const restart = () => {
    setOpenedCells(new Set())
    setScannedCells(new Set())
    setRevealedBombs(new Set())
    setBoosters(initialBoosters)
    setLoot(emptyLoot)
    setStatus('active')
    setShieldActive(false)
  }

  return (
    <div className={styles.page}>
      <section className={`${styles.hero} ${styles[status]}`}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>Active Grid</span>
          <h1>{getTitle(status)}</h1>
          <p>{getDescription(status, safeCellsLeft)}</p>
        </div>

        <div className={styles.heroStats}>
          <Stat icon={<CircleDot size={16} />} label="Открыто" value={`${openedRewards}/20`} />
          <Stat icon={<Trophy size={16} />} label="XP" value={`${status === 'lost' ? minimumXp : potentialXp}`} />
          <Stat icon={<Bomb size={16} />} label="Bomb" value="5" />
        </div>
      </section>

      <section className={styles.boardCard}>
        <div className={styles.boardHeader}>
          <div>
            <span>Поле 5 × 5</span>
            <strong>Открывай награды, пока хватит нервов</strong>
          </div>
          <span className={shieldActive ? styles.shieldReady : styles.shieldIdle}>
            <Shield size={15} />
            {shieldActive ? 'Shield active' : 'No shield'}
          </span>
        </div>

        <div className={styles.board}>
          {cells.map((cell) => (
            <CellButton
              cell={cell}
              isOpened={openedCells.has(cell.index)}
              isRevealedBomb={revealedBombs.has(cell.index)}
              isScanned={scannedCells.has(cell.index)}
              key={cell.index}
              status={status}
              onOpen={openCell}
            />
          ))}
        </div>
      </section>

      <section className={styles.lootCard}>
        <div className={styles.sectionHeader}>
          <span>
            <Sparkles size={18} />
            Временный loot
          </span>
          <strong>{canClaim ? 'Можно забрать' : 'Риск активен'}</strong>
        </div>

        <div className={styles.lootGrid}>
          <LootItem icon={<Ticket size={17} />} label="Tickets" value={loot.tickets} />
          <LootItem icon={<Radar size={17} />} label="Radar" value={loot.radar} />
          <LootItem icon={<ScanSearch size={17} />} label="Scanner" value={loot.scanner} />
          <LootItem icon={<Shield size={17} />} label="Shield" value={loot.shield} />
          <LootItem icon={<Plus size={17} />} label="Attempts" value={loot.attempts} />
          <LootItem icon={<Boxes size={17} />} label="Cases" value={loot.cases} />
        </div>

        {loot.skins.length > 0 && (
          <div className={styles.skinLoot}>
            <Gem size={17} />
            <span>{loot.skins.join(', ')}</span>
          </div>
        )}

        <div className={styles.actions}>
          <button className={styles.claimButton} disabled={!canClaim} type="button" onClick={claim}>
            Claim
          </button>
          <button className={styles.restartButton} type="button" onClick={restart}>
            <RotateCcw size={17} />
            New grid
          </button>
        </div>
      </section>

      <section className={styles.boosterPanel}>
        <BoosterButton
          count={boosters.radar}
          icon={<Radar size={19} />}
          isDisabled={status !== 'active'}
          label="Radar"
          status={boosters.radar > 0 ? 'available' : 'unavailable'}
          onClick={useRadar}
        />
        <BoosterButton
          count={boosters.scanner}
          icon={<ScanSearch size={19} />}
          isDisabled={status !== 'active'}
          label="Scanner"
          status={boosters.scanner > 0 ? 'available' : 'unavailable'}
          onClick={useScanner}
        />
        <BoosterButton
          count={boosters.shield}
          icon={<Shield size={19} />}
          isDisabled={status !== 'active' || shieldActive}
          label="Shield"
          status={shieldActive ? 'active' : boosters.shield > 0 ? 'available' : 'unavailable'}
          onClick={useShield}
        />
      </section>
    </div>
  )
}

function addReward(current: Loot, cell: GameCell): Loot {
  if (cell.type === 'tickets') {
    return { ...current, tickets: current.tickets + (cell.value ?? 0) }
  }

  if (cell.type === 'radar') {
    return { ...current, radar: current.radar + 1 }
  }

  if (cell.type === 'scanner') {
    return { ...current, scanner: current.scanner + 1 }
  }

  if (cell.type === 'shield') {
    return { ...current, shield: current.shield + 1 }
  }

  if (cell.type === 'attempt') {
    return { ...current, attempts: current.attempts + 1 }
  }

  if (cell.type === 'case') {
    return { ...current, cases: current.cases + 1 }
  }

  return { ...current, skins: [...current.skins, cell.label] }
}

function getTitle(status: GameStatus) {
  if (status === 'claimed') {
    return 'Loot зафиксирован.'
  }

  if (status === 'lost') {
    return 'Bomb has been planted.'
  }

  return 'Найди награды и остановись вовремя.'
}

function getDescription(status: GameStatus, safeCellsLeft: number) {
  if (status === 'claimed') {
    return 'Награды перенесены из временного loot в инвентарь. Можно запускать новую сетку.'
  }

  if (status === 'lost') {
    return 'Бомба сожгла pending rewards. Минимальный XP сохранён, но добыча этой сетки потеряна.'
  }

  return `В сетке осталось ${safeCellsLeft} безопасных reward-клеток. Claim доступен после первой награды.`
}

function Stat({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className={styles.stat}>
      <span>{icon}</span>
      <small>{label}</small>
      <strong>{value}</strong>
    </div>
  )
}

function CellButton({
  cell,
  isOpened,
  isRevealedBomb,
  isScanned,
  status,
  onOpen,
}: {
  cell: GameCell
  isOpened: boolean
  isRevealedBomb: boolean
  isScanned: boolean
  status: GameStatus
  onOpen: (cell: GameCell) => void
}) {
  const className = [
    styles.cell,
    isOpened ? styles.opened : '',
    isOpened && cell.type === 'bomb' ? styles.bomb : '',
    isOpened && cell.type !== 'bomb' ? styles.reward : '',
    isRevealedBomb ? styles.revealedBomb : '',
    isScanned && !isOpened ? styles.scanned : '',
  ].join(' ')

  return (
    <button
      aria-label={`Клетка ${cell.index + 1}`}
      className={className}
      disabled={status !== 'active' || isOpened || isRevealedBomb}
      type="button"
      onClick={() => onOpen(cell)}
    >
      <CellContent cell={cell} isOpened={isOpened} isRevealedBomb={isRevealedBomb} isScanned={isScanned} />
    </button>
  )
}

function CellContent({
  cell,
  isOpened,
  isRevealedBomb,
  isScanned,
}: {
  cell: GameCell
  isOpened: boolean
  isRevealedBomb: boolean
  isScanned: boolean
}) {
  if (isRevealedBomb) {
    return (
      <>
        <Bomb size={18} />
        <span>Danger</span>
      </>
    )
  }

  if (isOpened || isScanned) {
    return (
      <>
        {getCellIcon(cell.type)}
        <span>{cell.label}</span>
      </>
    )
  }

  return <span>{cell.index + 1}</span>
}

function getCellIcon(type: CellType) {
  if (type === 'bomb') {
    return <Bomb size={18} />
  }

  if (type === 'radar') {
    return <Radar size={18} />
  }

  if (type === 'scanner') {
    return <ScanSearch size={18} />
  }

  if (type === 'shield') {
    return <Shield size={18} />
  }

  if (type === 'case') {
    return <Boxes size={18} />
  }

  if (type === 'skin') {
    return <Gem size={18} />
  }

  if (type === 'attempt') {
    return <Plus size={18} />
  }

  return <Ticket size={18} />
}

function LootItem({ icon, label, value }: { icon: ReactNode; label: string; value: number }) {
  return (
    <div className={styles.lootItem}>
      <span>{icon}</span>
      <small>{label}</small>
      <strong>{value}</strong>
    </div>
  )
}

function BoosterButton({
  count,
  icon,
  isDisabled,
  label,
  status,
  onClick,
}: {
  count: number
  icon: ReactNode
  isDisabled: boolean
  label: string
  status: 'available' | 'active' | 'unavailable'
  onClick: () => void
}) {
  return (
    <button
      className={`${styles.boosterButton} ${styles[status]}`}
      disabled={isDisabled || status === 'unavailable'}
      type="button"
      onClick={onClick}
    >
      <span>{icon}</span>
      <strong>{label}</strong>
      <small>{status === 'active' ? 'active' : `×${count}`}</small>
    </button>
  )
}
