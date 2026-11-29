import { certifications, education } from '../data/content'
import SectionHead from './SectionHead'
import Reveal from './Reveal'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHead eyebrow="Education" title={<>Education and <em>certifications</em></>} />
        <Reveal className="credentials">
          {education.map((e) => (
            <div key={e.degree} className="credential">
              <span className="credential__kind">Degree</span>
              <strong>{e.degree}</strong>
              <span>{e.school}</span>
            </div>
          ))}
          {certifications.map((c) => (
            <div key={c.name} className="credential">
              <span className="credential__kind">Certification</span>
              <strong>{c.name}</strong>
              <span>{c.org}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
