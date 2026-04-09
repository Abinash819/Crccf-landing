import React from 'react';
import { motion } from 'framer-motion';

const Partners = () => {
  const partners = [
    { name: 'TechGuard', icon: '🛡️' },
    { name: 'CyberFlow', icon: '🌊' },
    { name: 'NexusDef', icon: '🕸️' },
    { name: 'SecureCore', icon: '🔒' },
    { name: 'TitanShield', icon: '⚔️' },
    { name: 'AegisNet', icon: '📡' },
    { name: 'FortifyAI', icon: '🧠' },
    { name: 'SentinelX', icon: '👁️' },
  ];

  const marqueePartners = [...partners, ...partners]; // Double for seamless loop

  return (
    <section className="py-20 bg-secondary/30 relative overflow-hidden flex flex-col items-center">
      <div className="container mx-auto px-6 mb-12 text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-slate-400 uppercase tracking-[0.4em] text-xs font-bold"
        >
          We are protecting our partners
        </motion.h2>
      </div>

      <div className="w-full relative flex overflow-hidden group">
        <div className="animate-infinite-scroll flex gap-20 items-center justify-center min-w-full hover:[animation-play-state:paused] pointer-events-auto">
          {marqueePartners.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              className="flex items-center gap-4 group/item grayscale hover:grayscale-0 transition-all duration-500"
            >
              <span className="text-4xl">{partner.icon}</span>
              <span className="text-2xl font-black text-slate-500 group-hover/item:text-white uppercase tracking-tighter italic transition-colors">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Side Fades */}
      <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />
    </section>
  );
};

export default Partners;
