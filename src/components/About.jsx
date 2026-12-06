import { siteConfig as c } from '../data/siteConfig'
import Reveal from './Reveal'
import { Check } from 'lucide-react'
export default function About() {
  return (
    <section id="about" className="section">
      <div className="container two">
        <Reveal>
          <h2>{c.about.title}</h2>
          <p className="lead">{c.about.text}</p>
        </Reveal>
        <Reveal delay={.15}>
          <div className="glass about-card">
            <div className="orbit" aria-hidden="true"><span /><span /><span /></div>
            <figure className="about-photo">
              <img src="/images/team-meeting-wide.jpg" alt="Colleagues sharing ideas around a project board" loading="lazy" />
              <figcaption>People-first engineering</figcaption>
            </figure>
            <ul className="checks">{c.about.capabilities.map((x) => <li key={x}><Check size={16} />{x}</li>)}</ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
