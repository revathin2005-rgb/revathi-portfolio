import { education } from '../data/profile'
import { Reveal, Section } from './ui'

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="My academic path">
      <ol className="timeline">
        {education.map((e, i) => (
          <li key={e.degree} className={e.current ? 'current' : ''}>
            <Reveal delay={i * 120}>
              <article className="card hover">
                <span className="badge">{e.badge}</span>
                <h3>{e.degree}</h3>
                <p>{e.school}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
