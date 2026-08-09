import styles from './PageTitle.module.scss'

export function PageTitle({ title }: { title: string }) {
  return <section className={styles.title}><h1>{title}</h1></section>
}
