import { MessageSquare, Code, Users, Camera } from 'lucide-react'
import logo from '../assets/logo.png'

export const Footer = () => {
  return (
    <footer className="py-12 bg-black border-t border-white/10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <a href="#" className="flex items-center gap-3">
          <img src={logo} alt="GenQtech Logo" className="h-[30px] md:h-[40px] object-contain" />
          <span className="font-orbitron font-bold text-lg md:text-xl tracking-widest text-white">GENQTECH</span>
        </a>
        
        <div className="text-gray-500 font-poppins text-sm">
          © {new Date().getFullYear()} GenQtech Solutions. All rights reserved.
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors"><MessageSquare size={20} /></a>
          <a href="#" className="text-gray-400 hover:text-neon-purple transition-colors"><Code size={20} /></a>
          <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors"><Users size={20} /></a>
          <a href="#" className="text-gray-400 hover:text-neon-pink transition-colors"><Camera size={20} /></a>
        </div>
      </div>
    </footer>
  )
}
