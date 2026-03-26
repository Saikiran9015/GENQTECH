import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import { ThreeDLogo } from './ThreeDLogo'
import { ParticleBackground } from './ParticleBackground'
import { ChevronDown } from 'lucide-react'

export const Hero = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* 3D Canvas Layer */}
      <div className="w-full h-[400px] relative z-0 mb-[-100px]">
        <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
          <ParticleBackground />
          <ThreeDLogo />
        </Canvas>
      </div>

      {/* Content Layer */}
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-white">TURNING </span>
            <span className="text-gradient">IDEAS</span>
            <br />
            <span className="text-white">INTO </span>
            <span className="text-gradient">INTELLIGENT</span>
            <br />
            <span className="text-white">SOLUTIONS</span>
          </motion.h1>

          <motion.p 
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-poppins"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            GenQtech Solutions - Empowering the next generation of innovation 
            through advanced AI, Cloud, and Digital Transformation.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            <button className="px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-neon-cyan hover:scale-105 transition-all shadow-lg shadow-white/10">
              GET STARTED
            </button>
            <button className="px-10 py-4 border-2 border-white/20 text-white font-bold rounded-full hover:border-white transition-all">
              VIEW PROJECTS
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={32} />
      </motion.div>

      {/* Glow Effects */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-neon-purple/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-neon-blue/20 blur-[120px] rounded-full"></div>
    </section>
  )
}
