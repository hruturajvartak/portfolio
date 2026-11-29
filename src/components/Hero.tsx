import { companies, heroMetrics, profile } from '../data/content'
import { ArrowRight, LinkedIn } from './icons'

interface HeroProps {
  onContactClick: () => void
}

export default function Hero({ onContactClick }: HeroProps) {
  return (
    <header id="top" className="hero">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__copy">
            <h1 className="hero__name">
              Hruturaj <em>(Raj)</em> Vartak
            </h1>
            <p className="hero__role">{profile.title}</p>
            <p className="hero__specializations">
              {profile.specializations.map((s, i) => (
                <span key={s}>
                  {i > 0 && <span className="hero__sep" aria-hidden>/</span>}
                  {s}
                </span>
              ))}
            </p>
            <p className="hero__tagline">{profile.summary}</p>
            <div className="hero__ctas">
              <a className="btn btn--primary" href="#case-studies">
                View case studies <ArrowRight />
              </a>
              <button className="btn btn--ghost" onClick={onContactClick}>
                Get in touch
              </button>
              <a
                className="btn btn--ghost"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <LinkedIn /> LinkedIn
              </a>
            </div>
          </div>

          <div className="hero__photo">
            <img src={profile.photo} alt={`Portrait of ${profile.fullName}`} width={860} height={1007} />
          </div>
        </div>

        <dl className="hero__metrics">
          {heroMetrics.map((m) => (
            <div key={m.label} className="hero__metric">
              <dt>{m.value}</dt>
              <dd>{m.label}</dd>
            </div>
          ))}
        </dl>

        <div className="companies">
          <p className="companies__label">Engineering experience at</p>
          <ul className="companies__list">
            {companies.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
