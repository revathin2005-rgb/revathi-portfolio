import { siPython, siJavascript, siHtml5, siCss, siReact, siNodedotjs, siExpress, siMongodb, siGit, siGithub } from 'simple-icons'

const brand = {
  Python: [siPython, '#5aa9e6'], JavaScript: [siJavascript, '#f7df1e'], HTML5: [siHtml5, '#ff6a3d'],
  CSS3: [siCss, '#8b6cff'], 'React.js': [siReact, '#61dafb'], 'Node.js': [siNodedotjs, '#74c45a'],
  'Express.js': [siExpress, '#e6e8ff'], MongoDB: [siMongodb, '#4fc46a'], Git: [siGit, '#ff6b4a'], GitHub: [siGithub, '#e6e8ff'],
}

export function SkillIcon({ name }) {
  const entry = brand[name]
  if (!entry) return <span aria-hidden="true">{name.slice(0, 2)}</span>
  return <svg viewBox="0 0 24 24" fill={entry[1]} aria-hidden="true"><path d={entry[0].path} /></svg>
}

const Line = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)
export const ArrowIcon = () => <Line><path d="M5 12h14M13 6l6 6-6 6" /></Line>
export const ExternalIcon = () => <Line><path d="M7 17 17 7M8 7h9v9" /></Line>
export const DownloadIcon = () => <Line><path d="M12 4v11m-5-5 5 5 5-5M5 20h14" /></Line>
export const MailIcon = () => <Line><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></Line>
export const LinkedInIcon = () => <Line><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 11v6M8 7.5v.01M12 17v-6m0 2.5c0-3.3 5-3.6 5 0V17" /></Line>
export const GitHubIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={siGithub.path} /></svg>
