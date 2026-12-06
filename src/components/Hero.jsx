import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ChevronDown, Code2, ShieldCheck, Layers } from 'lucide-react'
import { siteConfig as c } from '../data/siteConfig'
import { go } from '../icons'

export default function Hero() {
  const root = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.hero .word', { yPercent: 110, opacity: 0, duration: .9, stagger: .05, ease: 'power4.out' })
      gsap.from('.hero-fade', { y: 20, opacity: 0, duration: .8, delay: .5, stagger: .12, ease: 'power3.out' })
      gsap.from('.panel', { scale: .85, opacity: 0, duration: 1, delay: .4, stagger: .15, ease: 'power3.out' })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section id="home" className="hero" ref={root}>
      <div className="aurora" aria-hidden="true" /><div className="grid-bg" aria-hidden="true" />
      <div className="container hero-in">
        <div className="hero-copy">
          <p className="pill hero-fade">{c.positioning}</p>
          <h1>{c.hero.title.split(' ').map((w, i) => <span className="mask" key={i}><span className="word">{w}&nbsp;</span></span>)}</h1>
          <p className="lead hero-fade">{c.hero.text}</p>
          <div className="row hero-fade">
            <button className="btn btn-primary" onClick={() => go('contact')}>{c.cta.primary}</button>
            <button className="btn btn-ghost" onClick={() => go('services')}>{c.cta.secondary}</button>
          </div>
        </div>
        <div className="scene" aria-hidden="true">
          <img className="scene-art" src="/images/ai-technology.jpg" alt="AI lettering over a blue digital network" />
          <div className="cube"><b /><b /><b /><b /><b /><b /></div>
          <div className="panel p1"><Code2 size={18} /><span>Clean code</span></div>
          <div className="panel p2"><Layers size={18} /><span>Scalable systems</span></div>
          <div className="panel p3"><ShieldCheck size={18} /><span>Reliable delivery</span></div>
        </div>
      </div>
      <button className="scroll-ind" aria-label="Scroll to About" onClick={() => go('about')}><ChevronDown /></button>
    </section>
  )
}
