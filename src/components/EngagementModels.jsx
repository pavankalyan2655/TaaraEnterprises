import { siteConfig as c } from '../data/siteConfig'
import { go } from '../icons'
import Reveal from './Reveal'
import CardVisual from './CardVisual'
export default function EngagementModels() {
  return (
    <section id="engagement" className="section">
      <div className="container">
        <Reveal><h2>Ways to work with us</h2></Reveal>
        <div className="grid eng-grid">
          {c.engagement.map((e, i) => (
            <Reveal key={e.title} delay={i * .08}><div className="card"><CardVisual image={e.visual} icon={e.icon} /><h3>{e.title}</h3><p>{e.text}</p></div></Reveal>
          ))}
        </div>
        <div className="center"><button className="btn btn-primary" onClick={() => go('contact')}>{c.cta.engagement}</button></div>
      </div>
    </section>
  )
}
