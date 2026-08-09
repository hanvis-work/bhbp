import {
  CalendarClock,
  CheckCircle2,
  Clock3,
  Gift,
  ShieldCheck,
  Sparkles,
  Ticket,
  Trophy,
  UsersRound,
} from "lucide-react";
import { useMemo, useState } from "react";
import { PageTitle } from "../../shared/ui/page-title/PageTitle";
import styles from "./GiveawaysPage.module.scss";

type GiveawayType = "Daily" | "Weekly" | "Monthly";

type GiveawayState = "open" | "closing" | "finished";

type Giveaway = {
  id: number;
  type: GiveawayType;
  skinName: string;
  exterior: string;
  price: string;
  endsAt: string;
  timer: string;
  participants: number;
  totalTickets: number;
  userTickets: number;
  state: GiveawayState;
  imageTone: "red" | "blue" | "violet";
};

const userTicketsBalance = 124;

const giveawayTypes: GiveawayType[] = ["Daily", "Weekly", "Monthly"];

const giveaways: Giveaway[] = [
  {
    id: 1,
    type: "Daily",
    skinName: "AK-47 | Redline",
    exterior: "Field-Tested",
    price: "$18.40",
    endsAt: "Сегодня, 23:59",
    timer: "04:18:42",
    participants: 728,
    totalTickets: 4_850,
    userTickets: 50,
    state: "open",
    imageTone: "red",
  },
  {
    id: 2,
    type: "Weekly",
    skinName: "M4A1-S | Printstream",
    exterior: "Minimal Wear",
    price: "$142.00",
    endsAt: "Воскресенье, 21:00",
    timer: "2д 07:12:09",
    participants: 2_914,
    totalTickets: 26_340,
    userTickets: 180,
    state: "open",
    imageTone: "blue",
  },
  {
    id: 3,
    type: "Monthly",
    skinName: "Karambit | Doppler",
    exterior: "Factory New",
    price: "$1 780.00",
    endsAt: "31 июл, 20:00",
    timer: "16д 11:44:31",
    participants: 8_641,
    totalTickets: 182_700,
    userTickets: 320,
    state: "closing",
    imageTone: "violet",
  },
];

const stateLabels: Record<GiveawayState, string> = {
  open: "Приём билетов",
  closing: "Скоро закрытие",
  finished: "Завершён",
};

export function GiveawaysPage() {
  const [activeType, setActiveType] = useState<GiveawayType>("Daily");
  const [ticketAmounts, setTicketAmounts] = useState<Record<number, number>>(
    () =>
      giveaways.reduce<Record<number, number>>((amounts, giveaway) => {
        amounts[giveaway.id] = Math.min(10, userTicketsBalance);
        return amounts;
      }, {}),
  );

  const visibleGiveaways = useMemo(
    () => giveaways.filter((giveaway) => giveaway.type === activeType),
    [activeType],
  );

  const totalUserTickets = giveaways.reduce(
    (total, giveaway) => total + giveaway.userTickets,
    0,
  );

  const updateTicketAmount = (giveawayId: number, value: string) => {
    const nextValue = Number(value);

    setTicketAmounts((amounts) => ({
      ...amounts,
      [giveawayId]: Number.isNaN(nextValue)
        ? 0
        : Math.min(Math.max(nextValue, 0), userTicketsBalance),
    }));
  };

  return (
    <div className={styles.page}>
      <PageTitle title="Розыгрыши" />

      <section className={styles.hero}>
        <div className={styles.heroIcon}>
          <Trophy size={24} />
        </div>
        <div className={styles.heroContent}>
          <span>GIVEAWAYS</span>
          <h2>Выигрывай реальные CS2-скины</h2>
          <p>
            Каждый Ticket увеличивает шанс победы. Выбирай розыгрыш, добавляй
            билеты и следи за таймером до закрытия.
          </p>
        </div>
      </section>

      <section className={styles.balanceCard}>
        <SummaryItem
          icon={<Ticket size={18} />}
          label="Доступно"
          value={String(userTicketsBalance)}
          tone="blue"
        />
        <SummaryItem
          icon={<Gift size={18} />}
          label="В розыгрышах"
          value={String(totalUserTickets)}
          tone="violet"
        />
        <SummaryItem
          icon={<ShieldCheck size={18} />}
          label="Активных"
          value={String(giveaways.filter((item) => item.state !== "finished").length)}
          tone="green"
        />
      </section>

      <section className={styles.tabs} aria-label="Тип розыгрыша">
        {giveawayTypes.map((type) => (
          <button
            className={`${styles.tab} ${type === activeType ? styles.activeTab : ""}`}
            key={type}
            type="button"
            onClick={() => setActiveType(type)}
          >
            {type}
          </button>
        ))}
      </section>

      <section className={styles.giveawayList}>
        {visibleGiveaways.map((giveaway) => (
          <GiveawayCard
            giveaway={giveaway}
            key={giveaway.id}
            ticketAmount={ticketAmounts[giveaway.id] ?? 0}
            onTicketAmountChange={updateTicketAmount}
          />
        ))}
      </section>
    </div>
  );
}

