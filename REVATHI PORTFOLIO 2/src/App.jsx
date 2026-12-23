import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Education from './components/Education'
import Projects from './components/Projects'
import Resume from './components/Resume'
import Contact from './components/Contact'
import { SectionLink } from './components/ui'
import { profile } from './data/profile'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero /><About /><Skills /><Education /><Projects /><Resume /><Contact />
      </main>
      <footer className="container footer">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <SectionLink to="home">Back to top ↑</SectionLink>
      </footer>
    </>
  )
}
