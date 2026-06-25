/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import BotanicalShadows from './components/BotanicalShadows';
import HeroSection from './components/HeroSection';
import ShowcaseSection from './components/ShowcaseSection';

export default function App() {
  return (
    <div className="min-h-screen relative bg-[radial-gradient(circle_at_25%_25%,#fbf9f4_0%,#eadcb4_100%)] text-stone-900 flex flex-col justify-between overflow-x-hidden font-sans">
      
      {/* Ambient glass paper grain background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none select-none z-0" />

      {/* Soft overlay representing physical paper texture */}
      <div className="absolute inset-0 bg-stone-900/[0.01] pointer-events-none z-0 mix-blend-color-burn" />

      {/* Botanical/Leaf Shadow Silhouettes with soft SVG blur filters */}
      <BotanicalShadows />

      {/* Main landing section */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center py-8 md:py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left column: High-fidelity typographic hero section */}
          <section className="lg:col-span-5 xl:col-span-5">
            <HeroSection />
          </section>

          {/* Right column: Staggered, interactive 3D floating mockup showcases */}
          <section className="lg:col-span-7 xl:col-span-7 py-4">
            <ShowcaseSection />
          </section>

        </div>
      </main>

      {/* Dedicated minimal footer */}
      <footer className="relative z-10 w-full text-center py-6 select-none border-t border-stone-300/15 bg-stone-100/5 backdrop-blur-3xl">
        <p className="text-[10px] font-mono text-stone-600/70 tracking-tight">
          Proyecto hecho a la medida desde el principio hasta el final.
        </p>
      </footer>
    </div>
  );
}

