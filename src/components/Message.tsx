import { motion } from 'framer-motion'

export function Message() {
  return (
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center justify-center pt-8 md:pt-16">
      <motion.h1
        className="font-serif text-6xl md:text-8xl lg:text-9xl text-rose-600 mb-8 drop-shadow-sm font-bold tracking-tight"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2, type: "spring", stiffness: 50 }}
      >
        Feliz Día de la Mujer
      </motion.h1>

      <motion.div
        className="glass-panel rounded-3xl p-6 md:p-10 w-full shadow-2xl bg-white/60"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1.8 }}
      >
        <p className="font-sans text-xl md:text-3xl text-rose-900/80 leading-relaxed font-light italic">
          "Eres una mujer valiente, inteligente y admirable. Como programadora, demuestras cada día tu capacidad, tu creatividad y tu fuerza para enfrentar retos y convertir ideas en realidad.

          Te mereces este saludo hecho a tu estilo, con cariño y admiración. Que hoy y siempre todo te vaya muy bien, que sigas creciendo, aprendiendo y logrando todo lo que te propongas."
        </p>
      </motion.div>
    </div>
  )
}
