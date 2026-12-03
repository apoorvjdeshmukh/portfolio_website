import { useState } from 'react'
import Icon from './Icon'
import { experience, education, certifications } from '../data/content'
import Reveal from './Reveal'
import styles from './Experience.module.css'

const SHOWN_ON_PHONE = 2

export default function Experience() {
  const [showAll, setShowAll] = useState(false)
  const hiddenCount = experience.length - SHOWN_ON_PHONE

  return (
    <section className={styles.section} id="experience">
      <Reveal><p className="section-label">Experience</p></Reveal>
      <div className={styles.list}>
        {experience.map((e, i) => (
          <Reveal
            key={i}
            as="div"
            className={`${styles.item} ${i >= SHOWN_ON_PHONE && !showAll ? styles.earlier : ''}`}
            style={{ '--i': i }}
          >
            <p className={styles.period}>{e.period}</p>
            <div className={styles.content}>
              <p className={styles.role}>{e.role}</p>
              <p className={styles.company}>{e.company} · <span>{e.type}</span></p>
              <ul className={styles.bullets}>
                {e.bullets.map((b, j) => <li key={j} className={styles.bullet}>{b}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
      {hiddenCount > 0 && (
        <button type="button" className={styles.more} aria-expanded={showAll} onClick={() => setShowAll((v) => !v)}>
          {showAll ? 'Hide earlier roles' : `Show ${hiddenCount} earlier roles`}
        </button>
      )}
      <Reveal>
        <div className={styles.bottom}>
          <div>
            <p className="section-label">Education</p>
            {education.map(e => (
              <div key={e.degree} className={styles.eduItem}>
                <p className={styles.eduDegree}>{e.degree}</p>
                <p className={styles.eduSchool}>{e.school} · {e.year}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="section-label">Certifications</p>
            <ul className={styles.certList}>
              {certifications.map(c => (
                <li key={c.name} className={styles.certItem}>
                  <Icon name="certificate" />
                  <span>
                    {c.name}
                    {c.url && (
                      <>
                        {' '}
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.verify}
                          aria-label={`Verify ${c.name} (opens in a new tab)`}
                        >
                          Verify <Icon name="arrow-up-right" />
                        </a>
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
