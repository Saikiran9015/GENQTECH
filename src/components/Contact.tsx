import { motion } from 'framer-motion'
import { Send, Phone, Mail, MapPin } from 'lucide-react'

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-black relative">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        <motion.div 
          className="lg:w-1/2"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8">
            LET'S <span className="text-gradient">CONNECT</span>
          </h2>
          <p className="text-gray-400 font-poppins mb-12 max-w-md">
            Have a project in mind? Let's turn your vision into reality. 
            Fill out the form and our team will get back to you shortly.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center border border-neon-blue/20 group-hover:scale-110 transition-transform">
                <Mail className="text-neon-blue" size={20} />
              </div>
              <span className="text-gray-300 font-poppins">hello@genqtech.com</span>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center border border-neon-purple/20 group-hover:scale-110 transition-transform">
                <Phone className="text-neon-purple" size={20} />
              </div>
              <span className="text-gray-300 font-poppins">+1 (555) 000-TECH</span>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center border border-neon-cyan/20 group-hover:scale-110 transition-transform">
                <MapPin className="text-neon-cyan" size={20} />
              </div>
              <span className="text-gray-300 font-poppins">Silicon Valley, Tech Hub, USA</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="lg:w-1/2"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <form className="glass p-10 rounded-3xl border border-white/10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-neon-blue transition-colors font-poppins"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-neon-purple transition-colors font-poppins"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2">Project Type</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-gray-400 focus:outline-none focus:border-neon-cyan transition-colors font-poppins appearance-none">
                <option>Web Development</option>
                <option>AI Solutions</option>
                <option>Cloud Infrastructure</option>
                <option>Cybersecurity</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2">Message</label>
              <textarea 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white h-32 resize-none focus:outline-none focus:border-neon-blue transition-colors font-poppins"
                placeholder="Tell us about your project..."
              ></textarea>
            </div>
            <button className="w-full py-4 bg-gradient-to-r from-neon-purple to-neon-blue text-white font-black rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
              SEND MESSAGE <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
