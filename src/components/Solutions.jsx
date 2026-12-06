import { solutions } from '../data/solutions'
import Reveal from './Reveal'
import CardVisual from './CardVisual'
export default function Solutions() {
  return (
    <section id="solutions" className="section">
      <div className="container">
        <Reveal><h2>Solutions we can deliver</h2><p className="lead narrow">The kinds of products and systems TAARASKIES is equipped to build.</p></Reveal>
        <div className="grid sol-grid">
          {solutions.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * .08}>
              <div className="card sol"><CardVisual image={s.visual} icon={s.icon} /><h3>{s.title}</h3><p>{s.text}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
