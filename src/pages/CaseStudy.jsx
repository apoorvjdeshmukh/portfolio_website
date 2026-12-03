import Icon from '../components/Icon'
import { useParams, Navigate, Link } from 'react-router-dom'
import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { caseStudies, projects } from '../data/content'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import Lightbox from '../components/Lightbox'
import RagDiagram from '../components/RagDiagram'
import NexusEcosystemDiagram from '../components/diagrams/NexusEcosystemDiagram'
import NexusDriverDiagram from '../components/diagrams/NexusDriverDiagram'
import FintechMpDiagram from '../components/diagrams/FintechMpDiagram'
import UnionPlatformDiagram from '../components/diagrams/UnionPlatformDiagram'
import SnugFlowDiagram from '../components/diagrams/SnugFlowDiagram'
import PaymentReconFlowDiagram from '../components/diagrams/PaymentReconFlowDiagram'
import DarijaFlowDiagram from '../components/diagrams/DarijaFlowDiagram'
import Contact from '../components/Contact'
import Reveal from '../components/Reveal'
import CaseSections, { CaseContents } from '../components/CaseSections'
import { track } from '../analytics'
import styles from './CaseStudy.module.css'

const diagrams = {
  'rag': RagDiagram,
  'logixa': NexusEcosystemDiagram,
  'logixa-drivers': NexusDriverDiagram,
  'fintech-mp': FintechMpDiagram,
  'union-platform': UnionPlatformDiagram,
  'snug': SnugFlowDiagram,
  'payment-recon': PaymentReconFlowDiagram,
  'darija': DarijaFlowDiagram,
}

const WORDS_PER_MINUTE = 230
const LONG_CASE_STUDY_WORDS = 600

const countWords = (text) => text.split(/\s+/).filter(Boolean).length

function RelatedProjects({ current }) {
  const entry = projects.find(p => p.id === current)
  const related = (entry?.related || []).map(id => projects.find(p => p.id === id)).filter(Boolean)
  return (
    <Reveal as="div" stagger className={styles.nextGrid}>
      {related.map((p, i) => (
        <Link
          to={`/projects/${p.id}`}
          key={p.id}
          className={styles.nextCard}
          style={{ '--i': i }}
          onClick={() => track('case_study_open', { project: p.id, source: 'related' })}
        >
          <img src={p.thumb} alt="" className={styles.nextThumb} width="640" height="400" loading="lazy" />
          <span className={`${styles.company} ${styles[p.companyType]}`}>{p.company}</span>
          <p className={styles.nextTitle}>{p.title}</p>
          <span className={styles.nextLink}>
            Read case study <Icon name="arrow-right" />
          </span>
        </Link>
      ))}
    </Reveal>
  )
}

