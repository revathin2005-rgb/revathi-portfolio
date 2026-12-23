import { skillGroups } from '../data/profile'
import { SkillIcon } from './Icons'
import { Reveal, Section } from './ui'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="My toolkit" lead="The technologies I work with.">
      {skillGroups.map((g) => (
        <div key={g.title} className="skill-group">
          <h3>{g.title}</h3>
          <ul className="skills">
            {g.skills.map((s, i) => (
              <li key={s}>
                <Reveal delay={i * 70}>
                  <div className="card hover skill"><span className="skill-icon"><SkillIcon name={s} /></span>{s}</div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  )
}
