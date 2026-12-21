import { useRef } from 'react'
import About from './pages/About'
import Contact from './pages/Contact'
import Cv from './pages/Cv'
import Home from './pages/Home'
import Navbar from './pages/Navbar'
import Skills from './pages/Skills'
import Work from './pages/Work'
import { useGsapAnimations } from './hooks/useGsapAnimations'
import { useRoute } from './hooks/useRoute'
import { useTheme } from './hooks/useThem'

function App() {
  const appRef = useRef<HTMLDivElement>(null)
  const { activePage, navigate } = useRoute()
  const { theme, toggleTheme } = useTheme()

  useGsapAnimations(appRef)

  return (
    <>
      <div className="mx-auto max-w-360 overflow-clip px-[5vw] max-md:px-5.5" ref={appRef}>
        <Navbar activePage={activePage} onNavigate={navigate} onThemeToggle={toggleTheme} theme={theme} />
        <main>
          <Home />
          <Work />
          <Skills />
          <About />
          <Cv />
          <Contact />
        </main>
      </div>
    </>
  )
}

export default App