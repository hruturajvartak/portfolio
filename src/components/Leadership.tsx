import { leadershipPractices } from '../data/content'
import SectionHead from './SectionHead'
import Reveal from './Reveal'

export default function Leadership() {
  return (
    <section id="leadership" className="section section--alt">
      <div className="container">
        <SectionHead
          eyebrow="Leadership"
          title={<>Engineering leadership and <em>operating practices</em></>}
          lead="How the engineering work was organized, governed and delivered."
        />
        <div className="practices">
          {leadershipPractices.map((p, i) => (
            <Reveal key={p.title} className="practice">
              <span className="practice__num" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="practice__title">{p.title}</h3>
              <ul className="dash-list">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
