import { ArrowRight, Check } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { services } from '../data/services'
import { solutions } from '../data/solutions'
import { Icon } from '../icons'
import About from './About'
import CardVisual from './CardVisual'

export function PageIntro({ eyebrow, title, text }) {
  return (
    <section className="page-intro">
      <div className="container">
        <p className="page-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lead">{text}</p>
      </div>
    </section>
  )
}

export function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About TARASKIES" title="Technology that moves your business forward" text={siteConfig.about.text} />
      <About />
      <section className="section alt">
        <div className="container">
          <h2>How we work</h2>
          <p className="lead">We start by understanding your goals, plan an appropriate technical approach, then build and support the solution in clear, manageable steps.</p>
          <a className="link" href="/services/">Explore our services <ArrowRight size={16} /></a>
        </div>
      </section>
    </>
  )
}

export function ProjectsPage() {
  return (
    <>
      <PageIntro eyebrow="Our work" title="Solutions we can deliver" text="Explore the types of business software and digital products TARASKIES can design and develop." />
      <section className="section">
        <div className="container">
          <p className="project-note">This page describes solution capabilities; it does not present these as completed client case studies.</p>
          <div className="grid sol-grid project-grid">
            {solutions.map((solution) => (
              <article className="card sol" key={solution.title}>
                <CardVisual image={solution.visual} icon={solution.icon} />
                <h2>{solution.title}</h2>
                <p>{solution.text}</p>
              </article>
            ))}
          </div>
          <div className="page-cta">
            <h2>Have a project in mind?</h2>
            <a className="btn btn-primary" href="/contact/">Discuss your project</a>
          </div>
        </div>
      </section>
    </>
  )
}

export function ServiceDetailPage({ service }) {
  const related = services.filter((item) => item.url && item.id !== service.id).slice(0, 3)
  return (
    <>
      <PageIntro eyebrow="TARASKIES services" title={service.title} text={service.short} />
      <section className="section service-detail">
        <div className="container service-detail-grid">
          <div>
            <p className="lead">{service.description}</p>
            <h2>What this service can include</h2>
            <ul className="checks service-capabilities">
              {service.capabilities.map((capability) => <li key={capability}><Check size={16} />{capability}</li>)}
            </ul>
            <a className="btn btn-primary service-cta" href="/contact/">Discuss your requirements</a>
          </div>
          <div className="service-detail-card">
            <CardVisual image={service.visual} icon={service.icon} />
            <h2>A practical approach</h2>
            <p>We align the technical work with your requirements, existing systems and priorities. Scope and implementation are discussed with you before work begins.</p>
            <a className="link" href="/services/">Browse all services <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <h2>Related services</h2>
          <div className="grid related-grid">
            {related.map((item) => (
              <a className="card related-card" href={item.url} key={item.id}>
                <span className="icon-box"><Icon name={item.icon} size={24} /></span>
                <h3>{item.title}</h3>
                <p>{item.short}</p>
                <span className="link">Learn more <ArrowRight size={15} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
