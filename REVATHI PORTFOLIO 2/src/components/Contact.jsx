import { useState } from 'react'
import { profile } from '../data/profile'
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import { CopyButton, ExternalLink, Reveal, Section } from './ui'

// Real delivery through FormSubmit (free, no account). The very first message
// sends an activation email to the address below; click the link once.
const ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`
const EMPTY = { name: '', email: '', subject: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a subject (at least 3 characters).'
  if (v.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.'
  return e
}

function Field({ id, label, values, errors, onChange, textarea, ...rest }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag id={id} name={id} value={values[id]} onChange={onChange} aria-invalid={!!errors[id]}
        aria-describedby={errors[id] ? `${id}-error` : undefined} {...rest} />
      {errors[id] && <span className="error" id={`${id}-error`}>{errors[id]}</span>}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle' })
  const [honey, setHoney] = useState('')
  const [copy, setCopy] = useState('Copy')

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next)
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: validate(next)[e.target.name] })
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return document.getElementById(first).focus()
    if (honey) return // spam bot filled the hidden field
    setStatus({ type: 'sending' })
    const abort = new AbortController()
    const timer = setTimeout(() => abort.abort(), 15000)
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, _subject: `Portfolio: ${values.subject}`, _template: 'table' }),
        signal: abort.signal,
      })
      const data = await res.json()
      // Success is shown only when the mail service confirms it.
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message)
      setValues(EMPTY)
      setStatus({ type: 'success' })
    } catch {
      setStatus({ type: 'error' })
    } finally {
      clearTimeout(timer)
    }
  }

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(`${values.message}\n\n${values.name} (${values.email})`)}`
  const fieldProps = { values, errors, onChange }

  return (
    <Section id="contact" eyebrow="Contact" title="Let's connect" lead="Have an internship, project or question in mind? Send me a message.">
      <div className="contact">
        <Reveal className="contact-list">
          <div className="card hover contact-item">
            <span className="contact-icon"><MailIcon /></span>
            <div><h3>Email</h3><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
            <CopyButton text={profile.email} state={copy} setState={setCopy} />
          </div>
          <ExternalLink href={profile.linkedin} className="card hover contact-item">
            <span className="contact-icon"><LinkedInIcon /></span>
            <div><h3>LinkedIn</h3><span>in/revathinagaiyan</span></div>
          </ExternalLink>
          <ExternalLink href={profile.github} className="card hover contact-item">
            <span className="contact-icon"><GitHubIcon /></span>
            <div><h3>GitHub</h3><span>revathin2005-rgb</span></div>
          </ExternalLink>
        </Reveal>
        <Reveal delay={120}>
          <form className="card form" onSubmit={onSubmit} noValidate>
            <div className="row">
              <Field id="name" label="Name" autoComplete="name" maxLength={80} {...fieldProps} />
              <Field id="email" label="Email" type="email" autoComplete="email" maxLength={120} {...fieldProps} />
            </div>
            <Field id="subject" label="Subject" maxLength={120} {...fieldProps} />
            <Field id="message" label="Message" textarea rows={5} maxLength={3000} {...fieldProps} />
            <input className="honey" tabIndex={-1} autoComplete="off" aria-hidden="true" value={honey} onChange={(e) => setHoney(e.target.value)} />
            <button className="btn btn-primary" disabled={status.type === 'sending'}>
              {status.type === 'sending' ? 'Sending…' : <>Send Message <ArrowIcon /></>}
            </button>
            <div role="status" aria-live="polite">
              {status.type === 'success' && <p className="alert ok">Message sent. Thank you, I will reply by email.</p>}
              {status.type === 'error' && (
                <p className="alert bad">Your message was not sent. Please try again, or <a href={mailto}>send it from your email app</a>.</p>
              )}
            </div>
            {import.meta.env.MODE === 'single' && <p className="note">Preview note: this preview blocks outside connections, so sending works only on the deployed site.</p>}
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
