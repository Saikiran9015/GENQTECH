import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const projects = [
  {
    title: 'CyberFlow AI',
    category: 'AI / Automation',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    color: 'from-neon-purple to-neon-blue'
  },
  {
    title: 'Nexus Cloud',
    category: 'Cloud Infrastructure',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    color: 'from-neon-cyan to-neon-blue'
  },
  {
    title: 'Sentinel Shield',
    category: 'Cybersecurity',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    color: 'from-neon-pink to-neon-purple'
  },
  {
    title: 'Quantum Portal',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    color: 'from-neon-green to-neon-cyan'
  }
]

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 bg-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-black text-white mb-6"
          >
            LATEST <span className="text-gradient">PROJECTS</span>
          </motion.h2>
          <p className="text-gray-400 font-poppins max-w-xl mx-auto">
            Explore our recent innovations and successful transformations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative overflow-hidden rounded-3xl glass border border-white/10 aspect-[16/10]"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
              
              <div className="absolute bottom-0 left-0 p-10 w-full flex items-end justify-between transition-transform duration-500 group-hover:-translate-y-2">
                <div>
                  <span className={`px-4 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] bg-gradient-to-r ${project.color} text-white uppercase mb-4 inline-block`}>
                    {project.category}
                  </span>
                  <h3 className="text-3xl font-black text-white">{project.title}</h3>
                </div>
                <div className="flex gap-4">
                  <button className="w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
