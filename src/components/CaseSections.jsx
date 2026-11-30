import Reveal from './Reveal'
import { useMediaQuery } from '../hooks/useMediaQuery'
import styles from '../pages/CaseStudy.module.css'

// Sections longer than this start folded in long case studies.
const FOLD_OVER_WORDS = 150

const sectionId = (i) => `section-${i + 1}`

function renderInline(text) {
  return text.split(/(\*\*.+?\*\*)/g).map((chunk, i) => {
    if (chunk.startsWith('**') && chunk.endsWith('**')) {
      return <mark key={i} className={styles.highlight}>{chunk.slice(2, -2)}</mark>
    }
    return chunk
  })
}

function Block({ text }) {
  if (/^\d+\./.test(text)) {
    return (
      <ol className={styles.ol}>
        {text.split('\n').filter(Boolean).map((line, k) => (
          <li key={k}>{renderInline(line.replace(/^\d+\.\s*/, ''))}</li>
        ))}
      </ol>
    )
  }
  return <p>{renderInline(text)}</p>
}

export function CaseContents({ sections, onJump }) {
  const phone = useMediaQuery('(max-width: 639px)')

  const jump = (event, i) => {
    // Scroll without adding history entries, so Back still leaves the case study.
    event.preventDefault()
    onJump(i)
    requestAnimationFrame(() => {
      document.getElementById(sectionId(i))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <details key={String(phone)} className={styles.contents} open={!phone}>
      <summary>On this page · {sections.length} sections</summary>
      <ol>
        {sections.map((s, i) => (
          <li key={s.heading}>
            <a href={`#${sectionId(i)}`} onClick={(e) => jump(e, i)}>{s.heading}</a>
          </li>
        ))}
      </ol>
    </details>
  )
}

export default function CaseSections({ sections, collapsible, opened, onToggle }) {
  return (
    <div className={styles.sections}>
      {sections.map((s, i) => {
        const blocks = s.content.split('\n\n')
        // Keep a lead-in that ends with a colon together with what it introduces.
        const preview = blocks[0].trim().endsWith(':') ? 2 : 1
        const words = s.content.split(/\s+/).length
        const foldable = collapsible && words > FOLD_OVER_WORDS && blocks.length > preview
        const isOpen = !foldable || opened.has(i)
        return (
          <Reveal key={s.heading} as="div" className={styles.section} threshold={0.01}>
            <h2 id={sectionId(i)} className={styles.sectionHeading}>
              <span className={styles.sectionNum}>{String(i + 1).padStart(2, '0')}</span>
              {s.heading}
            </h2>
            <div className={styles.sectionBody}>
              {(isOpen ? blocks : blocks.slice(0, preview)).map((text, j) => <Block key={j} text={text} />)}
            </div>
            {foldable && (
              <button
                type="button"
                className={styles.fold}
                aria-expanded={isOpen}
                onClick={() => onToggle(i)}
              >
                {isOpen ? 'Show less' : 'Read the full section'}
              </button>
            )}
          </Reveal>
        )
      })}
    </div>
  )
}
