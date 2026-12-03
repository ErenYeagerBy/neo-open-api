import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import styles from './Header.module.css'

const links = [
  { to: '/', label: 'API-Каталог', end: true },
  { to: '/login', label: 'Вход', end: false },
  { to: '/signup', label: 'Регистрация', end: false },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.logoLink} aria-label="NEO Open API">
          <img src="/neo-logo.svg" alt="Neo Bank" className={styles.logo} />
        </NavLink>
        <button
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className={styles.burgerIcon} aria-hidden="true" />
          Меню
        </button>
        <nav id="site-nav" className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => (isActive ? styles.active : styles.link)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
