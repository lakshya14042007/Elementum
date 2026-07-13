import { useState } from 'react'
import { motion } from 'framer-motion'
import { footer } from '../data/content'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <footer id="contact" className="bg-sage/50 mt-10">
      <div className="max-w-shell mx-auto px-6 md:px-10 py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto"
        >
          <h2 className="font-display italic text-3xl sm:text-4xl md:text-5xl leading-[1.15]">
            {footer.heading}
          </h2>
          <p className="mt-4 text-ink/60">{footer.sub}</p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col sm:flex-row gap-3 justify-center"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full sm:w-72 rounded-full px-5 py-3 bg-paper border border-ink/10 outline-none focus:ring-2 focus:ring-coral/40"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full bg-ink text-paper px-6 py-3 font-medium whitespace-nowrap"
            >
              {submitted ? 'Subscribed ✓' : footer.cta}
            </motion.button>
          </form>
        </motion.div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-10 border-t border-ink/10 pt-14">
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-medium mb-4">{col.title}</h3>
              <ul className="space-y-3 text-sm text-ink/60">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-ink transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-medium mb-4">{footer.contact.title}</h3>
            <ul className="space-y-3 text-sm text-ink/60">
              <li>{footer.contact.address}</li>
              <li>{footer.contact.phone}</li>
              <li>
                <a
                  href={`mailto:${footer.contact.email}`}
                  className="hover:text-ink transition-colors"
                >
                  {footer.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-14 text-center text-xs text-ink/40">{footer.legal}</p>
      </div>
    </footer>
  )
}
