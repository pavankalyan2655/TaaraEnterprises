import { useEffect, useState } from 'react'
import { siteConfig as c } from '../data/siteConfig'
import { Logo } from '../icons'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', s, { passive: true }); s()
    return () => window.removeEventListener('scroll', s)
  }, [])
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-in">
        <a href="/" className="brand"><Logo /><span>{c.name}</span></a>
        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Primary">
          {c.nav.map((n) => (
            <a key={n.href} href={n.href} className={currentPath === n.href.replace(/\/+$/, '') || (n.href === '/services/' && currentPath.startsWith('/services/')) ? 'active' : ''} aria-current={currentPath === n.href.replace(/\/+$/, '') ? 'page' : undefined} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
          <a className="btn btn-primary nav-cta" href="/contact/" onClick={() => setOpen(false)}>{c.cta.header}</a>
        </nav>
        <button className={`burger ${open ? 'open' : ''}`} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      </div>
    </header>
  )
}
