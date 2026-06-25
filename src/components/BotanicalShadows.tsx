import React from 'react';

export default function BotanicalShadows() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0" id="botanical-shadows">
      {/* Soft overlay gradient for warm lighting depth */}
      <div className="absolute inset-0 bg-radial-[circle_at_50%_50%] from-transparent via-transparent to-stone-500/5 mix-blend-multiply" />
      
      <svg
        className="absolute w-[800px] h-[800px] -top-10 -left-20 opacity-[0.09] text-stone-900 filter blur-[35px]"
        viewBox="0 0 500 500"
        fill="currentColor"
        aria-hidden="true"
      >
        <g transform="rotate(45 250 250)">
          {/* Main branch stem */}
          <path d="M250 50 C250 150 280 350 250 450" stroke="currentColor" strokeWidth="8" strokeLinecap="round" fill="none" />
          {/* Stem leaf shapes */}
          <path d="M250 100 C150 80 120 180 250 150 C380 180 350 80 250 100" />
          <path d="M253 170 C170 150 140 250 253 220 C366 250 336 150 253 170" />
          <path d="M250 240 C180 220 160 310 250 290 C340 310 320 220 250 240" />
          <path d="M251 310 C190 290 180 370 251 350 C322 370 312 290 251 310" />
          {/* Secondary shoots */}
          <path d="M252 190 Q150 190 100 120 C110 200 200 230 252 190" />
          <path d="M248 190 Q350 190 400 120 C390 200 300 230 248 190" />
          <path d="M252 270 Q160 280 110 210 C120 290 210 310 252 270" />
          <path d="M248 270 Q340 280 390 210 C380 290 290 310 248 270" />
        </g>
      </svg>

      <svg
        className="absolute w-[900px] h-[900px] -bottom-32 -left-40 opacity-[0.08] text-stone-950 filter blur-[42px]"
        viewBox="0 0 500 500"
        fill="currentColor"
        aria-hidden="true"
      >
        <g transform="rotate(-15 250 250)">
          {/* Dense base shadows */}
          <path d="M 200 450 C 150 300 100 200 50 150 C 100 250 150 350 250 450" />
          <path d="M 250 450 C 230 280 180 150 120 100 C 170 200 220 300 260 450" />
          <path d="M 250 450 C 310 300 350 200 420 120 C 380 220 330 320 270 450" />
          {/* Soft large palm leaf style */}
          <path d="M240 450 C240 200 400 100 450 50 C450 150 350 300 240 450" />
          <path d="M260 450 C280 250 420 150 480 80 C460 180 380 320 260 450" />
        </g>
      </svg>
      
      {/* Bottom right subtle foliage */}
      <svg
        className="absolute w-[650px] h-[650px] -bottom-20 -right-20 opacity-[0.06] text-stone-900 filter blur-[30px]"
        viewBox="0 0 500 500"
        fill="currentColor"
        aria-hidden="true"
      >
        <g transform="rotate(110 250 250)">
          <path d="M250 80 C180 50 140 150 250 180 C360 150 320 50 250 80" />
          <path d="M250 170 C160 140 120 240 250 270 C380 240 340 140 250 170" />
          <path d="M250 260 C170 230 140 320 250 350 C360 320 330 230 250 260" />
          <path d="M250 40 Q120 50 80 150 C120 150 200 120 250 40" />
          <path d="M250 40 Q380 50 420 150 C380 150 300 120 250 40" />
        </g>
      </svg>
    </div>
  );
}