function GiveawayCard({
  giveaway,
  ticketAmount,
  onTicketAmountChange,
}: {
  giveaway: Giveaway;
  ticketAmount: number;
  onTicketAmountChange: (giveawayId: number, value: string) => void;
}) {
  const chance = calculateChance(giveaway.userTickets, giveaway.totalTickets);

  return (
    <article className={styles.giveawayCard}>
      <div className={`${styles.skinPreview} ${styles[giveaway.imageTone]}`}>
        <Sparkles size={26} />
        <span>{giveaway.skinName.split("|")[0].trim()}</span>
      </div>

      <div className={styles.cardContent}>
        <div className={styles.cardTop}>
          <span className={`${styles.state} ${styles[giveaway.state]}`}>
            {stateLabels[giveaway.state]}
          </span>
          <strong>{giveaway.price}</strong>
        </div>

        <div className={styles.skinInfo}>
          <h3>{giveaway.skinName}</h3>
          <span>{giveaway.exterior}</span>
        </div>

        <div className={styles.metaGrid}>
          <MetaItem icon={<Clock3 size={16} />} label="Таймер" value={giveaway.timer} />
          <MetaItem icon={<CalendarClock size={16} />} label="Финиш" value={giveaway.endsAt} />
          <MetaItem
            icon={<UsersRound size={16} />}
            label="Участники"
            value={formatNumber(giveaway.participants)}
          />
          <MetaItem
            icon={<Ticket size={16} />}
            label="Всего билетов"
            value={formatNumber(giveaway.totalTickets)}
          />
        </div>

        <div className={styles.chanceCard}>
          <div>
            <span>Твои билеты</span>
            <strong>{formatNumber(giveaway.userTickets)}</strong>
          </div>
          <div>
            <span>Текущий шанс</span>
            <strong>{chance}%</strong>
          </div>
          <div className={styles.chanceTrack}>
            <span style={{ width: `${Math.min(Number(chance), 100)}%` }} />
          </div>
        </div>

        <div className={styles.participation}>
          <label>
            <span>Добавить Tickets</span>
            <input
              inputMode="numeric"
              min={0}
              max={userTicketsBalance}
              type="number"
              value={ticketAmount}
              onChange={(event) => onTicketAmountChange(giveaway.id, event.target.value)}
            />
          </label>
          <button disabled={giveaway.state === "finished" || ticketAmount <= 0} type="button">
            <CheckCircle2 size={18} />
            Участвовать
          </button>
        </div>
      </div>
    </article>
  );
}

function SummaryItem({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone: "blue" | "violet" | "green";
}) {
  return (
    <article className={`${styles.summaryItem} ${styles[tone]}`}>
      <span className={styles.summaryIcon}>{icon}</span>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

function MetaItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className={styles.metaItem}>
      {icon}
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

function calculateChance(userTickets: number, totalTickets: number) {
  if (totalTickets <= 0) {
    return "0";
  }

  return ((userTickets / totalTickets) * 100).toFixed(2);
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("ru-RU").format(value);
}
