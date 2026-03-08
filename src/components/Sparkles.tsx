import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Sparkles as SparkleIcon } from 'lucide-react'

const SPARKLE_COUNT = 25

export function Sparkles() {
  const [sparkles, setSparkles] = useState<{ id: number; top: number; left: number; scale: number; delay: number; duration: number }[]>([])

  useEffect(() => {
    const newSparkles = Array.from({ length: SPARKLE_COUNT }).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      scale: 0.5 + Math.random() * 1,
      delay: Math.random() * 4,
      duration: 2 + Math.random() * 3,
    }))
    setSparkles(newSparkles)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          className="absolute text-white/40"
          style={{ top: `${s.top}%`, left: `${s.left}%` }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0, s.scale, 0] }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <SparkleIcon className="w-3 h-3 md:w-4 md:h-4 fill-white" />
        </motion.div>
      ))}
    </div>
  )
}
