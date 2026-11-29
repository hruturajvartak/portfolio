import { Fragment } from 'react'
import { experience, experienceIntro, type Role } from '../data/content'
import SectionHead from './SectionHead'
import Reveal from './Reveal'
import { ArrowRight } from './icons'

function RoleView({ role, showDates }: { role: Role; showDates: boolean }) {
  return (
    <div className="role">
      <div className="role__head">
        <h4 className="role__title">{role.title}</h4>
        {showDates && <span className="role__dates">{role.dates}</span>}
      </div>

      <div className="role__body">
        {role.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}

        {role.outcomes && (
          <div className="outcomes">
            <p className="outcomes__title">Selected engineering and business outcomes</p>
            <dl className="outcomes__list">
              {role.outcomes.map((o) => (
                <div key={o.area}>
                  <dt>{o.area}</dt>
                  <dd>{o.outcome}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {role.afterOutcomes?.map((p) => (
          <p key={p}>{p}</p>
        ))}

        {role.explore && (
          <div className="explore">
            <span className="explore__label">Explore the engineering work</span>
            <ul>
              {role.explore.map((e) => (
                <li key={e.caseId}>
                  <a href={`#${e.caseId}`}>
                    {e.label} <ArrowRight size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <SectionHead eyebrow="Experience" title={<>Professional <em>experience</em></>} />

        <Reveal className="exp-intro">
          <h3 className="exp-intro__heading">{experienceIntro.heading}</h3>
          <div className="exp-intro__body">
            {experienceIntro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <div className="timeline">
          {experience.map((job) => {
            const multi = job.roles.length > 1
            return (
              <Reveal key={job.company} className="job">
                <div className="job__meta">
                  <span className="job__dates">
                    {job.dates.split(' – ').map((part, i, all) => (
                      <Fragment key={part}>
                        <span className="nowrap">
                          {part}
                          {i < all.length - 1 && ' –'}
                        </span>
                        {i < all.length - 1 && ' '}
                      </Fragment>
                    ))}
                  </span>
                  <span className="job__location">{job.location}</span>
                </div>
                <div>
                  <h3 className="job__company-name">{job.company}</h3>
                  {job.roles.map((role) => (
                    <RoleView key={role.title} role={role} showDates={multi} />
                  ))}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
