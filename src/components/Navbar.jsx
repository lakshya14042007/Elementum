import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { nav } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-paper/80 backdrop-blur-md border-b border-line">
      <div className="max-w-shell mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        <a href="#top" className="font-display text-2xl tracking-tight">
          {nav.brand}
        </a>

        <nav className="hidden md:flex items-center gap-10 text-sm font-medium">
          {nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative py-1 text-ink/80 hover:text-ink transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-ink after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className="md:hidden flex flex-col gap-1.5 w-8"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <motion.span
            className="h-0.5 bg-ink rounded-full"
            animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }}
          />
          <motion.span
            className="h-0.5 bg-ink rounded-full"
            animate={{ opacity: open ? 0 : 1 }}
          />
          <motion.span
            className="h-0.5 bg-ink rounded-full"
            animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-line"
          >
            <div className="flex flex-col px-6 py-4 gap-4 text-sm font-medium">
              {nav.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-ink/80 hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
