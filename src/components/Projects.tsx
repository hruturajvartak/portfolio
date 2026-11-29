import { additionalProjects } from '../data/content'
import SectionHead from './SectionHead'
import Reveal from './Reveal'

export default function Projects() {
  return (
    <section id="innovation" className="section section--alt">
      <div className="container">
        <SectionHead
          eyebrow="Innovation"
          title={<>Additional technical <em>projects</em></>}
          lead="Further work across digital engineering, human factors and structural optimization."
        />
        <div className="mini-projects">
          {additionalProjects.map((p) => (
            <Reveal key={p.title} className="mini-project">
              {p.image && (
                <a
                  className="mini-project__media"
                  href={p.image.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open full-size image: ${p.image.alt}`}
                >
                  <img src={p.image.src} alt={p.image.alt} loading="lazy" />
                </a>
              )}
              <div className="mini-project__body">
                <h3 className="mini-project__title">{p.title}</h3>
                <p className="mini-project__summary">{p.summary}</p>
                <ul className="dash-list">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="chip-list">
                  {p.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
