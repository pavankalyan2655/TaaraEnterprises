import { useState } from 'react'
import { services } from '../data/services'
import ServiceCard from './ServiceCard'
import Reveal from './Reveal'
export default function Services() {
  const [openId, setOpenId] = useState(null)
  return (
    <section id="services" className="section alt">
      <div className="container">
        <Reveal><h2>Services built around your goals</h2><p className="lead narrow">From first idea to long-term support, everything you need from one engineering partner.</p></Reveal>
        <div className="grid services-grid">
          {services.map((s) => <ServiceCard key={s.id} service={s} open={openId === s.id} onToggle={() => setOpenId(openId === s.id ? null : s.id)} />)}
        </div>
      </div>
    </section>
  )
}
