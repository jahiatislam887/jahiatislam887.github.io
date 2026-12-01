import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { ScrollProgress } from './components/ScrollProgress'
import { useTheme } from './hooks/useTheme'
import { About } from './sections/About'
import { Achievements } from './sections/Achievements'
import { Contact } from './sections/Contact'
import { Education } from './sections/Education'
import { GitHub } from './sections/GitHub'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Research } from './sections/Research'
import { Resume } from './sections/Resume'
import { Skills } from './sections/Skills'

export default function App() {
  const { theme, toggle } = useTheme()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Research />
        <Education />
        <Achievements />
        <GitHub />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
