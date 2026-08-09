import {
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  Clock3,
  Globe2,
  Play,
  Send,
  Sparkles,
  Ticket,
} from "lucide-react";
import type { ReactNode } from "react";
import { PageTitle } from "../../shared/ui/page-title/PageTitle";
import styles from "./TasksPage.module.scss";

type TaskStatus = "available" | "checking" | "completed";

type TaskType = "telegram" | "mini-app" | "partner";

type Task = {
  id: number;
  title: string;
  description: string;
  rewardCases: number;
  status: TaskStatus;
  type: TaskType;
  actionLabel: string;
};

const tasks: Task[] = [
  {
    id: 1,
    title: "Подписаться на Telegram-канал",
    description: "Открой канал партнёра и оставайся подписанным до проверки.",
    rewardCases: 1,
    status: "available",
    type: "telegram",
    actionLabel: "Открыть канал",
  },
  {
    id: 2,
    title: "Запустить Telegram Mini App",
    description: "Открой мини-приложение партнёра и вернись за наградой.",
    rewardCases: 1,
    status: "checking",
    type: "mini-app",
    actionLabel: "Проверяется",
  },
  {
    id: 3,
    title: "Посетить партнёрский сайт",
    description: "Перейди на сайт, изучи предложение и забери Case после проверки.",
    rewardCases: 2,
    status: "available",
    type: "partner",
    actionLabel: "Перейти",
  },
  {
    id: 4,
    title: "Welcome task",
    description: "Первое задание сезона уже выполнено и награда начислена.",
    rewardCases: 1,
    status: "completed",
    type: "mini-app",
    actionLabel: "Получено",
  },
];

const statusLabels: Record<TaskStatus, string> = {
  available: "Доступно",
  checking: "Проверка",
  completed: "Выполнено",
};

const typeIcons: Record<TaskType, ReactNode> = {
  telegram: <Send size={19} />,
  "mini-app": <Play size={19} fill="currentColor" />,
  partner: <Globe2 size={19} />,
};

export function TasksPage() {
  const availableTasks = tasks.filter((task) => task.status === "available").length;
  const completedTasks = tasks.filter((task) => task.status === "completed").length;
  const pendingCases = tasks
    .filter((task) => task.status !== "completed")
    .reduce((total, task) => total + task.rewardCases, 0);

  return (
    <div className={styles.page}>
      <PageTitle title="Задания" />

      <section className={styles.hero}>
        <div className={styles.heroIcon}>
          <Sparkles size={24} />
        </div>
        <div className={styles.heroContent}>
          <span>TASKS</span>
          <h2>Выполняй активности и забирай Cases</h2>
          <p>
            Подписки, Mini Apps и партнёрские переходы дают Cases. Билеты и
            бустеры остаются внутри Grid и Case opening.
          </p>
        </div>
      </section>

      <section className={styles.summaryGrid}>
        <SummaryCard
          icon={<Clock3 size={18} />}
          label="Доступно"
          value={String(availableTasks)}
          subtitle="можно начать сейчас"
          tone="blue"
        />
        <SummaryCard
          icon={<CheckCircle2 size={18} />}
          label="Выполнено"
          value={String(completedTasks)}
          subtitle="награды получены"
          tone="green"
        />
        <SummaryCard
          icon={<Boxes size={18} />}
          label="Cases"
          value={String(pendingCases)}
          subtitle="можно забрать"
          tone="violet"
        />
      </section>

      <section className={styles.rewardCard}>
        <div>
          <span>Reward</span>
          <strong>1 Case</strong>
          <p>Админ может назначить несколько Cases для отдельных заданий.</p>
        </div>
        <div className={styles.rewardIcon}>
          <Boxes size={28} />
        </div>
      </section>

      <section className={styles.tasksCard}>
        <div className={styles.sectionHeader}>
          <h3>Список заданий</h3>
          <span>{tasks.length}</span>
        </div>

        <div className={styles.taskList}>
          {tasks.map((task) => (
            <TaskItem task={task} key={task.id} />
          ))}
        </div>
      </section>

      <section className={styles.noteCard}>
        <Ticket size={20} />
        <p>
          Tickets нельзя купить, передать или вывести. Они используются только
          для участия в розыгрышах CS2-скинов.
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
  tone: "blue" | "green" | "violet";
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

function TaskItem({ task }: { task: Task }) {
  const isCompleted = task.status === "completed";
  const isChecking = task.status === "checking";

  return (
    <article className={styles.taskItem}>
      <div className={`${styles.taskIcon} ${styles[task.type]}`}>{typeIcons[task.type]}</div>
      <div className={styles.taskContent}>
        <div className={styles.taskTop}>
          <h3>{task.title}</h3>
          <span className={`${styles.status} ${styles[task.status]}`}>
            {statusLabels[task.status]}
          </span>
        </div>
        <p>{task.description}</p>
        <div className={styles.taskFooter}>
          <span className={styles.reward}>
            <Boxes size={15} />
            +{task.rewardCases} Case
          </span>
          <button className={styles.actionButton} disabled={isCompleted || isChecking} type="button">
            {isCompleted ? <CheckCircle2 size={16} /> : <ArrowUpRight size={16} />}
            {task.actionLabel}
          </button>
        </div>
      </div>
    </article>
  );
}
