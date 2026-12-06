import { siteConfig as c } from '../data/siteConfig'
import Reveal from './Reveal'
import { Sparkles } from 'lucide-react'
export default function WhyChooseUs() {
  return (
    <section id="why" className="section">
      <div className="container">
        <Reveal><h2>Why choose TAARASKIES?</h2></Reveal>
        <div className="grid why-grid">
          {c.why.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 4) * .06}><div className="glass why"><Sparkles size={18} /><h3>{t}</h3><p>{d}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
