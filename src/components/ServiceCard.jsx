import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { go } from '../icons'
import CardVisual from './CardVisual'
export default function ServiceCard({ service: s, open, onToggle }) {
  return (
    <motion.article layout transition={{ type: 'spring', stiffness: 280, damping: 22 }} className={`card service ${open ? 'is-open' : ''}`}>
      <CardVisual image={s.visual} icon={s.icon} />
      <h3>{s.title}</h3>
      <p>{s.short}</p>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={`svc-${s.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="expand">
            <p>{s.description}</p>
            <ul className="checks">{s.capabilities.map((k) => <li key={k}><Check size={15} />{k}</li>)}</ul>
            <button className="link" onClick={() => go('contact')}>Enquire about this <ArrowRight size={15} /></button>
          </motion.div>
        )}
      </AnimatePresence>
      {s.url && <a className="link" href={s.url}>View service details <ArrowRight size={15} /></a>}
      <button className="link" aria-expanded={open} aria-controls={`svc-${s.id}`} onClick={onToggle}>{open ? 'Show less' : 'Learn More'}<ArrowRight size={15} className={open ? 'rot' : ''} /></button>
    </motion.article>
  )
}
