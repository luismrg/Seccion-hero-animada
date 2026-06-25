import React, { useState } from 'react';
import { Sparkles, Star, Github } from 'lucide-react';
import { motion } from 'motion/react';

export default function NavBar() {
  const [copiedStar, setCopiedStar] = useState(false);

  const handleSupportClick = () => {
    setCopiedStar(true);
    setTimeout(() => setCopiedStar(false), 2000);
  };

  return (
    <header className="relative w-full z-40 px-4 md:px-8 py-5 flex items-center justify-between select-none">
      {/* BRAND LOGO BADGE */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-2 bg-white/90 backdrop-blur-md border border-stone-200/60 shadow-[0_4px_12px_rgba(0,0,0,0.03)] px-4 py-2 rounded-full cursor-pointer hover:shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:border-stone-300/85 active:scale-98 transition-all"
        id="taste-skill-logo"
      >
        <div className="w-5 h-5 rounded-md bg-stone-900 flex items-center justify-center text-white">
          <Sparkles size={11} className="fill-current text-stone-200" />
        </div>
        <span className="font-sans font-bold text-xs tracking-tight text-stone-900">Digloff</span>
      </motion.div>

      {/* FLOAT NAVIGATION MENU PILL */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center bg-white/95 backdrop-blur-md border border-stone-200/50 shadow-[0_8px_30px_rgba(0,0,0,0.04)] px-1.5 py-1.5 rounded-full"
        id="navigation-pill"
      >
        <nav className="hidden sm:flex items-center gap-1.5 px-3">
          {['Docs', 'Changelog', 'Blog', 'Guide'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-3 py-1.5 text-[11px] font-semibold text-stone-600 hover:text-stone-950 rounded-full transition-colors font-sans relative group"
            >
              {item}
              <span className="absolute bottom-1 left-3 right-3 h-[1.5px] bg-stone-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
            </a>
          ))}
        </nav>

        {/* GitHub Button displaying mock repository stars count */}
        <button
          onClick={handleSupportClick}
          className="flex items-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-stone-100 pl-3.5 pr-4 py-1.5 rounded-full transition-all duration-200 active:scale-95 cursor-pointer relative overflow-hidden group shadow-[0_3px_12px_rgba(0,0,0,0.12)] ml-2 sm:ml-0"
        >
          <Github size={12} className="group-hover:rotate-12 transition-transform" />
          <span className="text-[10px] font-bold tracking-tight font-sans">
            {copiedStar ? 'Starred!' : '27,939'}
          </span>
          <Star size={10} className="fill-yellow-400 text-yellow-400 animate-pulse ml-0.5" />
          
          {/* Wave effect on click */}
          <span className="absolute inset-0 w-full h-full bg-stone-300/10 pointer-events-none transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
        </button>
      </motion.div>
    </header>
  );
}
