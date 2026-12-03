import { contacts } from '../../entities/site/contacts'
import styles from './SiteContacts.module.css'

export function SiteContacts() {
  return (
    <section className={styles.contacts} aria-label="Контакты">
      <div className={styles.inner}>
        <p>
          Возникли вопросы?{' '}
          <a href={`mailto:${contacts.email}`}>Свяжитесь с нами!</a>{' '}
          (<a href={`mailto:${contacts.email}`}>{contacts.email}</a>)
        </p>
        <p>
          <a href={contacts.individualsPhoneHref}>{contacts.individualsPhone}</a>{' '}
          {contacts.individualsCaption}
        </p>
        <p>
          <a href={contacts.businessPhoneHref}>{contacts.businessPhone}</a>{' '}
          {contacts.businessCaption}
        </p>
      </div>
    </section>
  )
}
