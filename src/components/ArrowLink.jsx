import { motion } from 'framer-motion'

export default function ArrowLink({ children, href = '#' }) {
  return (
    <motion.a
      href={href}
      className="group inline-flex items-center gap-3 font-medium text-ink"
      whileHover="hover"
    >
      <span className="border-b border-ink/40 pb-0.5 group-hover:border-ink transition-colors">
        {children}
      </span>
      <motion.span
        variants={{ hover: { x: 6 } }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        aria-hidden="true"
      >
        →
      </motion.span>
    </motion.a>
  )
}
