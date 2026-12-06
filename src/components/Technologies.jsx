import { technologies } from '../data/technologies'
import { Icon } from '../icons'
import Reveal from './Reveal'
export default function Technologies() {
  return (
    <section id="technologies" className="section alt">
      <div className="container">
        <Reveal><h2>Technologies &amp; engineering stack</h2></Reveal>
        <div className="tech-grid">
          {technologies.map((g) => (
            <Reveal key={g.category}><div className="glass tech"><h3><Icon name={g.icon} size={18} />{g.category}</h3><ul className="chips">{g.items.map((i) => <li key={i}>{i}</li>)}</ul></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
