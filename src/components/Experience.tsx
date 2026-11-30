import { Fragment } from 'react'
import { experience, profile } from '../data/content'
import SectionHead from './SectionHead'
import Reveal from './Reveal'
import { ArrowRight, ArrowUpRight } from './icons'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead
          eyebrow="Experience"
          title={<>Career <em>timeline</em></>}
          lead={
            <>
              Role-by-role detail is on{' '}
              <a className="inline-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight size={15} />
              </a>
            </>
          }
        />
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
                    <div key={role.title} className="role">
                      <div className="role__head">
                        <h4 className="role__title">{role.title}</h4>
                        {multi && <span className="role__dates">{role.dates}</span>}
                      </div>
                      <p className="role__summary">{role.summary}</p>
                      {role.explore && (
                        <ul className="explore">
                          {role.explore.map((e) => (
                            <li key={e.caseId}>
                              <a href={`#${e.caseId}`}>
                                {e.label} <ArrowRight size={16} />
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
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
