import Icon from './Icon'
import { personal } from '../data/content'
import CopyEmail from './CopyEmail'
import styles from './EmailTile.module.css'

// One button-shaped tile with two actions: open the email app, or copy the address.
export default function EmailTile({ large = false }) {
  return (
    <div className={large ? styles.large : styles.tile}>
      <a href={`mailto:${personal.email}`} className={styles.send}>
        <Icon name="mail" /> Email me
      </a>
      <CopyEmail className={styles.copy} aria-label="Copy email address" title="Copy email address">
        <Icon name="copy" />
      </CopyEmail>
    </div>
  )
}
