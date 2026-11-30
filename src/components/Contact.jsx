import Icon from './Icon'
import { personal } from '../data/content'
import CopyEmail from './CopyEmail'
import Reveal from './Reveal'
import ResumeRequest from './ResumeRequest'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section className={styles.section} data-act="4" id="contact">
      <div className={styles.inner}>
        <Reveal><ResumeRequest /></Reveal>
        <Reveal>
          <div className={styles.card}>
            <p className={styles.label}>Let's build something</p>
            <h2 className={styles.heading}>
              Have a product challenge?<br />I'd love to hear it.
            </h2>
            <p className={styles.sub}>
              Open to PM &amp; Senior PM roles and consulting engagements — particularly AI-native products, 0-to-1 builds, and regulated environments: fintech, healthcare, and logistics.
            </p>
            <div className={styles.cta}>
              <a href={`mailto:${personal.email}`} className={styles.btnPrimary}>
                <Icon name="mail" /> Email me
              </a>
              <CopyEmail className={styles.btnGhost}>Copy email</CopyEmail>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnGhost}
              >
                <Icon name="brand-linkedin" /> LinkedIn
              </a>
            </div>
            <p className={styles.address}>{personal.email}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
