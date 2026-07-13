import { motion } from 'framer-motion'

const layout = [
  { size: 'w-20 h-20 md:w-28 md:h-28', offset: 'translate-y-4' },
  { size: 'w-16 h-16 md:w-20 md:h-20', offset: '-translate-y-2' },
  { size: 'w-24 h-24 md:w-32 md:h-32', offset: 'translate-y-8' },
  { size: 'w-16 h-16 md:w-24 md:h-24', offset: '-translate-y-4' },
  { size: 'w-20 h-20 md:w-28 md:h-28', offset: 'translate-y-2' },
  { size: 'w-16 h-16 md:w-20 md:h-20', offset: 'translate-y-10' },
  { size: 'w-20 h-20 md:w-24 md:h-24', offset: '-translate-y-6' },
]

export default function AvatarCluster({ faces }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
      {faces.map((src, i) => {
        const spot = layout[i % layout.length]
        return (
          <motion.div
            key={src + i}
            className={`${spot.size} ${spot.offset} rounded-full overflow-hidden ring-4 ring-paper shadow-sm shrink-0`}
            initial={{ opacity: 0, scale: 0.7, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: 'easeOut' }}
          >
            <motion.img
              src={src}
              alt=""
              className="w-full h-full object-cover"
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 4 + (i % 3),
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.3,
              }}
            />
          </motion.div>
        )
      })}
    </div>
  )
}
