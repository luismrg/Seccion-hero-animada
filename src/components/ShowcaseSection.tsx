import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, ChevronLeft, ChevronRight, Sparkles, Orbit } from 'lucide-react';
import TiltCard from './TiltCard';
import { SystemsMockup, PlantsMockup, AvenMockup } from './Mockups';

type AnimationMode = 'float' | 'orbit' | 'carousel';

export default function ShowcaseSection() {
  const [mode, setMode] = useState<AnimationMode>('float');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play interval for Carousel mode
  useEffect(() => {
    if (mode === 'carousel' && isPlaying) {
      autoPlayTimerRef.current = setInterval(() => {
        setCarouselIndex((prev) => (prev + 1) % 3);
      }, 4000);
    } else {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    }

    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    };
  }, [mode, isPlaying]);

  const handleNext = () => {
    setCarouselIndex((prev) => (prev + 1) % 3);
  };

  const handlePrev = () => {
    setCarouselIndex((prev) => (prev - 1 + 3) % 3);
  };

  // Coordinates/Slots for vertical 3D rotating carousel
  const slotStyles = [
    // Slot 0: Top left (background)
    {
      top: '0px',
      left: '0px',
      scale: 0.9,
      zIndex: 10,
      opacity: 0.65,
    },
    // Slot 1: Centered (foreground/active focus)
    {
      top: '160px',
      left: '35px',
      scale: 1.0,
      zIndex: 30,
      opacity: 1,
    },
    // Slot 2: Bottom right (midground)
    {
      top: '320px',
      left: '110px',
      scale: 0.93,
      zIndex: 20,
      opacity: 0.85,
    },
  ];

  // Helper to determine slot index based on card identifier and cycle position
  const getSlotIndices = (cardIndex: number) => {
    if (mode !== 'carousel') return null;
    return (cardIndex - carouselIndex + 3) % 3;
  };

  // Passive Floating (Levitación - tasteskill.dev original)
  const getFloatTransition = (delaySec: number, durationSec: number) => {
    if (mode !== 'float') return {};
    return {
      y: {
        duration: durationSec,
        repeat: Infinity,
        repeatType: 'reverse' as const,
        ease: 'easeInOut',
        delay: delaySec,
      },
    };
  };

  // Passive Elliptical/Orbiting (Órbita Circular)
  const getOrbitTransition = (durationSec: number) => {
    if (mode !== 'orbit') return {};
    return {
      x: {
        duration: durationSec,
        repeat: Infinity,
        repeatType: 'mirror' as const,
        ease: 'linear',
      },
      y: {
        duration: durationSec + 0.8,
        repeat: Infinity,
        repeatType: 'mirror' as const,
        ease: 'linear',
      },
    };
  };

  const renderCard = (cardId: 'systems' | 'plants' | 'aven') => {
    switch (cardId) {
      case 'systems':
        return (
          <div className="shadow-2xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)] transition-shadow duration-300 rounded-2xl bg-neutral-950 border border-neutral-800">
            <SystemsMockup />
          </div>
        );
      case 'plants':
        return (
          <div className="shadow-2xl hover:shadow-[0_25px_50px_rgba(0,0,0,0.14)] transition-shadow duration-300 rounded-2xl bg-[#f6f4f0] border border-stone-200">
            <PlantsMockup />
          </div>
        );
      case 'aven':
        return (
          <div className="shadow-2xl hover:shadow-[0_30px_60px_rgba(0,0,0,0.28)] transition-shadow duration-300 rounded-2xl bg-[#111e1a] border border-[#1b2d28]">
            <AvenMockup />
          </div>
        );
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-8 select-none" id="showcase-container">
      
      {/* 2. SHOWCASE CONTAINER */}
      <div className="w-full relative min-h-[550px] md:min-h-[640px] flex items-center justify-center pt-2">
        
        {/* MOBILE LAYOUT & ADAPTIVE FLOW */}
        <div className="flex flex-col gap-6 md:hidden w-full">
          {mode === 'carousel' ? (
            /* Carousel state on Mobile to save viewport height but keep engagement */
            <div className="relative flex flex-col items-center gap-4">
              <div className="w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={carouselIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <TiltCard rotateIntensity={4} translateIntensity={5}>
                      {carouselIndex === 0 && renderCard('systems')}
                      {carouselIndex === 1 && renderCard('plants')}
                      {carouselIndex === 2 && renderCard('aven')}
                    </TiltCard>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Mobile Carousel controls */}
              <div className="flex items-center gap-4 bg-[#f0eadd]/90 border border-[#dfd6c3] px-4 py-2 rounded-full shadow-sm">
                <button onClick={handlePrev} className="text-stone-700 hover:text-stone-900 p-1 cursor-pointer">
                  <ChevronLeft size={16} />
                </button>
                <button onClick={() => setIsPlaying(!isPlaying)} className="text-stone-700 hover:text-stone-900 p-1 cursor-pointer">
                  {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                </button>
                <button onClick={handleNext} className="text-stone-700 hover:text-stone-900 p-1 cursor-pointer">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ) : (
            /* Normal scroll/stack for Levitation or Orbit on Mobile */
            <>
              <TiltCard rotateIntensity={4} translateIntensity={5}>
                <motion.div
                  animate={mode === 'orbit' ? { x: [0, 6, 0, -6, 0], y: [0, -8, 0, 8, 0] } : { y: [0, -10, 0] }}
                  transition={mode === 'orbit' ? getOrbitTransition(6) : getFloatTransition(0, 4.2)}
                >
                  {renderCard('systems')}
                </motion.div>
              </TiltCard>

              <TiltCard rotateIntensity={4} translateIntensity={5}>
                <motion.div
                  animate={mode === 'orbit' ? { x: [0, -8, 0, 8, 0], y: [0, 10, 0, -10, 0] } : { y: [0, -12, 0] }}
                  transition={mode === 'orbit' ? getOrbitTransition(7) : getFloatTransition(0.3, 5)}
                >
                  {renderCard('plants')}
                </motion.div>
              </TiltCard>

              <TiltCard rotateIntensity={4} translateIntensity={5}>
                <motion.div
                  animate={mode === 'orbit' ? { x: [0, 8, 0, -8, 0], y: [0, -6, 0, 6, 0] } : { y: [0, -14, 0] }}
                  transition={mode === 'orbit' ? getOrbitTransition(5.5) : getFloatTransition(0.6, 4.6)}
                >
                  {renderCard('aven')}
                </motion.div>
              </TiltCard>
            </>
          )}
        </div>

        {/* DESKTOP HIGH-FIDELITY LAYOUT (MAGNETIC MOUSE TILT + CHOSEN PASSIVE ENGINE) */}
        <div className="hidden md:block relative h-[600px] w-full max-w-2xl mx-auto xl:max-w-3xl">
          
          {/* SYSTEMS MOCKUP */}
          <motion.div
            style={{ transformStyle: 'preserve-3d' }}
            animate={
              mode === 'carousel'
                ? slotStyles[getSlotIndices(0)!]
                : mode === 'orbit'
                ? { x: [0, 8, 0, -8, 0], y: [0, -12, 0, 12, 0] }
                : { y: [0, -10, 0] }
            }
            transition={
              mode === 'carousel'
                ? { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
                : mode === 'orbit'
                ? getOrbitTransition(7.5)
                : getFloatTransition(0, 4.5)
            }
            className={`absolute w-full max-w-[430px] transition-all`}
          >
            <TiltCard rotateIntensity={7} translateIntensity={10}>
              {renderCard('systems')}
            </TiltCard>
          </motion.div>

          {/* PLANTS MOCKUP */}
          <motion.div
            style={{ transformStyle: 'preserve-3d' }}
            animate={
              mode === 'carousel'
                ? slotStyles[getSlotIndices(1)!]
                : mode === 'orbit'
                ? { x: [0, -10, 0, 10, 0], y: [0, 10, 0, -10, 0] }
                : { y: [0, -15, 0] }
            }
            transition={
              mode === 'carousel'
                ? { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
                : mode === 'orbit'
                ? getOrbitTransition(9)
                : getFloatTransition(0.25, 5.2)
            }
            // Absolute positioning presets for static flow, overridden naturally by carousel layout style animate tags
            className={`absolute w-full max-w-[440px] ${
              mode !== 'carousel' ? 'top-[170px] left-[45px] z-20' : ''
            }`}
          >
            <TiltCard rotateIntensity={6} translateIntensity={12}>
              {renderCard('plants')}
            </TiltCard>
          </motion.div>

          {/* AVEN MOCKUP */}
          <motion.div
            style={{ transformStyle: 'preserve-3d' }}
            animate={
              mode === 'carousel'
                ? slotStyles[getSlotIndices(2)!]
                : mode === 'orbit'
                ? { x: [0, 12, 0, -12, 0], y: [0, -8, 0, 8, 0] }
                : { y: [0, -20, 0] }
            }
            transition={
              mode === 'carousel'
                ? { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
                : mode === 'orbit'
                ? getOrbitTransition(6.5)
                : getFloatTransition(0.5, 4.8)
            }
            className={`absolute w-full max-w-[390px] ${
              mode !== 'carousel' ? 'top-[340px] right-2 xl:-right-6 z-30' : ''
            }`}
          >
            <TiltCard rotateIntensity={8} translateIntensity={15}>
              {renderCard('aven')}
            </TiltCard>
          </motion.div>
          
        </div>
      </div>

      {/* 3. CONTEXTUAL AUDIO/VISUAL FEEDBACK LABELS */}
      <div className="w-full max-w-sm text-center relative z-20 -mt-2">
        <AnimatePresence mode="wait">
          {mode === 'float' && (
            <motion.p
              key="float-label"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-[10px] font-mono text-stone-500 flex items-center justify-center gap-1.5"
            >
              <Sparkles size={11} className="text-amber-600 animate-pulse" />
              <span>Digloff: Crea, diseña, escala y automatiza todos tus servicios.</span>
            </motion.p>
          )}

          {mode === 'orbit' && (
            <motion.p
              key="orbit-label"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-[10px] font-mono text-stone-500 flex items-center justify-center gap-1.5"
            >
              <Orbit size={11} className="text-stone-800 animate-spin-slow" />
              <span>Órbita Circular: Float bidimensional continuo trazando trayectorias elípticas.</span>
            </motion.p>
          )}

          {mode === 'carousel' && (
            <motion.div
              key="carousel-label"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="flex flex-col items-center gap-2"
            >
              <p className="text-[10px] font-mono text-stone-500">
                Rotación 3D: Intercambio circular de capas y profundidades de arriba a abajo.
              </p>
              
              {/* Desktop Carousel Action Bar */}
              <div className="hidden md:flex items-center gap-4 bg-[#f0eadd]/90 border border-[#dfd6c3] px-4 py-1.5 rounded-full shadow-xs">
                <button
                  onClick={handlePrev}
                  className="text-stone-600 hover:text-stone-900 p-0.5 rounded transition-transform active:scale-90 cursor-pointer"
                  title="Anterior"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="text-stone-600 hover:text-stone-900 p-1 rounded transition-colors cursor-pointer flex items-center gap-1 text-[9px] font-bold tracking-wider font-sans uppercase"
                >
                  {isPlaying ? (
                    <>
                      <Pause size={10} fill="currentColor" /> Pause
                    </>
                  ) : (
                    <>
                      <Play size={10} fill="currentColor" /> Play
                    </>
                  )}
                </button>
                <button
                  onClick={handleNext}
                  className="text-stone-600 hover:text-stone-900 p-0.5 rounded transition-transform active:scale-90 cursor-pointer"
                  title="Siguiente"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
