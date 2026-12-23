import { education, profile, skillGroups } from '../data/profile'
import { resumeUrl } from '../data/assets'
import { DownloadIcon, ExternalIcon, MailIcon } from './Icons'
import { ExternalLink, Reveal, Section } from './ui'

export default function Resume() {
  return (
    <Section id="resume" eyebrow="Resume" title="Resume" lead="A quick summary of my background.">
      <Reveal className="card resume">
        {resumeUrl ? (
          <object className="pdf" data={`${resumeUrl}#view=FitH`} type="application/pdf" aria-label="Resume preview">
            <p>Your browser cannot show the PDF here. Use the buttons below.</p>
          </object>
        ) : (
          <div className="sheet">
            <header><h3>{profile.name}</h3><p>{profile.subtitle}</p><p>{profile.email}</p></header>
            <h4>Education</h4>
            {education.map((e) => <p key={e.degree}><strong>{e.degree}</strong><br />{e.school} · {e.badge}</p>)}
            <h4>Skills</h4>
            <p>{skillGroups.flatMap((g) => g.skills).join(' · ')}</p>
          </div>
        )}
        <div className="actions center">
          {resumeUrl ? (
            <>
              <a className="btn btn-primary" href={resumeUrl} download={profile.resumeFileName}>Download Resume <DownloadIcon /></a>
              <ExternalLink href={resumeUrl} className="btn btn-ghost">Open PDF <ExternalIcon /></ExternalLink>
            </>
          ) : (
            <a className="btn btn-primary" href={`mailto:${profile.email}?subject=Resume%20request`}>Request Resume by Email <MailIcon /></a>
          )}
        </div>
        {!resumeUrl && <p className="note center">The downloadable PDF is not uploaded yet. This is a summary.</p>}
      </Reveal>
    </Section>
  )
}
