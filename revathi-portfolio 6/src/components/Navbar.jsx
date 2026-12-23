import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/profile'
import { SectionLink } from './ui'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      let current = 'home'
      for (const l of navLinks) {
        const el = document.getElementById(l.toLowerCase())
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = el.id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])

  return (
    <header className={`nav ${scrolled || open ? 'scrolled' : ''}`}>
      <nav className="container nav-inner" aria-label="Main">
        <SectionLink to="home" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">{profile.initials}</span><span className="logo-text">{profile.name}</span>
        </SectionLink>
        <button className={`burger ${open ? 'open' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <ul id="menu" className={open ? 'open' : ''}>
          {navLinks.map((label) => (
            <li key={label}>
              <SectionLink to={label.toLowerCase()} onClick={() => setOpen(false)}
                className={active === label.toLowerCase() ? 'active' : ''}>{label}</SectionLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
