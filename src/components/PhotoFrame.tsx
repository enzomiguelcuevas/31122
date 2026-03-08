import { motion } from 'framer-motion'

export function PhotoFrame() {
  return (
    <motion.div
      className="relative z-10 my-8 mx-auto w-56 h-56 md:w-72 md:h-72 rounded-full p-2 bg-gradient-to-tr from-rose-200 to-rose-400 shadow-[0_0_40px_rgba(251,113,133,0.3)]"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeOut", delay: 1 }}
    >
      <motion.div 
        className="relative w-full h-full rounded-full overflow-hidden border-4 border-white bg-rose-50"
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <img 
          src="/foto.jpg" 
          alt="Foto" 
          className="absolute inset-0 w-full h-full object-cover z-20"
          onError={(e) => {
            // Hide broken image icon, fallback will show from below
            e.currentTarget.style.opacity = '0';
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-rose-300 z-10 bg-rose-50">
          <span className="text-center px-4 text-sm">Cambiar foto.jpg en /public</span>
        </div>
      </motion.div>
    </motion.div>
  )
}
