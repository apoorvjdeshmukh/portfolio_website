import { useState } from 'react'
import Icon from './Icon'
import { personal } from '../data/content'
import CopyEmail from './CopyEmail'
import EditorialHeadline from './EditorialHeadline'
import Reveal from './Reveal'
import styles from './Hero.module.css'

export default function Hero() {
  const [showPhoto, setShowPhoto] = useState(true)

  return (
    <section className={styles.hero} data-act="0" id="top">
      <div aria-hidden="true" className={styles.glow} />
      <div className={styles.heroText}>
        <Reveal className={styles.intro}>
          <div className={styles.available}>
            <span className={styles.dot} />
            {personal.availability}
          </div>
          <p className={styles.eyebrow}>{personal.title} · {personal.location}</p>
        </Reveal>

        <EditorialHeadline lines={[
          { text: personal.headline[0] },
          { text: personal.headline[1], accent: true },
        ]} />

        <Reveal className={styles.bioBlock}>
          <p className={styles.bio}>{personal.bio}</p>
        </Reveal>

        <Reveal as="div" stagger className={styles.tags}>
          {personal.tags.map((t, i) => (
            <span key={t} className={styles.tag} style={{ '--i': i }}>{t}</span>
          ))}
        </Reveal>

        <Reveal className={styles.ctaBlock}>
          <div className={styles.cta}>
            <a href={`mailto:${personal.email}`} className={styles.btnPrimary}>
              <Icon name="mail" /> Email me
            </a>
            <a href="#work" className={styles.btnGhost}>
              <Icon name="arrow-down" /> See my work
            </a>
          </div>
          <CopyEmail className={styles.btnText}>Copy email address</CopyEmail>
        </Reveal>
      </div>

      {showPhoto && (
        <Reveal>
          <div className={styles.photoWrapper}>
            <img
              src={personal.photo}
              alt={personal.name}
              className={styles.photo}
              onError={() => setShowPhoto(false)}
            />
          </div>
        </Reveal>
      )}
    </section>
  )
}
