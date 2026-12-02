import styles from './Wayfinding.module.css'

const ACTS = [
  { n: '01', label: 'Intro' },
  { n: '02', label: 'Numbers' },
  { n: '03', label: 'Work' },
  { n: '04', label: 'Experience' },
  { n: '05', label: 'Contact' },
]

export default function Wayfinding({ activeIndex, mobile, progress, goToSection }) {
  // Phones use the icon dock in the Nav instead.
  if (mobile) return null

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
