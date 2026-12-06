import { siteConfig as c } from '../data/siteConfig'
import { Icon, go } from '../icons'
import Reveal from './Reveal'
export default function EngagementModels() {
  return (
    <section id="engagement" className="section">
      <div className="container">
        <Reveal><h2>Ways to work with us</h2></Reveal>
        <div className="grid eng-grid">
          {c.engagement.map((e, i) => (
            <Reveal key={e.title} delay={i * .08}><div className="card"><div className="icon-box"><Icon name={e.icon} size={24} /></div><h3>{e.title}</h3><p>{e.text}</p></div></Reveal>
          ))}
        </div>
        <div className="center"><button className="btn btn-primary" onClick={() => go('contact')}>{c.cta.engagement}</button></div>
      </div>
    </section>
  )
}
