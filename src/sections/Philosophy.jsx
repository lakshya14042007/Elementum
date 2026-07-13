import { motion } from 'framer-motion'
import { philosophy } from '../data/content'
import Highlight from '../components/Highlight'
import ArrowLink from '../components/ArrowLink'
import ThreadLine from '../components/ThreadLine'
import { useReveal } from '../hooks/useReveal'

export default function Philosophy() {
  const reveal = useReveal()

  return (
    <section id="studio" className="relative py-20 md:py-28">
      <ThreadLine
        d="M0 10 C 60 60, 140 -20, 220 40 S 340 120, 420 60"
        viewBox="0 0 420 140"
        color="#e75a3d"
        strokeWidth={2.5}
        className="absolute -top-6 left-0 w-full h-16 -z-10 opacity-70"
      />

      <div className="max-w-shell mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <motion.div {...reveal} className="order-2 md:order-1">
          <h2 className="font-display italic text-3xl sm:text-4xl md:text-5xl leading-[1.15]">
            <Highlight runs={philosophy.heading} />
          </h2>
          <p className="mt-6 text-ink/70 max-w-md">{philosophy.copy}</p>
          <div className="mt-8">
            <ArrowLink>{philosophy.cta}</ArrowLink>
          </div>
        </motion.div>

        <motion.div
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.15 }}
          className="order-1 md:order-2 relative flex justify-center"
        >
          <div
            className="absolute -right-4 -top-6 w-16 h-16 md:w-24 md:h-24 bg-coral"
            style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
            aria-hidden="true"
          />
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden">
            <img
              src={philosophy.image}
              alt="Two colleagues in a focused meeting"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
