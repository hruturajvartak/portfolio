import { professionalProfile } from '../data/content'
import SectionHead from './SectionHead'
import Reveal from './Reveal'

export default function Profile() {
  return (
    <section id="profile" className="section section--alt">
      <div className="container">
        <SectionHead eyebrow="Professional profile" title={<>About <em>Raj</em></>} />
        <Reveal className="profile">
          <h3 className="profile__heading">{professionalProfile.heading}</h3>
          <div className="profile__body">
            {professionalProfile.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
