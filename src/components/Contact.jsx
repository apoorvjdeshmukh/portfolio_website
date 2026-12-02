import Icon from './Icon'
import { personal } from '../data/content'
import EmailTile from './EmailTile'
import Reveal from './Reveal'
import styles from './Contact.module.css'

const resumeLink = `mailto:${personal.email}?subject=${encodeURIComponent('Resume request')}`

export default function Contact() {
  return (
    <section className={styles.section} data-act="4" id="contact">
      <div className={styles.inner}>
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
              <EmailTile large />
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnGhost}
              >
                <Icon name="brand-linkedin" /> LinkedIn
              </a>
            </div>
            <p className={styles.resume}>
              Looking for my resume?{' '}
              <a href={resumeLink}>Email me</a> and I'll send the latest version.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
