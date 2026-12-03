import { usePageTitle } from '../../shared/lib/usePageTitle'
import styles from '../page.module.css'

type TitledPageProps = {
  title: string
}

export function TitledPage({ title }: TitledPageProps) {
  usePageTitle(`${title} — NEO Open API`)

  return (
    <section className={styles.page}>
      <h1>{title}</h1>
    </section>
  )
}
