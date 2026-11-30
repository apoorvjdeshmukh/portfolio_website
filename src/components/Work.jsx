import { Link } from 'react-router-dom'
import Icon from './Icon'
import { projects, projectFilters, typeFilters, caseStudies } from '../data/content'
import { useSessionState } from '../hooks/useSessionState'
import { track } from '../analytics'
import Reveal from './Reveal'
import styles from './Work.module.css'

const items = projects.map((p) => ({ ...p, ...caseStudies[p.id] }))

const chipClass = { nurd: styles.chipNurd, agile: styles.chipAgile, eze: styles.chipEze, personal: styles.chipPersonal }

function Chip({ item }) {
  return <span className={`${styles.chip} ${chipClass[item.companyType]}`}>{item.company}</span>
}

const isPersonal = (item) => item.companyType === 'personal'
const personalCount = items.filter(isPersonal).length

function matches(item, filter) {
  if (filter === 'All') return true
  if (filter === 'Professional work') return !isPersonal(item)
  if (filter === 'Personal projects') return isPersonal(item)
  return item.domains.includes(filter)
}

// Counts in the heading come from the project list, so they stay right as projects are added
const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
const inWords = (n) => NUMBER_WORDS[n] ?? String(n)
const capitalize = (word) => word.charAt(0).toUpperCase() + word.slice(1)

// Outbound links shown beside the CTA (Pitch's demo videos and Payment Recon's demo stay on their case study pages)
function externalLinks(item) {
  const out = []
  if (item.externalCaseStudy) out.push(item.externalCaseStudy)
  if (item.id !== 'pitch' && item.id !== 'payment-recon') {
    for (const l of item.links || []) out.push({ label: l.label.startsWith('logixa.io') ? 'Website' : l.label, url: l.url })
  }
  return out
}

function DetailBody({ item, compact = false }) {
  const externals = externalLinks(item)
  return (
    <>
      <div className={styles.metaRow}>
        {!compact && <Chip item={item} />}
        <span className={styles.timeline}>{item.timeline}</span>
        <span className={styles.metaDot}>·</span>
        <span className={styles.platform}>{item.platform}</span>
      </div>
      {!compact && <h3 className={styles.title}>{item.title}</h3>}
      <img src={item.thumb} alt={item.thumbAlt} className={styles.banner} width="640" height="400" loading="lazy" />
      <p className={styles.bigWin}>{item.bigWin}</p>
      <div className={styles.metricsGrid}>
        {item.metrics.map((m, i) => (
          <div key={i}>
            <p className={styles.metricValue}>{m.value}</p>
            <p className={styles.metricLabel}>{m.label}</p>
          </div>
        ))}
      </div>
      <div className={styles.tags}>
        {item.tags.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
      </div>
      <div className={styles.footerRow}>
        <Link
          to={`/projects/${item.id}`}
          className={externals.length ? styles.cta : styles.ctaFull}
          onClick={() => track('case_study_open', { project: item.id, source: 'work_detail' })}
        >
          Read case study <Icon name="arrow-right" />
        </Link>
        {externals.map((e) => (
          <a key={e.url} href={e.url} target="_blank" rel="noopener noreferrer" className={styles.pill}>
            {e.label} <Icon name="arrow-up-right" />
          </a>
        ))}
      </div>
    </>
  )
}

export default function Work() {
  const [filter, setFilter] = useSessionState('work.filter', 'All')
  const [selectedId, setSelectedId] = useSessionState('work.selected', items[0].id)
  const [openId, setOpenId] = useSessionState('work.open', items[0].id)

  const visible = items.filter((item) => matches(item, filter))
  const activeId = visible.some((item) => item.id === selectedId) ? selectedId : visible[0]?.id

  const pickFilter = (next) => {
    setFilter(next)
    const first = items.find((item) => matches(item, next))
    if (first) {
      setSelectedId(first.id)
      setOpenId(first.id)
    }
  }

  return (
    <section className={styles.section} data-act="2" id="work">
      <div aria-hidden="true" className={styles.glow} />
      <div className={styles.inner}>
        <Reveal><p className={styles.label}>Work and personal projects</p></Reveal>
        <Reveal>
          <h2 className={styles.heading}>
            {capitalize(inWords(items.length))} 0-to-1 products: {inWords(items.length - personalCount)} from my professional work, {inWords(personalCount)} personal projects.
          </h2>
        </Reveal>
        <Reveal>
          <p className={styles.subheading}>
            Professional work shipped under real constraints: regulation, multiple languages and legacy chaos. Personal projects are ones I built myself, and each is tagged.
          </p>
        </Reveal>

        <div className={styles.filters} role="group" aria-label="Filter projects">
          {[...projectFilters, null, ...typeFilters].map((f) => f === null ? (
            <span key="divider" className={styles.filterDivider} aria-hidden="true" />
          ) : (
            <button
              key={f}
              type="button"
              aria-pressed={f === filter}
              className={f === filter ? styles.filterActive : styles.filter}
              onClick={() => pickFilter(f)}
            >
              {f}
            </button>
          ))}
          <span className={styles.filterCount} role="status">{visible.length} of {items.length} projects</span>
        </div>

        {/* Desktop: index list + detail panel */}
        <div className={styles.desktopLayout}>
          <div className={styles.indexList}>
            {visible.map((item, i) => {
              const on = item.id === activeId
              return (
                <div key={item.id} data-proj className={on ? styles.rowActive : styles.row}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    onFocus={() => setSelectedId(item.id)}
                    aria-pressed={on}
                    className={styles.rowBtn}
                  >
                    <span className={on ? styles.numActive : styles.num}>{String(i + 1).padStart(2, '0')}</span>
                    <img src={item.thumb} alt="" className={styles.thumb} width="640" height="400" />
                    <span>
                      <span className={on ? styles.rowTitleActive : styles.rowTitle}>{item.title}</span>
                      <span className={styles.rowTag}><Chip item={item} /></span>
                    </span>
                  </button>
                  <Link
                    to={`/projects/${item.id}`}
                    className={on ? styles.rowGoActive : styles.rowGo}
                    aria-label={`Read ${item.title} case study`}
                    onClick={() => { setSelectedId(item.id); track('case_study_open', { project: item.id, source: 'work_list' }) }}
                  >
                    <Icon name="arrow-right" />
                  </Link>
                </div>
              )
            })}
          </div>
          <div className={styles.detailWrapper}>
            {visible.map((item) => (
              <div
                key={item.id}
                aria-hidden={item.id !== activeId}
                className={item.id === activeId ? styles.detail : styles.detailHidden}
              >
                <DetailBody item={item} />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: accordion, all projects visible */}
        <div className={styles.accordion}>
          {visible.map((item, i) => {
            const on = item.id === openId
            return (
              <div key={item.id} data-proj className={on ? styles.accItemOpen : styles.accItem}>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpenId(on ? null : item.id)}
                  className={styles.accHead}
                >
                  <span className={on ? styles.numActive : styles.num}>{String(i + 1).padStart(2, '0')}</span>
                  <img src={item.thumb} alt="" className={styles.thumb} width="640" height="400" />
                  <span className={styles.accText}>
                    <span className={styles.accTitle}>{item.title}</span>
                    <span className={styles.rowTag}><Chip item={item} /></span>
                  </span>
                  <span className={styles.accSign} aria-hidden="true">{on ? '−' : '+'}</span>
                </button>
                {on && (
                  <div className={styles.accBody}>
                    <DetailBody item={item} compact />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
