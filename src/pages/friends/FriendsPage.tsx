import {
  Boxes,
  CalendarCheck,
  Check,
  Copy,
  Gift,
  PackageOpen,
  Send,
  UsersRound,
} from "lucide-react";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { PageTitle } from "../../shared/ui/page-title/PageTitle";
import styles from "./FriendsPage.module.scss";

type Friend = {
  id: number;
  name: string;
  username: string;
  joinedAt: string;
  currentSeasonCases: number;
};

const invitedFriends: Friend[] = [
  {
    id: 1,
    name: "Максим",
    username: "@max_drop",
    joinedAt: "Сегодня",
    currentSeasonCases: 1,
  },
  {
    id: 2,
    name: "Илья",
    username: "@ilya_boom",
    joinedAt: "Вчера",
    currentSeasonCases: 1,
  },
  {
    id: 3,
    name: "Анна",
    username: "@anna_skin",
    joinedAt: "12 июн",
    currentSeasonCases: 1,
  },
];

const referralStats = {
  friendsCount: 37,
  casesPerFriend: 1,
};

export function FriendsPage() {
  const [isCopied, setIsCopied] = useState(false);
  const referralLink = "https://t.me/BHBPBot/app?startapp=ref_847291304";
  const { friendsCount, casesPerFriend } = referralStats;
  const currentReferralCases = friendsCount * casesPerFriend;
  const nextSeasonCases = currentReferralCases;

  const telegramShareLink = useMemo(() => {
    const text = "Залетай в BHBP: открывай Grid, избегай Bomb и собирай Cases";
    return `https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent(text)}`;
  }, [referralLink]);

  const handleCopy = async () => {
    if (!navigator.clipboard) {
      return;
    }

    await navigator.clipboard.writeText(referralLink);
    setIsCopied(true);
    window.setTimeout(() => setIsCopied(false), 1800);
  };

  return (
    <div className={styles.page}>
      <PageTitle title="Друзья" />

      <section className={styles.hero}>
        <div className={styles.heroIcon}>
          <UsersRound size={23} />
        </div>
        <div className={styles.heroContent}>
          <span>YOUR SQUAD</span>
          <h2>{friendsCount} Friends</h2>
          <p>
            Каждый приглашенный игрок приносит Case сейчас, а в начале нового
            сезона снова превращается в дополнительный Case.
          </p>
        </div>
      </section>

      <section className={styles.rewardCard}>
        <div className={styles.rewardContent}>
          <span>Invite a friend</span>
          <strong>Get {casesPerFriend} Case</strong>
          <p>Реферальная связь закрепляется после первой регистрации.</p>
        </div>
        <div className={styles.rewardBox}>
          <PackageOpen size={28} />
        </div>
      </section>

      <section className={styles.linkCard}>
        <span className={styles.sectionLabel}>Твоя ссылка</span>
        <div className={styles.linkBox}>{referralLink}</div>
        <div className={styles.actions}>
          <button className={styles.copyButton} type="button" onClick={handleCopy}>
            {isCopied ? <Check size={18} /> : <Copy size={18} />}
            {isCopied ? "Скопировано" : "Скопировать"}
          </button>
          <a className={styles.telegramButton} href={telegramShareLink} target="_blank" rel="noreferrer">
            <Send size={18} />
            Отправить
          </a>
        </div>
      </section>

      <section className={styles.summaryGrid}>
        <SummaryCard
          icon={<UsersRound size={19} />}
          label="Friends"
          value={String(friendsCount)}
          subtitle="всего приглашено"
          tone="blue"
        />
        <SummaryCard
          icon={<Gift size={19} />}
          label="Cases"
          value={String(currentReferralCases)}
          subtitle="получено за новых друзей"
          tone="violet"
        />
        <SummaryCard
          icon={<CalendarCheck size={19} />}
          label="Next season"
          value={String(nextSeasonCases)}
          subtitle="Cases available"
          tone="green"
        />
      </section>

      <section className={styles.friendsCard}>
        <div className={styles.listHeader}>
          <h3>Список приглашенных</h3>
          <span>{friendsCount}</span>
        </div>

        <div className={styles.friendsList}>
          {invitedFriends.map((friend) => (
            <article className={styles.friendItem} key={friend.id}>
              <div className={styles.avatar}>{friend.name[0]}</div>
              <div className={styles.friendInfo}>
                <strong>{friend.name}</strong>
                <span>{friend.username}</span>
              </div>
              <div className={styles.friendReward}>
                <strong>+{friend.currentSeasonCases} Case</strong>
                <span>{friend.joinedAt}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.noteCard}>
        <Boxes size={20} />
        <p>
          На MVP все зарегистрированные рефералы считаются действительными.
          Дополнительная проверка активности не используется.
        </p>
      </section>
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  subtitle,
  tone,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  subtitle: string;
  tone: "blue" | "violet" | "green";
}) {
  return (
    <article className={`${styles.summaryCard} ${styles[tone]}`}>
      <span className={styles.summaryIcon}>{icon}</span>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{subtitle}</small>
    </article>
  );
}
