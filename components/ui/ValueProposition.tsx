'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Film, Code2, LineChart } from 'lucide-react';

const GOLD = '#D4AF37';

const PROPOSITIONS = [
  {
    icon: BrainCircuit,
    title: 'Psychological Hacks',
    description:
      "We don't just guess what looks good. Every color, layout, and interaction is strategically engineered to trigger human behavior and build instant trust.",
    accent: 'from-[#D4AF37]/20 to-[#D4AF37]/5',
    dark: false,
    // Panel gradient colors — inspired by reference, adapted to brand palette
    stripGradient: 'linear-gradient(180deg, #c9920a 0%, #d4af37 60%, #e8c84a 100%)',
    stripAccent: '#f0d060',
  },
  {
    icon: Film,
    title: 'Cinematic Magic',
    description:
      'Say goodbye to boring, static designs. We inject high-end, dynamic motion that makes your brand feel alive, premium, and absolutely impossible to ignore.',
    accent: 'from-neutral-900/90 to-neutral-800',
    dark: true,
    stripGradient: 'linear-gradient(180deg, #2a1f00 0%, #5c4300 60%, #7a5c00 100%)',
    stripAccent: '#a07820',
  },
  {
    icon: Code2,
    title: 'Flawless Ecosystems',
    description:
      'From the very first pixel to the final line of code, we architect the entire digital machine. We build end-to-end systems that scale right alongside your wildest ambitions.',
    accent: 'from-[#D4AF37]/15 to-transparent',
    dark: false,
    stripGradient: 'linear-gradient(180deg, #9a7000 0%, #b8920a 60%, #d4af37 100%)',
    stripAccent: '#d4af37',
  },
  {
    icon: LineChart,
    title: 'Data-Driven Scaling',
    description:
      "We don't just build it and leave. We continuously analyze user behavior, optimize funnels, and scale your brand's reach using hard data and proven growth mechanics.",
    accent: 'from-neutral-900/90 to-neutral-800',
    dark: true,
    stripGradient: 'linear-gradient(180deg, #1a1200 0%, #3d2e00 60%, #5c4400 100%)',
    stripAccent: '#8a6800',
  }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
} as const;


