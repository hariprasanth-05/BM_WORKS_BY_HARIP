'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const LOGOS = [
  "ammaaura logo.png",
  "bangalore event celebrations logo.png",
  "bansal classes college.png",
  "boscoss college logo.png",
  "candles lifestyle logo.png",
  "embassy college logo.png",
  "filup logo.png",
  "gk homes logo.png",
  "glowa naturals logo.png",
  "green nest logo.png",
  "jesse college logo.png",
  "kurryzo logo.png",
  "medloogle logo.png",
  "menorah holiday logo.png",
  "momasu logo.png",
  "o2saver logo.png",
  "organic shoppe logo.png",
  "papauni logo.png",
  "pick your career logo.png",
  "pick your college logo.png",
  "pick your house logo.png",
  "professional home care logo.png",
  "punarvasu pu college logo.png",
  "reecoach logo.png",
  "reework.png",
  "royal residiency logo.png",
  "ruva logo.png",
  "second sigmoid logo.png",
  "smart city logo.png",
  "sr motors logo.png",
  "st pets and aquarium logo.png",
  "star gift shop logo.png",
  "tet mentor logo.png",
  "the digi code logo.png",
  "triomentor logo.png",
  "vagdevi logo.png",
  "velocitech logo.png",
  "vet college logo.png",
  "village wings logo.png",
  "vvs pu college logo.png"
];

export default function AuthorityMarquee() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const anyHovered = hoveredIdx !== null;

  return (
    <section className="relative py-6 md:py-8 overflow-hidden" style={{ background: '#0a0806' }}>
      <style>{`
        @keyframes custom-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes custom-marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .marquee-track {
          animation: custom-marquee 45s linear infinite;
          width: max-content;
        }
        .marquee-track-reverse {
          animation: custom-marquee-reverse 45s linear infinite;
          width: max-content;
        }
        .marquee-track.is-paused {
          animation-play-state: paused;
        }
      `}</style>

      {/* Top gold rule */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(212,175,55,0.4),transparent)' }} />
      {/* Bottom gold rule */}
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(212,175,55,0.4),transparent)' }} />

      {/* Label */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-4 md:mb-6 px-4"
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.28em]"
          style={{ color: 'rgba(212,175,55,0.55)' }}>
          Trusted by 30+ Visionary Startups &amp; Enterprises across India
        </p>
      </motion.div>

      {/* MOBILE VIEW (Two Rows, Black & White, No Interaction) */}
      <div className="flex flex-col gap-3 md:hidden relative overflow-x-hidden pb-2">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right,#0a0806,transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left,#0a0806,transparent)' }} />

        {/* Row 1: Left to Right */}
        <div
          className="flex gap-2 shrink-0 marquee-track-reverse"
          style={{ willChange: 'transform' }}
        >
          {[...LOGOS.slice(0, 20), ...LOGOS.slice(0, 20)].map((logo, i) => (
            <div
              key={`row1-${i}`}
              className="relative shrink-0 h-12 w-28 px-3 py-1.5 rounded-2xl overflow-hidden flex items-center justify-center pointer-events-none"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              <div
                className="relative w-full h-full"
                style={{ opacity: 0.4, filter: 'grayscale(100%)' }}
              >
                <Image
                  src={`/clients logo/${logo}`}
                  alt={logo.replace('.png', '')}
                  fill
                  sizes="112px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: Right to Left */}
        <div
          className="flex gap-2 shrink-0 marquee-track"
          style={{ willChange: 'transform' }}
        >
          {[...LOGOS.slice(20, 40), ...LOGOS.slice(20, 40)].map((logo, i) => (
            <div
              key={`row2-${i}`}
              className="relative shrink-0 h-12 w-28 px-3 py-1.5 rounded-2xl overflow-hidden flex items-center justify-center pointer-events-none"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              <div
                className="relative w-full h-full"
                style={{ opacity: 0.4, filter: 'grayscale(100%)' }}
              >
                <Image
                  src={`/clients logo/${logo}`}
                  alt={logo.replace('.png', '')}
                  fill
                  sizes="112px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DESKTOP VIEW (Single Row, Interactive) */}
      <div className="relative hidden md:flex overflow-x-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right,#0a0806,transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left,#0a0806,transparent)' }} />

        {/* The scrolling strip */}
        <div
          className={`flex gap-1 shrink-0 marquee-track ${anyHovered ? 'is-paused' : ''}`}
          style={{ willChange: 'transform' }}
        >
          {[...LOGOS, ...LOGOS].map((logo, i) => {
            const isHovered = hoveredIdx === i;

            return (
              <div
                key={`desktop-${i}`}
                className="relative shrink-0 h-20 w-40 px-4 py-2 rounded-3xl overflow-hidden flex items-center justify-center cursor-pointer"
                style={{
                  background: isHovered ? 'rgba(212,175,55,0.08)' : 'rgba(255,255,255,0.02)',
                  border: isHovered ? '1px solid rgba(212,175,55,0.5)' : '1px solid rgba(255,255,255,0.04)',
                  boxShadow: isHovered ? '0 0 20px rgba(212,175,55,0.2)' : 'none',
                  transform: isHovered ? 'scale(1.12)' : 'scale(1)',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <div
                  className="relative w-full h-full"
                  style={{
                    opacity: anyHovered ? (isHovered ? 1 : 0.2) : 0.4,
                    filter: isHovered ? 'grayscale(0%)' : 'grayscale(100%)',
                    transition: 'opacity 0.25s ease, filter 0.25s ease',
                  }}
                >
                  <Image
                    src={`/clients logo/${logo}`}
                    alt={logo.replace('.png', '')}
                    fill
                    sizes="160px"
                    className="object-contain"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