export default function CaseStudy() {
  const { id } = useParams()
  const cs = caseStudies[id]
  const [zoomed, setZoomed] = useState(null)
  // Section numbers the reader has opened, kept per case study
  const [opened, setOpened] = useState({ id, set: new Set() })
  const openedSet = opened.id === id ? opened.set : new Set()

  const toggleSection = (i, force) => {
    const next = new Set(openedSet)
    if (force ?? !next.has(i)) next.add(i)
    else next.delete(i)
    setOpened({ id, set: next })
  }

  if (!cs) return <Navigate to="/" replace />

  const pageUrl = `https://apoorvdeshmukh.netlify.app/projects/${id}`
  const project = projects.find(p => p.id === id)
  const sectionWords = cs.sections.reduce((n, sec) => n + countWords(sec.content), 0)
  const readingMinutes = Math.max(1, Math.round((sectionWords + countWords(cs.tldr)) / WORDS_PER_MINUTE))
  const isLong = sectionWords > LONG_CASE_STUDY_WORDS
  const hasScreenshots = Boolean(cs.screenshots?.length)

  return (
    <div className={styles.page}>
      <Helmet>
        <title>{cs.title} — Apoorv Deshmukh</title>
        <meta name="description" content={cs.tldr} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={`${cs.title} — Apoorv Deshmukh`} />
        <meta property="og:description" content={cs.tldr} />
        <meta property="og:url" content={pageUrl} />
        <meta name="twitter:title" content={`${cs.title} — Apoorv Deshmukh`} />
        <meta name="twitter:description" content={cs.tldr} />
      </Helmet>
      <div className={styles.container}>
        <Nav />
        <main>
          <Link to="/#work" className={styles.allWork}>← All work</Link>
          <Reveal>
            <div className={styles.header}>
              <div className={styles.headerMeta}>
                <span className={`${styles.company} ${styles[cs.companyType]}`}>{cs.company}</span>
                <span className={styles.dot}>·</span>
                <span className={styles.platform}>{cs.platform}</span>
              </div>
              <div className={styles.titleRow}>
                <h1 className={styles.title}>{cs.title}</h1>
                {cs.externalCaseStudy && (
                  <a href={cs.externalCaseStudy.url} target="_blank" rel="noopener noreferrer" className={styles.externalChip}>
                    <Icon name="world" />
                    {cs.externalCaseStudy.label}
                    <Icon name="arrow-up-right" />
                  </a>
                )}
                {cs.links && cs.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={styles.externalChip}>
                    <Icon name={l.icon || 'world'} />
                    {l.label}
                    <Icon name="arrow-up-right" />
                  </a>
                ))}
              </div>
              <div className={styles.metaRow}>
                <span><Icon name="user" /> {cs.role}</span>
                <span><Icon name="calendar" /> {cs.timeline}</span>
                <span><Icon name="notes" /> About {readingMinutes} min read</span>
              </div>
              <div className={styles.tags}>
                {cs.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
              </div>
            </div>
          </Reveal>

          {!hasScreenshots && project && (
            <Reveal>
              <img src={project.thumb} alt={project.thumbAlt} className={styles.cover} width="640" height="400" />
            </Reveal>
          )}

          <Reveal>
            <div className={styles.tldr}>
              <p className={styles.tldrLabel}>TL;DR</p>
              <p className={styles.tldrText}>{cs.tldr}</p>
            </div>
          </Reveal>

          <Reveal as="div" stagger className={styles.metricsGrid}>
            {cs.metrics.map((m, i) => (
              <div key={i} className={styles.metricCard} style={{ '--i': i }}>
                <p className={styles.metricValue}>{m.value}</p>
                <p className={styles.metricLabel}>{m.label}</p>
              </div>
            ))}
          </Reveal>

          <CaseContents sections={cs.sections} onJump={(i) => toggleSection(i, true)} />

          {cs.diagram && diagrams[cs.diagram] && (
            <Reveal>
              <div className={styles.diagSection}>
                <p className={styles.sectionLabel}>{cs.diagramLabel || 'How it works'}</p>
                {(() => { const Diagram = diagrams[cs.diagram]; return <Diagram /> })()}
              </div>
            </Reveal>
          )}

          {cs.screenshots && cs.screenshots.length > 0 && (
            <Reveal as="div" stagger threshold={0.01} className={styles.mediaGrid}>
              {cs.screenshots.map((s, i) => (
                cs.lightbox ? (
                  <button key={s.src} type="button" onClick={() => setZoomed(i)} className={styles.screenshotBtn} style={{ '--i': i }} aria-label={`Enlarge: ${s.alt}`}>
                    <img src={s.src} alt="" loading="lazy" className={styles.screenshot} />
                  </button>
                ) : (
                  <img key={s.src} src={s.src} alt={s.alt} loading="lazy" className={styles.screenshot} style={{ '--i': i }} />
                )
              ))}
            </Reveal>
          )}

          {cs.lightbox && zoomed !== null && (
            <Lightbox images={cs.screenshots} index={zoomed} onClose={() => setZoomed(null)} onMove={setZoomed} />
          )}
          {cs.video && (
            <Reveal>
              <div className={styles.videoSection}>
                <p className={styles.sectionLabel}>{cs.video.label || 'Demo'}</p>
                <div className={styles.videoWrap}>
                  <iframe
                    src={`https://www.youtube.com/embed/${cs.video.youtubeId}`}
                    title={cs.video.title || cs.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            </Reveal>
          )}

          <CaseSections
            sections={cs.sections}
            collapsible={isLong}
            opened={openedSet}
            onToggle={toggleSection}
          />

          <Reveal>
            <div className={styles.bigWin}>
              <div className={styles.bigWinIcon}>
                <Icon name="trophy" />
              </div>
              <div>
                <p className={styles.bigWinLabel}>The big win</p>
                <p className={styles.bigWinText}>{cs.bigWin}</p>
              </div>
            </div>
          </Reveal>

          <div style={{ marginBottom: '2.5rem' }}>
            <Reveal><p className={styles.sectionLabel} style={{ marginBottom: '1rem' }}>Related projects</p></Reveal>
            <RelatedProjects current={id} />
          </div>

          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
