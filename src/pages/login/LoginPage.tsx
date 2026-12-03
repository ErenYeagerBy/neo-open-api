import { LoginForm } from '../../features/auth/login-form/LoginForm'
import { usePageTitle } from '../../shared/lib/usePageTitle'
import styles from '../page.module.css'

export function LoginPage() {
  usePageTitle('Войти — NEO Open API')

  return (
    <section className={styles.page}>
      <div className={styles.card}>
        <h1>Войти</h1>
        <LoginForm />
      </div>
    </section>
  )
}