export default function ValueProposition() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section className="py-10 md:py-28 bg-white border-t border-black/5 relative z-20 overflow-hidden">
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .strip-arch {
          border-radius: 50% 50% 0 0 / 25% 25% 0 0;
        }
      `}</style>
      
      {/* Ambient top-glow */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'rgba(212,175,55,0.07)' }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-12">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] mb-3 md:mb-4" style={{ color: GOLD }}>
            Why Brand Magicz
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-neutral-900 leading-tight">
            Four Pillars of{' '}
            <span className="shimmer-gold">Dominance</span>
          </h2>
        </motion.div>

        {/* ── MOBILE: Pill-frame infographic layout ── */}
        <div className="md:hidden">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Outer pill frame */}
            <div
              className="relative rounded-[32px] p-3 mx-auto"
              style={{
                background: 'linear-gradient(135deg, #1a1200 0%, #0d0900 100%)',
                boxShadow: '0 0 0 2px rgba(212,175,55,0.35), 0 20px 60px rgba(0,0,0,0.5)',
                maxWidth: '420px',
              }}
            >
              {/* Three dots — left */}
              <div className="absolute left-[-28px] top-1/2 -translate-y-1/2 flex flex-col gap-2">
                {[0,1,2].map(d => (
                  <div key={d} className="w-2 h-2 rounded-full" style={{ background: 'rgba(212,175,55,0.35)' }} />
                ))}
              </div>
              {/* Three dots — right */}
              <div className="absolute right-[-28px] top-1/2 -translate-y-1/2 flex flex-col gap-2">
                {[0,1,2].map(d => (
                  <div key={d} className="w-2 h-2 rounded-full" style={{ background: 'rgba(212,175,55,0.35)' }} />
                ))}
              </div>

              {/* Inner dark inset */}
              <div
                className="rounded-[24px] overflow-hidden"
                style={{
                  background: '#0a0806',
                  boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.6)',
                }}
              >
                {/* 4 strips side by side */}
                <div className="flex">
                  {PROPOSITIONS.map((prop, i) => {
                    const isActive = activeCard === i;
                    return (
                      <button
                        key={i}
                        suppressHydrationWarning
                        onClick={() => setActiveCard(isActive ? null : i)}
                        className="relative flex-1 flex flex-col items-center pt-2 pb-4 focus:outline-none"
                        style={{
                          borderRight: i < 3 ? '1px solid rgba(212,175,55,0.1)' : 'none',
                        }}
                      >
                        {/* Arch top shape */}
                        <div
                          className="absolute top-0 left-0 right-0 strip-arch"
                          style={{
                            height: '60px',
                            background: isActive
                              ? prop.stripGradient
                              : 'linear-gradient(180deg, rgba(212,175,55,0.12) 0%, transparent 100%)',
                            transition: 'background 0.35s ease',
                          }}
                        />

                        {/* Circle number badge */}
                        <div
                          className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center text-sm font-black mt-1 mb-5 shadow-lg"
                          style={{
                            background: isActive
                              ? '#fff'
                              : 'rgba(212,175,55,0.15)',
                            border: `2px solid ${isActive ? prop.stripAccent : 'rgba(212,175,55,0.3)'}`,
                            color: isActive ? '#0a0806' : GOLD,
                            boxShadow: isActive ? `0 0 16px ${prop.stripAccent}80` : 'none',
                            transition: 'all 0.35s ease',
                          }}
                        >
                          {i + 1}
                        </div>

                        {/* Icon */}
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 transition-all duration-300"
                          style={{
                            background: isActive
                              ? `${prop.stripAccent}22`
                              : 'rgba(255,255,255,0.04)',
                            border: `1px solid ${isActive ? prop.stripAccent + '50' : 'rgba(255,255,255,0.08)'}`,
                          }}
                        >
                          <prop.icon size={16} color={isActive ? prop.stripAccent : 'rgba(212,175,55,0.5)'} />
                        </div>

                        {/* Title */}
                        <p
                          className="text-center text-[9px] font-black uppercase tracking-wide leading-tight px-1 transition-colors duration-300"
                          style={{ color: isActive ? prop.stripAccent : 'rgba(255,255,255,0.5)' }}
                        >
                          {prop.title}
                        </p>

                        {/* Active indicator bar */}
                        <div
                          className="absolute bottom-0 left-2 right-2 rounded-full transition-all duration-300"
                          style={{
                            height: '2px',
                            background: isActive ? prop.stripGradient : 'transparent',
                          }}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Description panel — expands below on tap */}
                <AnimatePresence>
                  {activeCard !== null && (
                    <motion.div
                      key={activeCard}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      {(() => {
                        const ActiveIcon = PROPOSITIONS[activeCard].icon;
                        const accentColor = PROPOSITIONS[activeCard].stripAccent;
                        return (
                        <div
                          className="mx-3 mb-3 rounded-2xl p-4"
                          style={{
                            background: `linear-gradient(135deg, ${accentColor}15 0%, rgba(255,255,255,0.03) 100%)`,
                            border: `1px solid ${accentColor}30`,
                          }}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <ActiveIcon size={14} color={accentColor} />
                          <p
                            className="text-[10px] font-black uppercase tracking-widest"
                            style={{ color: accentColor }}
                          >
                            {PROPOSITIONS[activeCard].title}
                          </p>
                        </div>
                        <p className="text-white/70 text-[11px] leading-relaxed">
                          {PROPOSITIONS[activeCard].description}
                        </p>
                        </div>
                        );
                      })()}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Tap hint below */}
            <p className="text-center text-[10px] font-bold uppercase tracking-widest mt-4"
              style={{ color: 'rgba(212,175,55,0.4)' }}>
              Tap a pillar to explore
            </p>
          </motion.div>
        </div>

        {/* ── DESKTOP: Original grid layout ── */}
        <motion.div
          className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {PROPOSITIONS.map((prop, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`relative flex flex-col gap-6 p-8 rounded-3xl overflow-hidden border group cursor-default ${
                prop.dark
                  ? 'border-[#D4AF37]/20 bg-neutral-900'
                  : 'border-[#D4AF37]/15 bg-white hover:border-[#D4AF37]/40'
              }`}
              style={{
                boxShadow: prop.dark
                  ? '0 20px 50px rgba(0,0,0,0.25)'
                  : '0 4px 24px rgba(0,0,0,0.04)',
              }}
            >
              {/* BG gradient overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${prop.accent} pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Icon */}
              <div
                className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                style={{
                  background: prop.dark ? 'rgba(212,175,55,0.12)' : 'rgba(212,175,55,0.1)',
                  border: `1px solid rgba(212,175,55,0.3)`,
                  boxShadow: 'inset 0 0 20px rgba(212,175,55,0.1)',
                }}
              >
                <prop.icon size={26} color={GOLD} />
              </div>

              {/* Text */}
              <div className="relative z-10">
                <h3
                  className={`text-xl font-bold mb-3 ${
                    prop.dark ? 'text-white' : 'text-neutral-900'
                  }`}
                >
                  {prop.title}
                </h3>
                <p
                  className={`leading-relaxed text-sm ${
                    prop.dark ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  {prop.description}
                </p>
              </div>

              {/* Gold line accent at bottom */}
              <div
                className="absolute bottom-0 left-8 right-8 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg,transparent,${GOLD},transparent)` }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
