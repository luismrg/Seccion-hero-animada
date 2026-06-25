import React from 'react';
import { Target, Monitor, ChevronRight, Apple, Play, Sparkles } from 'lucide-react';

export function SystemsMockup() {
  return (
    <div className="w-full bg-neutral-950 border border-neutral-800/80 rounded-2xl p-6 shadow-2xl overflow-hidden relative group/mockup hover:border-neutral-700/60 transition-colors duration-300 select-none">
      {/* Sleek tech grid background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 pointer-events-none" />
      
      {/* Top Browser Bar */}
      <div className="flex items-center justify-between border-b border-neutral-800/60 pb-4 mb-5 relative z-10">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
          <span className="font-mono text-[9px] text-neutral-500 ml-2 tracking-wide font-medium">systems.build</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-mono text-neutral-500 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded font-medium">v1.4.2</span>
        </div>
      </div>

      {/* Main Content Info */}
      <div className="space-y-4 relative z-10">
        {/* Brand/Indicator */}
        <div className="flex items-center gap-1 text-[10px] uppercase tracking-widest font-mono text-neutral-400">
          <span className="w-1.5 h-1.5 rounded-full bg-[#87f335] animate-pulse" />
          01 // FOR PRODUCT, OPS, AND INFRASTRUCTURE TEAMS
        </div>

        {/* Headline */}
        <h3 className="font-sans font-bold text-2xl sm:text-3xl text-neutral-50 leading-[1.1] tracking-tight max-w-sm">
          We build <span className="inline-block px-1.5 py-0.5 mx-1 bg-neutral-900 border border-neutral-800 rounded font-mono text-sm align-middle text-neutral-400">🖥️ server</span> systems teams actually run, scale, and trust.
        </h3>

        {/* Subtext */}
        <p className="text-neutral-400 text-xs leading-relaxed max-w-md font-sans">
          Strategy, system interface design, workflow automations, and production delivery for organizations that demand resilient systems instead of fragile experiments.
        </p>

        {/* Interactive Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button className="bg-[#85f435] hover:bg-[#74e322] text-neutral-950 text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-200 shadow-[0_0_15px_rgba(133,244,53,0.15)] active:scale-95 cursor-pointer flex items-center gap-1">
            Start Project
          </button>
          <button className="border border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900/60 text-neutral-200 text-xs font-medium px-4 py-2 rounded-lg transition-all duration-200 active:scale-95 cursor-pointer">
            See Build Team
          </button>
        </div>
      </div>

      {/* Visual Accents representing the screenshot elements */}
      {/* Green crosshair target on bottom-left */}
      <div className="absolute bottom-4 left-4 text-[#85f435]/30 group-hover/mockup:text-[#85f435]/50 transition-colors duration-300 pointer-events-none z-10">
        <Target size={24} className="stroke-[1.5]" />
      </div>

      {/* 9 green squares in top-right */}
      <div className="absolute top-18 right-6 grid grid-cols-3 gap-1 pointer-events-none opacity-40 group-hover/mockup:opacity-75 transition-opacity duration-300">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="w-2 h-2 rounded-sm bg-[#85f435]" />
        ))}
      </div>
      
      {/* Mini cursor indicator */}
      <div className="absolute bottom-12 right-12 z-20 pointer-events-none opacity-0 group-hover/mockup:opacity-100 transition-opacity duration-500 translate-x-4 translate-y-4 group-hover/mockup:translate-x-0 group-hover/mockup:translate-y-0 duration-300 ease-out">
        <svg width="15" height="15" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 1L6.5 15.5L9.5 9.5L15.5 6.5L1 1Z" fill="#85f435" stroke="black" strokeWidth="1.5" strokeLinejoin="miter"/>
        </svg>
      </div>
    </div>
  );
}

