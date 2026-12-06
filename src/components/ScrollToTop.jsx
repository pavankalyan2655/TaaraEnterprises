import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
export default function ScrollToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => { const s = () => setShow(window.scrollY > 600); window.addEventListener('scroll', s, { passive: true }); return () => window.removeEventListener('scroll', s) }, [])
  return <button className={`totop ${show ? 'show' : ''}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={20} /></button>
}
