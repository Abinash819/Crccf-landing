import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Terminal } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero.png"
          alt="Cyber Guardian"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
        
        {/* Animated Particles / Glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent opacity-20 blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-highlight opacity-10 blur-[100px] animate-pulse-glow" />
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-3xl">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="px-3 py-1 bg-accent/20 border border-accent/30 rounded-full text-accent text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <ShieldAlert className="w-3 h-3" />
              Advanced Security Protocol Active
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight uppercase italic"
          >
            Defending the <span className="text-accent underline-offset-8 decoration-accent/30">Digital World</span> <br />
            From Cyber Threats
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl"
          >
            Advanced cybercrime protection, monitoring, and intelligence solutions for modern businesses. We stay ahead of the threats so you can stay ahead of the game.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-wrap gap-4"
          >
            <button className="btn-primary flex items-center gap-2 text-lg px-8">
              Get Protected
            </button>
            <button className="btn-secondary flex items-center gap-2 text-lg px-8">
              <Terminal className="w-5 h-5" />
              Learn More
            </button>
          </motion.div>

          {/* Stats / Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-16 flex gap-12 border-t border-white/10 pt-10"
          >
            <div>
              <div className="text-3xl font-black text-white">99.9%</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">Threat Mitigation</div>
            </div>
            <div>
              <div className="text-3xl font-black text-white">24/7</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">Active Monitoring</div>
            </div>
            <div>
              <div className="text-3xl font-black text-white">10M+</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">Cyber Attacks Blocked</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Cyber Lines */}
      <div className="absolute bottom-0 right-0 w-1/3 h-full pointer-events-none z-1 overflow-hidden opacity-30">
        <svg viewBox="0 0 400 800" className="w-full h-full text-accent/20 stroke-current fill-none">
          <path d="M 0 100 L 200 100 L 250 150 L 400 150" />
          <path d="M 0 200 L 150 200 L 200 250 L 400 250" />
          <path d="M 0 400 L 250 400 L 300 450 L 400 450" />
          <path d="M 0 600 L 100 600 L 150 650 L 400 650" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