export function PlantsMockup() {
  return (
    <div className="w-full bg-[#f6f4f0] border border-stone-200/80 rounded-2xl p-6 shadow-2xl overflow-hidden relative group/mockup hover:border-stone-300 transition-colors duration-300 select-none">
      {/* Top Brand Info */}
      <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
        <div className="flex items-center gap-1.5">
          <span className="font-serif font-semibold text-emerald-950 text-xs tracking-wide">Verdant Room</span>
        </div>
        <div className="flex items-center gap-3 text-[10px] text-stone-600 font-sans tracking-tight">
          <span className="hover:text-amber-800 transition-colors">Plants</span>
          <span className="hover:text-amber-800 transition-colors">Care</span>
          <span className="hover:text-amber-800 transition-colors">Workshops</span>
          <span className="hover:text-amber-800 transition-colors font-medium">Visit</span>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        {/* Left text Column */}
        <div className="md:col-span-6 flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <span className="text-[9px] uppercase tracking-widest text-[#a8825c] font-semibold font-sans">Neighborhood Plant Shop</span>
            <h3 className="font-serif text-3xl text-emerald-950 leading-[0.95] tracking-tight">
              Plants <br /> for slower <br /> rooms
            </h3>
            <p className="text-stone-600 text-[11px] leading-relaxed max-w-[180px] pt-1">
              A local plant shop for easy-to-care greens, hand-thrown clay pots, and practical organic care advice.
            </p>
          </div>
          
          <div className="flex items-center gap-3 pt-1">
            <button className="bg-[#5c6f50] hover:bg-[#48593d] text-[#faf9f6] text-[11px] font-medium px-3.5 py-1.5 rounded-full transition-all active:scale-95 cursor-pointer">
              Shop arrivals
            </button>
            <button className="text-stone-700 hover:text-[#5c6f50] text-[11px] font-semibold flex items-center gap-0.5 cursor-pointer transition-colors">
              Plan a visit <ChevronRight size={12} />
            </button>
          </div>
        </div>

        {/* Right Product Image Column */}
        <div className="md:col-span-6 relative rounded-xl overflow-hidden h-[160px] md:h-auto border border-stone-200">
          <img 
            src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=400" 
            alt="Beautiful curated houseplants on a light wooden shelving unit representing natural space"
            className="w-full h-full object-cover group-hover/mockup:scale-105 transition-transform duration-700 ease-out"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-2 left-2 bg-[#f6f4f0]/90 backdrop-blur-xs px-2 py-0.5 rounded text-[8px] font-semibold text-emerald-950 uppercase tracking-widest border border-stone-200/40">
            🌿 Collection 2026
          </div>
        </div>
      </div>
    </div>
  );
}

export function AvenMockup() {
  return (
    <div className="w-full bg-[#111e1a] border border-emerald-900/40 rounded-2xl overflow-hidden shadow-2xl relative group/mockup hover:border-emerald-800/40 transition-colors duration-300 select-none">
      {/* Background Graphic representing the landscape */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=400" 
          alt="A peaceful panoramic mountain lake inside a misty evergreen forest background representing financial stability"
          className="w-full h-full object-cover filter brightness-[0.25] saturate-[0.8] group-hover/mockup:scale-105 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111e1a]/80 via-transparent to-[#111e1a] z-1" />
      </div>

      <div className="relative z-10 p-5 space-y-4">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-emerald-900/30 pb-3">
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-emerald-500 rounded-xs flex items-center justify-center">
              <span className="text-[10px] text-[#111e1a] font-bold">A</span>
            </div>
            <span className="font-semibold text-neutral-200 text-[11px] tracking-widest font-display">AVEN</span>
          </div>
          <div className="flex items-center gap-2.5 text-[8.5px] text-neutral-400 font-sans">
            <span className="hover:text-emerald-400 transition-colors">Overview</span>
            <span className="hover:text-emerald-400 transition-colors">Features</span>
            <span className="hover:text-emerald-400 transition-colors">Flows</span>
            <button className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 px-2 py-0.5 rounded transition-colors cursor-pointer">
              Start
            </button>
          </div>
        </div>

        {/* Central Display */}
        <div className="space-y-2 pt-2">
          {/* Brand/Indicator */}
          <div className="flex items-center gap-1.5 text-[8.5px] uppercase tracking-wider font-mono text-emerald-400">
            <Sparkles size={10} className="text-emerald-400 animate-pulse" />
            Smart Finance For Independent Professionals
          </div>

          <h3 className="font-serif text-2xl text-neutral-50 leading-[1.05] tracking-tight">
            Aven gives <span className="inline-block px-1 rounded-full bg-emerald-950/80 border border-emerald-500/20 text-emerald-500 text-[10px] uppercase font-mono px-2 py-0.5 select-none align-middle tracking-wider font-semibold">Calm Surface 🌿</span> freelance money one calm surface.
          </h3>

          <p className="text-neutral-300 text-[10.5px] leading-relaxed max-w-sm">
            Track income, reserve settings, custom runways, and automatic tax pockets without living between spreadsheets, rigid banking apps, and late-night calculations.
          </p>
        </div>

        {/* Dynamic Controls */}
        <div className="flex items-center gap-2 pt-1 flex-wrap">
          <button className="bg-emerald-500 hover:bg-emerald-400 text-[#111e1a] text-[10px] font-bold px-3 py-1.5 rounded-md transition-all active:scale-95 cursor-pointer flex items-center gap-0.5">
            Open Plan <Play size={10} fill="currentColor" className="ml-1" />
          </button>
          <button className="bg-neutral-900/80 border border-emerald-900/45 hover:border-emerald-700/60 hover:bg-neutral-800 text-neutral-300 text-[10px] font-medium px-3 py-1.5 rounded-md transition-all active:scale-95 cursor-pointer">
            Watch cash-flow video
          </button>
        </div>
      </div>
    </div>
  );
}
