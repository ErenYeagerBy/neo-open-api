import { useState } from 'react'
import { Link } from 'react-router-dom'
import { catalogTabs, rateLimitParts, type CatalogTabId, type TextPart } from '../../entities/catalog/content'
import styles from './ApiCatalog.module.css'

function RichText({ parts }: { parts: TextPart[] }) {
  return parts.map((part, index) => {
    if (part.kind === 'text') {
      return <span key={index}>{part.value}</span>
    }
    if (part.to.startsWith('mailto:')) {
      return (
        <a key={index} href={part.to}>
          {part.value}
        </a>
      )
    }
    return (
      <Link key={index} to={part.to}>
        {part.value}
      </Link>
    )
  })
}

export function ApiCatalog() {
  const [activeId, setActiveId] = useState<CatalogTabId>('public')
  const active = catalogTabs.find((tab) => tab.id === activeId) ?? catalogTabs[0]

  return (
    <section className={styles.catalog}>
      <div className={styles.tabs} role="tablist" aria-label="Разделы API">
        {catalogTabs.map((tab) => {
          const selected = tab.id === active.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              className={selected ? styles.tabActive : styles.tab}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      <div
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className={styles.panel}
      >
        <p className={styles.lead}>{active.lead}</p>
        {active.sections.map((section) => (
          <article key={section.title} className={styles.section}>
            <h2>{section.title}</h2>
            {section.blocks.map((block, index) => {
              if (block.kind === 'list') {
                return (
                  <ul key={index}>
                    {block.items.map((item, itemIndex) => (
                      <li key={itemIndex}>
                        <RichText parts={item} />
                      </li>
                    ))}
                  </ul>
                )
              }
              return (
                <p key={index}>
                  <RichText parts={block.parts} />
                </p>
              )
            })}
            {section.documentation ? (
              <p className={styles.doc}>
                <Link to={section.documentation}>Документация</Link>
              </p>
            ) : null}
          </article>
        ))}
        <p className={styles.note}>
          <strong>Важно! </strong>
          <RichText parts={rateLimitParts} />
        </p>
      </div>
    </section>
  )
}
