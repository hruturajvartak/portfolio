import { competencies, standards, tools } from '../data/content'
import SectionHead from './SectionHead'
import Reveal from './Reveal'

export default function Competencies() {
  return (
    <section id="competencies" className="section">
      <div className="container">
        <SectionHead eyebrow="Competencies" title={<>Technical and leadership <em>competencies</em></>} />
        <div className="competencies">
          {competencies.map((c) => (
            <Reveal key={c.group} className="competency">
              <h3 className="competency__title">{c.group}</h3>
              <ul className="dash-list">
                {c.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <div className="toolsets">
          <div>
            <h3 className="skills__h">Engineering software and tools</h3>
            <div className="chip-list">
              {tools.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="skills__h">Standards and compliance</h3>
            <div className="chip-list">
              {standards.map((s) => (
                <span key={s} className="chip chip--tech">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
