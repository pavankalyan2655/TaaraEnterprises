import { siteConfig as c } from '../data/siteConfig'
import { Logo, go } from '../icons'
export default function Footer() {
  const label = Object.fromEntries(c.nav.map((n) => [n.id, n.label]))
  const configured = !c.contactEmail.startsWith('YOUR_')
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div><div className="brand"><Logo /><span>{c.name}</span></div><p className="muted">{c.tagline}</p></div>
        <nav aria-label="Quick links"><h3>Quick Links</h3><ul>{c.footerLinks.map((id) => <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id) }}>{label[id]}</a></li>)}</ul></nav>
        <div><h3>Services</h3><ul>{c.footerServices.map((s) => <li key={s}>{s}</li>)}</ul></div>
        <div><h3>Contact</h3><ul>
          <li>{configured ? <a href={`mailto:${c.contactEmail}`}>{c.contactEmail}</a> : c.contactEmail}</li>
          {c.linkedin && <li><a href={c.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>}
          {c.whatsapp && <li><a href={c.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>}
        </ul></div>
      </div>
      <div className="container foot-bottom">
        <span>© {new Date().getFullYear()} {c.name}. All rights reserved.</span>
        <span><a href={c.privacyUrl}>Privacy Policy</a> &nbsp;|&nbsp; <a href={c.termsUrl}>Terms and Conditions</a></span>
      </div>
    </footer>
  )
}
