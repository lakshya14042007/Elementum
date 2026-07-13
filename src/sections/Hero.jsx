import { motion } from 'framer-motion'
import { hero } from '../data/content'
import Highlight from '../components/Highlight'
import AvatarCluster from '../components/AvatarCluster'
import ThreadLine from '../components/ThreadLine'

export default function Hero() {
  return (
    <section id="top" className="relative pt-16 md:pt-24 pb-20 overflow-hidden">
      <div
        className="absolute top-10 right-0 w-40 h-56 bg-violet rounded-[45%_55%_60%_40%/50%_40%_60%_50%] opacity-90 -z-10"
        aria-hidden="true"
      />
      <ThreadLine
        d="M10 250 C 80 180, 60 80, 150 40"
        viewBox="0 0 200 300"
        color="#e75a3d"
        className="absolute left-0 top-0 w-24 h-72 -z-10 hidden md:block"
      />

      <div className="max-w-shell mx-auto px-6 md:px-10">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-normal italic text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] leading-[1.08] max-w-4xl"
        >
          <Highlight runs={hero.heading} />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-xl text-ink/70 text-base md:text-lg"
        >
          {hero.sub}
        </motion.p>

        <div className="mt-16 md:mt-20">
          <AvatarCluster faces={hero.faces} />
        </div>
      </div>
    </section>
  )
}
