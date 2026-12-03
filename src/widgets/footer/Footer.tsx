import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© {year} Neo-банк</p>
        <Link to="/privacy">Политика конфиденциальности</Link>
      </div>
    </footer>
  )
}
