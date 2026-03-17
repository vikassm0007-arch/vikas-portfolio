import { useState, useCallback } from 'react'
import ParticleBackground from './components/ParticleBackground'
import CursorGlow from './components/CursorGlow'
import ScrollProgress from './components/ScrollProgress'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import TechStack from './sections/TechStack'
import Projects from './sections/Projects'
import GitHubStats from './sections/GitHubStats'
import Goals from './sections/Goals'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const handleComplete = useCallback(() => setLoaded(true), [])

  return (
    <div className="relative min-h-screen bg-dark text-slate-200 overflow-x-hidden">
      {/* Loading screen — shown until portfolio is ready */}
      <LoadingScreen onComplete={handleComplete} />

      {/* Only render main content once loading is done to avoid jank */}
      {loaded && (
        <>
          {/* Ambient particles (fixed, z-0) */}
          <ParticleBackground />

          {/* Custom cursor (fixed, z-9999) */}
          <CursorGlow />

          {/* Scroll progress bar (fixed, z-9999) */}
          <ScrollProgress />

          {/* Navigation */}
          <Navbar />

          {/* Main sections */}
          <main>
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <GitHubStats />
            <Goals />
            <Contact />
          </main>

          <Footer />
        </>
      )}
    </div>
  )
}
