import Icon from './Icon'
import { stack } from '../data/content'
import Reveal from './Reveal'
import { useMediaQuery } from '../hooks/useMediaQuery'
import styles from './Stack.module.css'

export default function Stack() {
  const phone = useMediaQuery('(max-width: 639px)')

  if (phone) {
    return (
      <section className={styles.section}>
        <p className="section-label">Product stack</p>
        <div className={styles.folds}>
          {stack.map((s) => (
            <details key={s.title} className={styles.fold}>
              <summary className={styles.foldTitle}>
                <Icon name={s.icon} className={styles.foldIcon} />
                {s.title}
              </summary>
              <ul className={styles.list}>
                {s.items.map(item => (
                  <li key={item} className={styles.item}>
                    <Icon name="check" />{item}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className={styles.section}>
      <Reveal><p className="section-label">Product stack</p></Reveal>
      <Reveal as="div" stagger className={styles.grid}>
        {stack.map((s, i) => (
          <div key={s.title} className={styles.card} style={{ '--i': i }}>
            <Icon name={s.icon} className={styles.icon} />
            <p className={styles.title}>{s.title}</p>
            <ul className={styles.list}>
              {s.items.map(item => (
                <li key={item} className={styles.item}>
                  <Icon name="check" />{item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
