import { profile } from '../data/profile'
import { resumeUrl } from '../data/assets'
import { DownloadIcon } from './Icons'
import { SectionLink } from './ui'

// Downloads the real PDF once it exists; until then it says so instead of failing.
export default function ResumeButton({ className = 'btn btn-ghost' }) {
  if (resumeUrl) {
    return <a className={className} href={resumeUrl} download={profile.resumeFileName}>Download Resume <DownloadIcon /></a>
  }
  return <SectionLink to="resume" className={className}>Download Resume <DownloadIcon /></SectionLink>
}
