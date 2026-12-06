import { useEffect, useRef } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Solutions from './components/Solutions'
import Process from './components/Process'
import WhyChooseUs from './components/WhyChooseUs'
import Technologies from './components/Technologies'
import EngagementModels from './components/EngagementModels'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  const glow = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return
    const move = (e) => { if (glow.current) glow.current.style.transform = `translate(${e.clientX - 150}px,${e.clientY - 150}px)` }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="cursor-glow" ref={glow} aria-hidden="true" />
      <Header />
      <main id="main">
        <Hero /><About /><Services /><Solutions /><Process />
        <WhyChooseUs /><Technologies /><EngagementModels /><Contact />
      </main>
      <Footer /><ScrollToTop />
    </>
  )
}
