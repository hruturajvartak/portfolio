import { useEffect, useState } from 'react'
import { caseStudies, caseStudiesLead, caseStudiesNote, type Block, type CaseStudy, type Section } from '../data/caseStudies'
import SectionHead from './SectionHead'
import { ArrowRight } from './icons'

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <p className="case__p">{block.text}</p>
    case 'ul':
      return (
        <ul className="dash-list">
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      )
    case 'defs':
      return (
        <dl className="case__defs">
          {block.items.map((d) => (
            <div key={d.term}>
              <dt>{d.term}</dt>
              <dd>{d.text}</dd>
            </div>
          ))}
        </dl>
      )
    case 'formula':
      return <p className="case__formula">{block.text}</p>
    case 'table':
      return (
        <div className="case__table-wrap">
          <table className="case__table">
            <thead>
              <tr>
                <th scope="col">{block.head[0]}</th>
                <th scope="col">{block.head[1]}</th>
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'figures':
      return (
        <div className="case__figures">
          {block.items.map((f) => (
            <figure key={f.src}>
              <a href={f.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${f.alt}`}>
                <img src={f.src} alt={f.alt} loading="lazy" />
              </a>
              {f.caption && <figcaption>{f.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )
  }
}

function SectionView({ section }: { section: Section }) {
  return (
    <div className="case__section">
      <h4 className="case__h">{section.heading}</h4>
      {section.blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </div>
  )
}

function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  const [open, setOpen] = useState(false)
  const bodyId = `${study.id}-details`

  // Links like #loading-auger-failure (from the Experience section) open the study
  useEffect(() => {
    const openIfTargeted = () => {
      if (window.location.hash === `#${study.id}`) setOpen(true)
    }
    openIfTargeted()
    window.addEventListener('hashchange', openIfTargeted)
    return () => window.removeEventListener('hashchange', openIfTargeted)
  }, [study.id])

  return (
    <article id={study.id} className={`case ${open ? 'is-open' : ''}`}>
      <header className="case__header">
        <p className="case__kicker">Case study {String(index + 1).padStart(2, '0')}</p>
        <h3 className="case__title">{study.title}</h3>
        {study.subtitle && <p className="case__subtitle">{study.subtitle}</p>}
        <div className="chip-list">
          {study.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      </header>

      <div className="case__highlights">
        {study.highlights.map((h) => (
          <div key={h.label} className="case__highlight">
            <span className="case__highlight-value">{h.value}</span>
            <span className="case__highlight-label">{h.label}</span>
          </div>
        ))}
      </div>

      <div className="case__body">
        <SectionView section={study.intro} />

        <div id={bodyId} className="case__details" hidden={!open}>
          {study.sections.map((s) => (
            <SectionView key={s.heading} section={s} />
          ))}
          <blockquote className="case__takeaway">
            <p className="case__takeaway-label">Engineering takeaway</p>
            <p>{study.takeaway}</p>
          </blockquote>
        </div>

        <button
          className="btn btn--ghost case__toggle"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => {
            setOpen((o) => !o)
            if (open) document.getElementById(study.id)?.scrollIntoView({ block: 'start' })
          }}
        >
          {open ? 'Show less' : 'Read the full case study'}
          {!open && <ArrowRight />}
        </button>
      </div>
    </article>
  )
}

// Display order: architecture and leadership, field reliability, validation
const order = ['reduced-tail-swing-excavator', 'loading-auger-failure', 'zero-tail-swing-excavator']
const ordered = order
  .map((id) => caseStudies.find((c) => c.id === id))
  .filter((c): c is CaseStudy => Boolean(c))

export default function CaseStudies() {
  return (
    <section id="case-studies" className="section section--alt">
      <div className="container">
        <SectionHead
          eyebrow="Case studies"
          title={<>Featured engineering <em>case studies</em></>}
          lead={caseStudiesLead}
        />
        <p className="cases__note">{caseStudiesNote}</p>
        <div className="cases">
          {ordered.map((s, i) => (
            <CaseStudyCard key={s.id} study={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
