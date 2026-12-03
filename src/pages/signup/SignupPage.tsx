import { SignupForm } from '../../features/auth/signup-form/SignupForm'
import { usePageTitle } from '../../shared/lib/usePageTitle'
import styles from '../page.module.css'

export function SignupPage() {
  usePageTitle('Создание аккаунта разработчика — NEO Open API')

  return (
    <section className={styles.page}>
      <div className={styles.card}>
        <h1>Создание аккаунта разработчика</h1>
        <SignupForm />
      </div>
    </section>
  )
}
