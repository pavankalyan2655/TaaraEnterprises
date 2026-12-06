import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { siteConfig as c } from '../data/siteConfig'
import { go } from '../icons'

export default function Hero() {
  const root = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      intro
        .from('.hero-eyebrow', { y: 16, opacity: 0, duration: .55 })
        .from('.hero .word', { yPercent: 110, opacity: 0, duration: .85, stagger: .07, ease: 'power4.out' }, '-=.2')
        .from('.hero-lead, .hero-actions, .hero-note', { y: 18, opacity: 0, duration: .6, stagger: .1 }, '-=.35')
        .from('.hero-visual', { clipPath: 'inset(0 0 100% 0)', opacity: 0, duration: 1.1, ease: 'power4.inOut' }, '-=.8')
        .from('.hero-photo-caption', { y: 12, opacity: 0, duration: .45 }, '-=.15')
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section id="home" className="hero hero-editorial" ref={root}>
      <div className="hero-orb" aria-hidden="true" />
      <div className="container hero-in">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span aria-hidden="true" />{c.positioning}</p>
          <h1 className="hero-title">{c.hero.title.split(' ').map((w, i) => <span className="mask" key={i}><span className="word">{w}&nbsp;</span></span>)}</h1>
          <p className="lead hero-lead">{c.hero.text}</p>
          <div className="row hero-actions">
            <button className="btn btn-primary" onClick={() => go('contact')}>{c.cta.primary}</button>
            <button className="btn btn-ghost hero-secondary" onClick={() => go('services')}>{c.cta.secondary}<ArrowUpRight size={16} /></button>
          </div>
          <p className="hero-note">Thoughtful by design. Reliable by default.</p>
        </div>
        <figure className="hero-visual">
          <img
            className="hero-photo"
            src="/images/editorial-workspace.jpg"
            alt="A bright workspace with a laptop displaying code"
          />
          <div className="cube hero-cube" aria-hidden="true"><b /><b /><b /><b /><b /><b /></div>
          <div className="hero-photo-caption">
            <span>Good technology starts with people.</span>
            <ArrowDown size={18} aria-hidden="true" />
          </div>
        </figure>
      </div>
      <span className="hero-index" aria-hidden="true">01 / 09</span>
    </section>
  )
}
