import {
  Award,
  Boxes,
  Gift,
  History,
  Link2,
  Radar,
  ScanSearch,
  Shield,
  Ticket,
  Trophy,
  UsersRound,
} from "lucide-react";
import type { ReactNode } from "react";
import { PageTitle } from "../../shared/ui/page-title/PageTitle";
import type { User } from "../../entities/user/model/types";
import { ProfileMenu } from "../../features/profile/ui/ProfileMenu";
import styles from "./ProfilePage.module.scss";

type ProfileMetric = {
  icon: ReactNode;
  label: string;
  value: string;
  subtitle: string;
  tone: "blue" | "violet" | "amber" | "green";
};

type Booster = {
  icon: ReactNode;
  name: string;
  count: number;
  tone: "blue" | "violet" | "green";
};

const profileMetrics: ProfileMetric[] = [
  {
    icon: <Trophy size={18} />,
    label: "Место в сезоне",
    value: "#128",
    subtitle: "Season Alpha",
    tone: "amber",
  },
  {
    icon: <Ticket size={18} />,
    label: "Tickets",
    value: "24",
    subtitle: "для розыгрышей",
    tone: "blue",
  },
  {
    icon: <Boxes size={18} />,
    label: "Cases",
    value: "7",
    subtitle: "не открыто",
    tone: "violet",
  },
  {
    icon: <UsersRound size={18} />,
    label: "Друзья",
    value: "37",
    subtitle: "рефералов",
    tone: "green",
  },
];

const boosters: Booster[] = [
  {
    icon: <Radar size={18} />,
    name: "Radar",
    count: 2,
    tone: "blue",
  },
  {
    icon: <ScanSearch size={18} />,
    name: "Scanner",
    count: 1,
    tone: "violet",
  },
  {
    icon: <Shield size={18} />,
    name: "Shield",
    count: 3,
    tone: "green",
  },
];

const seasonHistory = [
  { season: "Beta Drop", result: "#214", xp: "9 840 XP" },
  { season: "Dust Run", result: "#386", xp: "7 120 XP" },
];

const wonSkins = [
  { name: "AK-47 | Redline", source: "Giveaway", date: "12 июн" },
  { name: "M4A1-S | Cyrex", source: "Grid Skin", date: "28 май" },
];

export function ProfilePage() {
  const user: User = {
    name: "Александр",
    username: "@alex_bhbp",
    telegramId: "847291304",
    role: "Admin",
  };
  return (
    <div className={styles.page}>
      <PageTitle title="Профиль" />

      <section className={styles.heroCard}>
        <div className={styles.heroTop}>
          <div className={styles.avatar}>А</div>
          <div className={styles.identity}>
            <strong>{user.name}</strong>
            <span>{user.username}</span>
            <small>ID {user.telegramId}</small>
          </div>
          {user.role === "Admin" && <span className={styles.role}>ADMIN</span>}
        </div>

        <div className={styles.levelPanel}>
          <div>
            <span>Текущий LVL</span>
            <strong>12</strong>
          </div>
          <div className={styles.xpBlock}>
            <div className={styles.xpHeader}>
              <span>8 420 / 10 000 XP</span>
              <span>84%</span>
            </div>
            <div className={styles.xpTrack}>
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.metricGrid}>
        {profileMetrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </section>

      <section className={styles.boostersCard}>
        <SectionHeader
          icon={<Award size={18} />}
          title="Бустеры"
          value="6 всего"
        />
        <div className={styles.boosterList}>
          {boosters.map((booster) => (
            <article className={styles.boosterItem} key={booster.name}>
              <span className={`${styles.boosterIcon} ${styles[booster.tone]}`}>
                {booster.icon}
              </span>
              <div>
                <strong>{booster.name}</strong>
                <span>доступно ×{booster.count}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.tradeCard}>
        <SectionHeader icon={<Link2 size={18} />} title="Steam Trade URL" />
        <p>
          Ссылка обмена подключена. Она понадобится для доставки выигранных
          CS2-скинов.
        </p>
        <div className={styles.tradeUrl}>
          steamcommunity.com/tradeoffer/new/?partner=123456789...
        </div>
      </section>

      <section className={styles.historyGrid}>
        <HistoryPanel
          icon={<History size={18} />}
          title="Сезонные результаты"
          items={seasonHistory.map((item) => ({
            title: item.season,
            meta: item.xp,
            value: item.result,
          }))}
        />
        <HistoryPanel
          icon={<Gift size={18} />}
          title="Выигранные скины"
          items={wonSkins.map((item) => ({
            title: item.name,
            meta: item.source,
            value: item.date,
          }))}
        />
      </section>

      <ProfileMenu isAdmin={user.role === "Admin"} />
    </div>
  );
}

function MetricCard({ metric }: { metric: ProfileMetric }) {
  return (
    <article className={`${styles.metricCard} ${styles[metric.tone]}`}>
      <span className={styles.metricIcon}>{metric.icon}</span>
      <span>{metric.label}</span>
      <strong>{metric.value}</strong>
      <small>{metric.subtitle}</small>
    </article>
  );
}

function SectionHeader({
  icon,
  title,
  value,
}: {
  icon: ReactNode;
  title: string;
  value?: string;
}) {
  return (
    <div className={styles.sectionHeader}>
      <span>
        {icon}
        {title}
      </span>
      {value && <strong>{value}</strong>}
    </div>
  );
}

function HistoryPanel({
  icon,
  title,
  items,
}: {
  icon: ReactNode;
  title: string;
  items: Array<{ title: string; meta: string; value: string }>;
}) {
  return (
    <section className={styles.historyCard}>
      <SectionHeader icon={icon} title={title} />
      <div className={styles.historyList}>
        {items.map((item) => (
          <article className={styles.historyItem} key={`${title}-${item.title}`}>
            <div>
              <strong>{item.title}</strong>
              <span>{item.meta}</span>
            </div>
            <small>{item.value}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
