import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function HeroSection() {
  return (
    <div className="flex flex-col space-y-6 md:space-y-8 select-none z-10" id="hero-content">
      {/* 1. v2 EXPERIMENTAL BADGE */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="self-start flex items-center gap-1.5 bg-[#f6ebdc] border border-[#e8d1b5]/60 px-3 py-1.5 rounded-full cursor-pointer hover:bg-[#ebdcc8] transition-colors"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" />
        <span className="text-[10px] font-bold text-amber-900 tracking-wide font-sans flex items-center gap-1">
          v2 (experimental) just shipped <span className="text-amber-700">→</span>
        </span>
      </motion.div>

      {/* 2. THE BIG HEADLINE */}
      <div className="space-y-4">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold text-6xl sm:text-7xl lg:text-8xl text-stone-900 tracking-[-0.04em] leading-[0.9]"
        >
          Digloff
        </motion.h1>

        {/* Subtitle (Editorial Serif style) */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-normal leading-[1.05] tracking-tight max-w-xl"
        >
          Diseño web ultra-personalizado y automatizaciones fluidas para destacar en el mercado
        </motion.h2>

        {/* Less slop tag */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans font-bold text-lg sm:text-xl text-[#f25a17] tracking-tight"
        >
          Escalamos tu negocio
        </motion.p>
      </div>

      {/* 3. PARAGRAPH */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="text-stone-700 text-sm leading-relaxed max-w-md font-sans font-normal"
      >
        Creamos soluciones a medida utilizando tecnologías de vanguardia. Ofrecemos desarrollo de aplicaciones web de alta conversión y sistemas automatizados inteligentes que reducen tareas mecánicas para potenciar tu escala digital.
      </motion.p>

      {/* 5. CALL-TO-ACTIONS */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-wrap items-center gap-4 pt-1"
      >
        {/* Primary Black Button */}
        <button className="group flex items-center gap-2 bg-stone-950 hover:bg-stone-900 text-stone-100 font-semibold px-5 py-3 rounded-full hover:shadow-[0_10px_30px_rgba(0,0,0,0.12)] transition-all duration-300 active:scale-95 cursor-pointer text-xs font-sans">
          Nuestros servicios
          <ArrowRight size={13} className="group-hover:translate-x-1.5 transition-transform duration-300 ease-out" />
        </button>

        {/* Secondary White Button */}
        <button className="group flex items-center gap-1.5 bg-white hover:bg-stone-50 text-stone-900 border border-stone-200 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.05)] font-semibold px-5 py-3 rounded-full transition-all duration-300 active:scale-95 cursor-pointer text-xs font-sans">
          Contáctanos
          <ArrowRight size={13} className="text-stone-400 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </div>
  );
}
