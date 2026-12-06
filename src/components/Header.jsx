import { useEffect, useState } from 'react'
import { siteConfig as c } from '../data/siteConfig'
import { Logo, go } from '../icons'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    c.nav.forEach((n) => { const el = document.getElementById(n.id); el && io.observe(el) })
    const s = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', s, { passive: true }); s()
    return () => { io.disconnect(); window.removeEventListener('scroll', s) }
  }, [])
  const nav = (id) => { setOpen(false); go(id) }
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-in">
        <a href="#home" className="brand" onClick={(e) => { e.preventDefault(); nav('home') }}><Logo /><span>{c.name}</span></a>
        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Primary">
          {c.nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''} aria-current={active === n.id ? 'true' : undefined} onClick={(e) => { e.preventDefault(); nav(n.id) }}>{n.label}</a>
          ))}
          <button className="btn btn-primary nav-cta" onClick={() => nav('contact')}>{c.cta.header}</button>
        </nav>
        <button className={`burger ${open ? 'open' : ''}`} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      </div>
    </header>
  )
}
