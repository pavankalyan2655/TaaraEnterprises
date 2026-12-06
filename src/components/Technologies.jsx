import { technologies } from '../data/technologies'
import { Icon } from '../icons'
import Reveal from './Reveal'
import CardVisual from './CardVisual'

const logos = {
  React: 'react', JavaScript: 'javascript', HTML: 'html5', CSS: 'css3',
  Angular: 'angular', Java: 'java', 'Spring Boot': 'spring',
  'REST APIs': 'postman', MongoDB: 'mongodb', PostgreSQL: 'postgresql',
  MySQL: 'mysql', 'Microsoft SQL Server': 'microsoftsqlserver', Oracle: 'oracle',
  'Microsoft Azure': 'azure', Docker: 'docker', Kubernetes: 'kubernetes',
  Git: 'git', 'CI/CD': 'githubactions',
}

const conceptIcons = {
  Microservices: 'Boxes',
  'Distributed Systems': 'Network',
  'API Integration': 'PlugZap',
  'System Design': 'Workflow',
}

export default function Technologies() {
  return (
    <section id="technologies" className="section alt">
      <div className="container">
        <Reveal><h2>Technologies &amp; engineering stack</h2></Reveal>
        <div className="tech-grid">
          {technologies.map((g) => (
            <Reveal key={g.category}><div className="glass card tech"><CardVisual image={g.visual} icon={g.icon} /><h3><Icon name={g.icon} size={18} />{g.category}</h3><ul className="chips">{g.items.map((i) => <li key={i}><span className="tech-logo" aria-hidden="true">{logos[i] ? <img src={`/images/logos/${logos[i]}.svg`} alt="" loading="lazy" /> : <Icon name={conceptIcons[i] || 'Blocks'} size={15} />}</span>{i}</li>)}</ul></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
