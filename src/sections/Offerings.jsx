import { motion } from 'framer-motion'
import { offerings } from '../data/content'
import Highlight from '../components/Highlight'
import { useReveal } from '../hooks/useReveal'

export default function Offerings() {
  const reveal = useReveal()

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-shell mx-auto px-6 md:px-10">
        <motion.h2
          {...reveal}
          className="font-display italic text-3xl sm:text-4xl md:text-5xl leading-[1.15] max-w-lg"
        >
          <Highlight runs={offerings.heading} />
        </motion.h2>

        <div className="mt-14 border-t border-line">
          {offerings.items.map((item, i) => (
            <motion.a
              href="#contact"
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group grid grid-cols-1 md:grid-cols-[1fr_2fr_auto] gap-2 md:gap-8 items-center py-8 border-b border-line"
            >
              <span className="text-sm text-ink/50 whitespace-pre-line">
                {item.label}
              </span>
              <span className="font-display text-xl md:text-2xl group-hover:text-coral transition-colors">
                {item.title}
              </span>
              <motion.span
                className="justify-self-start md:justify-self-end text-xl"
                whileHover={{ x: 6 }}
                aria-hidden="true"
              >
                →
              </motion.span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
