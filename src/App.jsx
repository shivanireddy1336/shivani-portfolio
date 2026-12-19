import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import useTheme from './hooks/useTheme'
import useActiveSection from './hooks/useActiveSection'
import { NAV } from './data/content'

const IDS = NAV.map((n) => n.id) // stable reference for the observer

export default function App() {
  const [dark, toggleTheme] = useTheme()
  const active = useActiveSection(IDS)
  return (
    <>
      <a href="#about" className="skip-link">Skip to content</a>
      <ScrollProgress />
      <Navbar active={active} dark={dark} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
