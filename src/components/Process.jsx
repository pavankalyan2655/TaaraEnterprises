import { process } from '../data/process'
import Reveal from './Reveal'
export default function Process() {
  return (
    <section id="process" className="section alt">
      <div className="container">
        <Reveal><h2>How we work</h2><p className="lead narrow">A clear path from the first conversation to long-term support.</p></Reveal>
        <ol className="timeline">
          {process.map((p, i) => (
            <Reveal as="li" key={p.step} delay={i * .06} className="t-item">
              <span className="t-num">{p.step}</span><div><h3>{p.title}</h3><p>{p.text}</p></div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
