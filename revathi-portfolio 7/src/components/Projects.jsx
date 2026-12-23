import { useEffect, useRef, useState } from 'react'
import { profile, projects } from '../data/profile'
import ProjectArt from './ProjectArt'
import { ExternalIcon, GitHubIcon } from './Icons'
import { ExternalLink, Reveal, Section } from './ui'

const Media = ({ p }) => (p.image ? <img src={p.image} alt={p.title} /> : <ProjectArt type={p.art} title={p.title} />)

const Links = ({ p }) => p.links.map((l) => (
  <ExternalLink key={l.url} href={l.url} className={`btn btn-sm ${l.label === 'GitHub' ? 'btn-ghost' : 'btn-primary'}`}>{l.label} <ExternalIcon /></ExternalLink>
))

const Tags = ({ p }) => p.tags?.length > 0 && (
  <ul className="tags" aria-label="Technologies and features">{p.tags.map((t) => <li key={t} className="badge">{t}</li>)}</ul>
)

function ProjectModal({ project, onClose }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.showModal() }, [])
  return (
    <dialog ref={ref} className="modal card" onClose={onClose} aria-labelledby="modal-title"
      onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="modal-body">
        <div className={`media art-${project.art}`}><Media p={project} /></div>
        <p className="eyebrow">{project.category}</p>
        <h3 id="modal-title">{project.title}</h3>
        <p>{project.description}</p>
        <Tags p={project} />
        {project.note && <p className="note">{project.note}</p>}
        {!project.links.length && <p className="note">No public demo link for this project yet.</p>}
        <div className="actions">
          <Links p={project} />
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => ref.current.close()}>Close</button>
        </div>
      </div>
    </dialog>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <Section id="projects" eyebrow="Projects" title="Featured work" lead="Applications and services I have built.">
      <div className="projects">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 120}>
            <article className="card hover project">
              <div className={`media art-${p.art}`}><Media p={p} /></div>
              <div className="project-body">
                <span className="badge">{p.category}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <Tags p={p} />
                {p.note && <p className="note">{p.note}</p>}
                <div className="actions">
                  <Links p={p} />
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSelected(p)}
                    aria-label={`View details of ${p.title}`}>View Details</button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="center">
        <ExternalLink href={profile.github} className="btn btn-ghost"><GitHubIcon /> Visit my GitHub</ExternalLink>
      </Reveal>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </Section>
  )
}
