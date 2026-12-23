import { useInView } from '../hooks/useInView'
import { scrollToSection } from '../scroll'

export function Reveal({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function Section({ id, eyebrow, title, lead, children }) {
  return (
    <section id={id} className="section" tabIndex={-1}>
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          {lead && <p className="lead">{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export function SectionLink({ to, className, children, onClick }) {
  return (
    <a href={`#${to}`} className={className} onClick={(e) => { e.preventDefault(); onClick?.(); scrollToSection(to) }}>
      {children}
    </a>
  )
}

export function ExternalLink({ href, className, children }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>
}

export function CopyButton({ text, state, setState }) {
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setState('Copied') }
    catch { setState('Select the address to copy') }
    setTimeout(() => setState('Copy'), 2000)
  }
  return <button type="button" className="chip-btn" onClick={copy}>{state}</button>
}
