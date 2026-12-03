import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from '../../widgets/footer/Footer'
import { SiteContacts } from '../../widgets/footer/SiteContacts'
import { Header } from '../../widgets/header/Header'
import styles from './AppLayout.module.css'

export function AppLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <SiteContacts />
      <Footer />
    </div>
  )
}
