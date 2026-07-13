import { motion } from 'framer-motion'
import { approach } from '../data/content'
import Highlight from '../components/Highlight'
import ArrowLink from '../components/ArrowLink'
import { useReveal } from '../hooks/useReveal'

export default function Approach() {
  const reveal = useReveal()

  return (
    <section id="services" className="py-20 md:py-28">
      <div className="max-w-shell mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <motion.div {...reveal} className="relative flex justify-center md:justify-start">
          <div
            className="absolute -left-4 -top-6 w-14 h-14 md:w-20 md:h-20 bg-coral"
            style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
            aria-hidden="true"
          />
          <div
            className="absolute right-4 bottom-0 w-16 h-16 md:w-20 md:h-20 bg-coral rotate-180"
            style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
            aria-hidden="true"
          />
          <div className="w-full max-w-md aspect-square rounded-full overflow-hidden">
            <img
              src={approach.image}
              alt="Two teammates reviewing work together"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </motion.div>

        <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.15 }}>
          <h2 className="font-display italic text-3xl sm:text-4xl md:text-5xl leading-[1.15]">
            <Highlight runs={approach.heading} />
          </h2>
          <p className="mt-6 text-ink/70 max-w-md">{approach.copy}</p>
          <div className="mt-8">
            <ArrowLink>{approach.cta}</ArrowLink>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
