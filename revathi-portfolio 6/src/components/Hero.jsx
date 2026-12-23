import { profile } from '../data/profile'
import { photoUrl } from '../data/assets'
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon, SkillIcon } from './Icons'
import { ExternalLink, SectionLink } from './ui'
import ResumeButton from './ResumeButton'

export default function Hero() {
  return (
    <section id="home" className="hero" tabIndex={-1}>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="grid-bg" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1>Hi, I'm <span className="grad">{profile.name}</span></h1>
          <p className="subtitle">{profile.subtitle}</p>
          <p className="intro">{profile.intro}</p>
          <div className="actions">
            <SectionLink to="projects" className="btn btn-primary">View My Work <ArrowIcon /></SectionLink>
            <ResumeButton />
          </div>
          <div className="socials">
            <ExternalLink href={profile.github} className="icon-link"><GitHubIcon /><span className="sr">GitHub</span></ExternalLink>
            <ExternalLink href={profile.linkedin} className="icon-link"><LinkedInIcon /><span className="sr">LinkedIn</span></ExternalLink>
            <SectionLink to="contact" className="icon-link"><MailIcon /><span className="sr">Contact me</span></SectionLink>
          </div>
        </div>
        <div className="portrait">
          <div className="ring" aria-hidden="true" />
          <div className="portrait-inner">
            {photoUrl ? <img src={photoUrl} alt={`Portrait of ${profile.name}`} />
              : <span className="monogram" role="img" aria-label={profile.name}>{profile.initials}</span>}
          </div>
          {['React.js', 'Python', 'Node.js'].map((s, i) => (
            <span key={s} className={`float f${i}`}><SkillIcon name={s} />{s}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
