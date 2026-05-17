'use client';
import { motion } from 'framer-motion';
import { Crown, Sparkles, CheckCircle2 } from 'lucide-react';
import { brandMasterPackage } from '@/app/packages/data';

export default function BrandMasterSection() {
  return (
    <section className="py-8 md:py-32 bg-[#0a0806] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#FFD500]/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10">
        <div className="text-center mb-6 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFD500]/10 border border-[#FFD500]/20 mb-3 md:mb-6"
          >
            <Crown size={14} className="text-[#FFD500]" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD500]">The Ultimate Solution</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl md:text-7xl font-black tracking-tight text-white leading-tight mb-4 md:mb-6"
          >
            One Package. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD500] to-[#F5E17A]">Infinite Dominance.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="hidden md:block text-white/50 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            {brandMasterPackage.description}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-[#111] border-2 border-[#FFD500]/30 rounded-3xl md:rounded-[3.5rem] p-5 md:p-16 overflow-hidden group shadow-[0_0_100px_rgba(255,213,0,0.1)]"
        >
          {/* Animated background elements */}
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Crown size={200} className="text-[#FFD500]" />
          </div>

          <div className="grid lg:grid-cols-5 gap-4 md:gap-12 items-center">
            <div className="lg:col-span-2 space-y-3 md:space-y-8">
              <h3 className="text-2xl md:text-4xl font-black text-white">Brand Master</h3>
              <div className="space-y-2 md:space-y-4">
                <p className="text-[#FFD500] font-bold text-xs uppercase tracking-widest">Everything Included:</p>
                <div className="flex flex-col gap-1.5 md:gap-3">
                    {brandMasterPackage.features.map((feat, i) => (
                        <div key={i} className={`flex items-center gap-2 text-white/80 ${i >= 5 ? 'hidden md:flex' : ''}`}>
                            <CheckCircle2 size={12} className="text-[#FFD500] shrink-0" />
                            <span className="text-[11px] md:text-sm font-medium leading-tight">{feat}</span>
                        </div>
                    ))}
                    <p className="md:hidden text-[10px] font-bold uppercase tracking-widest mt-1" style={{ color: 'rgba(255,213,0,0.4)' }}>
                      + {brandMasterPackage.features.length - 5} more included
                    </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col justify-center items-center lg:items-end text-center lg:text-right">
              <div className="mb-4 md:mb-10">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-4">Investment in Excellence</p>
                <div className="flex items-center justify-center lg:justify-end gap-4 mb-2">
                    <span className="text-3xl md:text-8xl font-black text-white tracking-tighter">Custom</span>
                </div>
                <p className="text-white/40 text-sm font-medium">Bespoke Monthly Retainer Based on Scale</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                <button 
                   suppressHydrationWarning
                   onClick={() => window.location.href = '/contact?subject=Brand%20Master&intent=elite-partnership&source=homepage'}
                   className="px-6 py-3 md:px-12 md:py-5 rounded-xl md:rounded-2xl bg-gradient-to-r from-[#FFD500] to-[#E5A800] text-black font-black text-xs md:text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#FFD500]/20 flex items-center justify-center gap-2"
                >
                  <Sparkles size={18} />
                  {brandMasterPackage.cta}
                </button>
                <button 
                   suppressHydrationWarning
                   onClick={() => window.location.href = '/packages'}
                   className="px-6 py-3 md:px-12 md:py-5 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-xs md:text-sm hover:bg-white/10 transition-all flex items-center justify-center"
                >
                  View Tiered Plans
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
