import { motion } from 'framer-motion'
import { testimonial } from '../data/content'
import Highlight from '../components/Highlight'
import { useReveal } from '../hooks/useReveal'

export default function Testimonial() {
  const reveal = useReveal()
  const left = testimonial.faces.slice(0, 3)
  const right = testimonial.faces.slice(3)

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-shell mx-auto px-6 md:px-10 flex items-center justify-center gap-6 md:gap-14">
        <div className="hidden md:flex flex-col gap-6">
          {left.map((src, i) => (
            <motion.img
              key={src}
              src={src}
              alt=""
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-full object-cover ${
                i === 1 ? 'w-24 h-24 -ml-6' : 'w-16 h-16'
              }`}
            />
          ))}
        </div>

        <motion.div {...reveal} className="max-w-2xl text-center">
          <h2 className="font-display italic text-3xl sm:text-4xl md:text-5xl leading-[1.15]">
            <Highlight runs={testimonial.heading} />
          </h2>
          <blockquote className="mt-8 bg-sage/40 rounded-3xl px-8 py-10 md:px-12 md:py-12 text-lg md:text-xl leading-relaxed text-ink/80">
            <span className="text-3xl text-ink/30 leading-none">“</span>
            {testimonial.quote}
            <span className="text-3xl text-ink/30 leading-none">”</span>
          </blockquote>
        </motion.div>

        <div className="hidden md:flex flex-col gap-6">
          {right.map((src, i) => (
            <motion.img
              key={src}
              src={src}
              alt=""
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-full object-cover ${
                i === 0 ? 'w-24 h-24 -mr-6' : 'w-16 h-16'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
