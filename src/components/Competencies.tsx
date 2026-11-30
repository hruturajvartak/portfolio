import { coreAreas, standards, tools } from '../data/content'
import SectionHead from './SectionHead'
import Reveal from './Reveal'

export default function Competencies() {
  return (
    <section id="competencies" className="section">
      <div className="container">
        <SectionHead eyebrow="Skills" title={<>Skills and <em>tools</em></>} />
        <Reveal className="toolsets toolsets--three">
          <div>
            <h3 className="skills__h">Core areas</h3>
            <div className="chip-list">
              {coreAreas.map((c) => (
                <span key={c} className="chip">
                  {c}
                </span>
              ))}
            </div>
          </div>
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
            <h3 className="skills__h">Standards</h3>
            <div className="chip-list">
              {standards.map((s) => (
                <span key={s} className="chip chip--tech">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
