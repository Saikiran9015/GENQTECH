import { motion } from 'framer-motion'
import { Code, Bot, Cloud, Shield, Cpu, Globe } from 'lucide-react'

const services = [
  {
    title: 'Web Development',
    description: 'Building high-performance, responsive web applications with cutting-edge technologies.',
    icon: <Globe className="text-neon-cyan" size={32} />,
    color: 'border-neon-cyan/30'
  },
  {
    title: 'AI Solutions',
    description: 'Custom AI and Machine Learning models to automate and optimize your business processes.',
    icon: <Bot className="text-neon-purple" size={32} />,
    color: 'border-neon-purple/30'
  },
  {
    title: 'Cloud Services',
    description: 'Scalable cloud infrastructure and migration services for modern enterprises.',
    icon: <Cloud className="text-neon-blue" size={32} />,
    color: 'border-neon-blue/30'
  },
  {
    title: 'Cybersecurity',
    description: 'Advanced security solutions to protect your digital assets and infrastructure.',
    icon: <Shield className="text-neon-pink" size={32} />,
    color: 'border-neon-pink/30'
  },
  {
    title: 'Custom Software',
    description: 'Tailored software solutions designed to meet your specific business needs.',
    icon: <Code className="text-neon-green" size={32} />,
    color: 'border-neon-green/30'
  },
  {
    title: 'IT Consulting',
    description: 'Strategic IT guidance to help you navigate the complex technology landscape.',
    icon: <Cpu className="text-neon-orange" size={32} />,
    color: 'border-neon-orange/30'
  }
]

export const Services = () => {
  return (
    <section id="services" className="py-24 px-6 bg-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white mb-6"
          >
            OUR SERVICES
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-blue mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ 
                y: -15, 
                rotateX: 5, 
                rotateY: 5,
                transition: { duration: 0.3 } 
              }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-10 glass rounded-3xl border-t-2 ${service.color} group hover:shadow-[0_0_30px_rgba(0,242,255,0.15)] transition-all`}
            >
              <div className="mb-6 bg-black/50 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed font-poppins">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
