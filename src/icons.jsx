import * as L from 'lucide-react'
export const Icon = ({ name, ...p }) => { const C = L[name] || L.Sparkles; return <C aria-hidden="true" {...p} /> }
export const Logo = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#48d9ff"/><stop offset="1" stopColor="#ae68ff"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.18)"/><path d="M14 18h36M32 18v30M20 48l12-14 12 14" fill="none" stroke="url(#lg)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
)
export const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
