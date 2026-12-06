import { useState } from 'react'
import { Mail, MessageCircle, Linkedin } from 'lucide-react'
import { siteConfig as c } from '../data/siteConfig'
import { services } from '../data/services'
import Reveal from './Reveal'

const empty = { name: '', email: '', company: '', service: '', message: '' }
export default function Contact() {
  const [f, setF] = useState(empty)
  const [draftOpened, setDraftOpened] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const body = `Name: ${f.name}\nEmail: ${f.email}\nCompany: ${f.company || '-'}\nService: ${f.service}\n\nProject description:\n${f.message}`
    window.location.href = `mailto:${c.contactEmail}?subject=${encodeURIComponent(`Project enquiry: ${f.service}`)}&body=${encodeURIComponent(body)}`
    setDraftOpened(true)
  }
  const configured = c.contactEmail && !c.contactEmail.startsWith('YOUR_')
  return (
    <section id="contact" className="section alt">
      <div className="container two">
        <Reveal>
          <h2>{c.contact.title}</h2>
          <p className="lead">{c.contact.text}</p>
          <ul className="contact-list">
            <li><Mail size={18} />{configured ? <a href={`mailto:${c.contactEmail}`}>{c.contactEmail}</a> : <span>{c.contactEmail}</span>}</li>
            {c.whatsapp && <li><MessageCircle size={18} /><a href={c.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>}
            {c.linkedin && <li><Linkedin size={18} /><a href={c.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>}
          </ul>
        </Reveal>
        <Reveal delay={.12}>
          <form className="glass form" onSubmit={submit}>
            <label>Full name<input required value={f.name} onChange={set('name')} autoComplete="name" /></label>
            <label>Business email<input required type="email" value={f.email} onChange={set('email')} autoComplete="email" /></label>
            <label>Company name (optional)<input value={f.company} onChange={set('company')} autoComplete="organization" /></label>
            <label>Service required
              <select required value={f.service} onChange={set('service')}>
                <option value="" disabled>Select a service</option>
                {services.map((s) => <option key={s.id}>{s.title}</option>)}
                <option>Other</option>
              </select>
            </label>
            <label>Project description<textarea required rows={5} value={f.message} onChange={set('message')} /></label>
            <button className="btn btn-primary" type="submit">Open email draft</button>
            <p className="note" role="status">{draftOpened ? `Your email app should have a draft addressed to ${c.contactEmail}. Review it and press Send to send it from your email account.` : `This opens a pre-filled email to ${c.contactEmail} in your email app. Nothing is sent until you press Send.`}</p>
            {!configured && <p className="note warn">Owner: set contactEmail in src/data/siteConfig.js.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
