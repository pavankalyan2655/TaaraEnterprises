import { motion } from 'framer-motion'
export default function Reveal({ children, delay = 0, as = 'div', className }) {
  const M = motion[as]
  return <M className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .6, delay, ease: [.2, .7, .2, 1] }}>{children}</M>
}
