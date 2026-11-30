import styles from './Wayfinding.module.css'

const ACTS = [
  { n: '01', label: 'Intro' },
  { n: '02', label: 'Numbers' },
  { n: '03', label: 'Work' },
  { n: '04', label: 'Experience' },
  { n: '05', label: 'Contact' },
]

export default function Wayfinding({ activeIndex, mobile, progress, goToSection }) {
  if (mobile) {
    // Each tab covers one or more page sections.
    const tabs = [
      { label: 'Top', target: 0, covers: [0, 1] },
      { label: 'Work', target: 2, covers: [2] },
      { label: 'Experience', target: 3, covers: [3] },
      { label: 'Contact', target: 4, covers: [4] },
    ]
    return (
      <nav className={styles.mpill} aria-label="Page sections">
        {tabs.map((tab) => {
          const on = tab.covers.includes(activeIndex)
          return (
            <button
              key={tab.label}
              type="button"
              aria-current={on ? 'true' : undefined}
              className={on ? styles.mtabActive : styles.mtab}
              onClick={() => goToSection(tab.target)}
            >
              {tab.label}
            </button>
          )
        })}
      </nav>
    )
  }

  return (
    <aside className={styles.spine}>
      <div className={styles.track}>
        <div className={styles.fill} style={{ height: `${progress * 100}%` }} />
        {ACTS.map((a, i) => {
          const on = i === activeIndex
          return (
            <button
              key={a.n}
              type="button"
              data-proj
              className={styles.node}
              onClick={() => goToSection(i)}
            >
              <span className={on ? styles.labelOn : styles.label}>{a.n} · {a.label}</span>
              <span className={on ? styles.dotOn : styles.dot} />
            </button>
          )
        })}
      </div>
    </aside>
  )
}
