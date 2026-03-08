import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const ROSE_COUNT = 30

export function RosesAnimation() {
  const [roses, setRoses] = useState<{ id: number; left: number; delay: number; duration: number }[]>([])

  useEffect(() => {
    // Generate initial set of roses
    const newRoses = Array.from({ length: ROSE_COUNT }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // percentage
      delay: Math.random() * 5, // random delay up to 5s
      duration: 10 + Math.random() * 15, // between 10s and 25s
    }))
    setRoses(newRoses)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {roses.map((rose) => (
        <motion.div
          key={rose.id}
          className="absolute text-2xl md:text-3xl lg:text-4xl"
          initial={{ y: '-10vh', x: `${rose.left}vw`, rotate: 0, opacity: 0 }}
          animate={{
            y: ['-10vh', '110vh'],
            rotate: [0, 360],
            opacity: [0, 1, 1, 0]
          }}
          transition={{
            duration: rose.duration,
            delay: rose.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          🌹
        </motion.div>
      ))}
    </div>
  )
}
