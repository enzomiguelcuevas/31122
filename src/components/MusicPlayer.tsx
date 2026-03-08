import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause } from 'lucide-react'

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    audioRef.current = new Audio('/music.mp3')
    audioRef.current.loop = true
    
    // Auto-play might be blocked by browser without interaction
    const playPromise = audioRef.current.play()
    if (playPromise !== undefined) {
      playPromise.then(() => {
        setIsPlaying(true)
      }).catch(() => {
        setIsPlaying(false)
      })
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const toggleMusic = () => {
    if (!audioRef.current) return
    
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    
    setIsPlaying(!isPlaying)
    setHasInteracted(true)
  }

  return (
    <motion.div 
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2.5, type: "spring" }}
    >
      {!hasInteracted && !isPlaying && (
        <motion.div 
          className="absolute right-16 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-rose-500 text-sm whitespace-nowrap shadow-xl mr-2 font-medium"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            repeat: Infinity,
            repeatType: 'reverse',
            duration: 1.5
          }}
        >
          Toca para escuchar 🎵
        </motion.div>
      )}
      
      <button
        onClick={toggleMusic}
        className="w-14 h-14 bg-rose-400 text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(251,113,133,0.5)] hover:bg-rose-500 hover:scale-105 transition-all focus:outline-none"
      >
        {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
      </button>
    </motion.div>
  )
}
