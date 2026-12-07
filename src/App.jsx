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
import { services } from './data/services'
import { AboutPage, ProjectsPage, ServiceDetailPage, PageIntro } from './components/SitePages'

export default function App() {
  const glow = useRef(null)
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const service = services.find((item) => item.url && item.url.replace(/\/+$/, '') === path)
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
        {path === '/' && <><Hero /><About /><Services /><Solutions /><Process /><WhyChooseUs /><Technologies /><EngagementModels /><Contact /></>}
        {path === '/about' && <AboutPage />}
        {path === '/services' && <><PageIntro eyebrow="What we do" title="Software and technology services" text="Explore the services we provide, from custom application development to ongoing support." /><Services /></>}
        {path === '/projects' && <ProjectsPage />}
        {path === '/contact' && <><PageIntro eyebrow="Get in touch" title="Tell us what you are building" text="Share your goals and requirements. We’ll discuss a practical next step for your project." /><Contact /></>}
        {service && <ServiceDetailPage service={service} />}
        {path !== '/' && path !== '/about' && path !== '/services' && path !== '/projects' && path !== '/contact' && !service && <><PageIntro eyebrow="Page not found" title="We couldn’t find that page" text="The link may have changed. Visit the homepage or browse our services." /><section className="section"><div className="container row"><a className="btn btn-primary" href="/">Go to homepage</a><a className="btn btn-ghost" href="/services/">Browse services</a></div></section></>}
      </main>
      <Footer /><ScrollToTop />
    </>
  )
}
