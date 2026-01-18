import React from 'react';
import { Instagram, Youtube, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gunmetal border-t border-steel/20 py-20 px-4 text-center relative overflow-hidden">
      <div className="relative z-10">
        <h2 className="font-bebas text-5xl md:text-7xl text-white mb-8">
          JOIN THE <span className="text-blood-red animate-pulse">GRIND</span>
        </h2>
        
        <button className="group relative px-12 py-4 bg-transparent border-2 border-blood-red text-white font-bebas text-2xl tracking-widest overflow-hidden transition-all hover:border-neon-red">
           <span className="relative z-10 group-hover:text-black transition-colors duration-300">TRACK WITH ME</span>
           <div className="absolute inset-0 bg-blood-red translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
        </button>

        <p className="mt-8 font-mono text-gray-500 text-sm">NO PLANS. JUST WORK.</p>

        <div className="flex justify-center space-x-8 mt-12">
           <Instagram className="w-6 h-6 text-gray-400 hover:text-blood-red cursor-pointer transition-colors" />
           <Youtube className="w-6 h-6 text-gray-400 hover:text-blood-red cursor-pointer transition-colors" />
           <Twitter className="w-6 h-6 text-gray-400 hover:text-blood-red cursor-pointer transition-colors" />
        </div>
        
        <div className="mt-20 text-xs font-mono text-gray-700">
           © {new Date().getFullYear()} GYMRAT. MADE WITH PRE-WORKOUT AND RAGE.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
