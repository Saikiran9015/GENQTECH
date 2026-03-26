import { motion } from 'framer-motion'
import { Rocket, Target, Zap } from 'lucide-react'

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          className="lg:w-1/2"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">
            INNOVATING THE <span className="text-gradient">FUTURE</span>
          </h2>
          <p className="text-lg text-gray-400 mb-10 leading-relaxed font-poppins">
            At GenQtech Solutions, we don't just follow trends; we create them. 
            Our mission is to empower businesses through transformative technology, 
            making innovation accessible and impactful for everyone.
          </p>

          <div className="space-y-8">
            <div className="flex gap-6 group">
              <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center border border-neon-purple/20 group-hover:bg-neon-purple/10 transition-colors shrink-0">
                <Rocket className="text-neon-purple" size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">OUR MISSION</h3>
                <p className="text-gray-500 font-poppins text-sm leading-relaxed">
                  Making innovation accessible through cutting-edge technology and human-centric design.
                </p>
              </div>
            </div>

            <div className="flex gap-6 group">
              <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center border border-neon-blue/20 group-hover:bg-neon-blue/10 transition-colors shrink-0">
                <Target className="text-neon-blue" size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">OUR VISION</h3>
                <p className="text-gray-500 font-poppins text-sm leading-relaxed">
                  To be the global leader in digital transformation, providing intelligent solutions for every challenge.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="lg:w-1/2 relative"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="relative z-10 p-4 glass rounded-3xl border border-white/10 overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000" 
              alt="Technology" 
              className="rounded-2xl transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-neon-purple/20 to-neon-blue/20 pointer-events-none"></div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-neon-cyan/10 blur-[60px] rounded-full animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-neon-pink/10 blur-[60px] rounded-full animate-pulse decoration-delay-2000"></div>
        </motion.div>
      </div>
    </section>
  )
}
