import { motion } from 'framer-motion'
import { RosesAnimation } from './components/RosesAnimation'
import { Sparkles } from './components/Sparkles'
import { PhotoFrame } from './components/PhotoFrame'
import { Message } from './components/Message'
import { MusicPlayer } from './components/MusicPlayer'

function App() {
  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden bg-rose-100 flex flex-col font-sans">
      {/* Background Animated Gradient Layer */}
      <motion.div 
        className="absolute inset-0 z-0"
        animate={{
          background: [
            "linear-gradient(to bottom right, #fff1f2, #fecdd3)",
            "linear-gradient(to bottom right, #ffe4e6, #fda4af)",
            "linear-gradient(to bottom right, #fff1f2, #fecdd3)"
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Background Effects */}
      <RosesAnimation />
      <Sparkles />
      
      {/* Main Content - Scrollable if needed */}
      <main className="relative z-10 w-full h-full flex flex-col items-center justify-start md:justify-center min-h-[100dvh] p-4 pb-24 md:p-8 overflow-y-auto no-scrollbar">
        <motion.div
          className="w-full max-w-5xl mx-auto flex flex-col items-center my-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <PhotoFrame />
          <Message />
        </motion.div>
      </main>

      {/* Floating Controls */}
      <MusicPlayer />
    </div>
  )
}

export default App
