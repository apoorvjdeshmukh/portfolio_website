import Icon from './Icon'
import Reveal from './Reveal'
import { personal } from '../data/content'
import styles from './ResumeRequest.module.css'

const requestLink = `mailto:${personal.email}?subject=${encodeURIComponent('Resume request')}`

export default function ResumeRequest() {
  return (
    <Reveal as="div" className={styles.card}>
      <div className={styles.left}>
        <div className={styles.icon}>
          <Icon name="mail" />
        </div>
        <div>
          <p className={styles.title}>Need my updated resume?</p>
          <p className={styles.sub}>Reach out to me and I'll send you the latest version.</p>
        </div>
      </div>
      <div className={styles.actions}>
        <a href={requestLink} className={styles.btn}>
          <Icon name="send" /> Request my resume
        </a>
      </div>
    </Reveal>
  )
}
