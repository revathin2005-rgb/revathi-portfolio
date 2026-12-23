import { about } from '../data/profile'
import { Reveal, Section } from './ui'

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title="Learning by building">
      <div className="about">
        <Reveal className="card about-text">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
        <div className="about-list">
          {about.highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 100}>
              <article className="card hover highlight">
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
