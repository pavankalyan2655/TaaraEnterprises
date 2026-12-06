import { siteConfig as c } from '../data/siteConfig'
import Reveal from './Reveal'
import CardVisual from './CardVisual'

const visuals = [
  ['dashboard', 'ChartNoAxesCombined'], ['code-interface', 'Code2'],
  ['design-studio', 'MonitorSmartphone'], ['network-map', 'Network'],
  ['people-team', 'MessagesSquare'], ['workflow', 'Workflow'],
  ['dashboard', 'TrendingUp'], ['server-rack', 'LifeBuoy'],
]

export default function WhyChooseUs() {
  return (
    <section id="why" className="section">
      <div className="container">
        <Reveal><h2>Why choose TAARASKIES?</h2></Reveal>
        <div className="grid why-grid">
          {c.why.map(([t, d], i) => {
            const [image, icon] = visuals[i]
            return <Reveal key={t} delay={(i % 4) * .06}><div className="glass card why"><CardVisual image={image} icon={icon} /><h3>{t}</h3><p>{d}</p></div></Reveal>
          })}
        </div>
      </div>
    </section>
  )
}
