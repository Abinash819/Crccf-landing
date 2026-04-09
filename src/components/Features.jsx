import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck, Fingerprint, Lock, Zap, Eye } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
      className="min-w-[320px] md:min-w-[400px] h-[500px] glass-card p-10 flex flex-col justify-end group relative overflow-hidden perspective-1000"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-500" />
      
      {/* Icon */}
      <div className="absolute top-10 left-10 p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-accent/20 group-hover:border-accent/40 transition-all duration-500">
        <Icon className="w-10 h-10 text-accent" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-3xl font-black mb-4 uppercase italic tracking-tighter group-hover:text-accent transition-colors duration-300">
          {title}
        </h3>
        <p className="text-slate-400 group-hover:text-slate-200 transition-colors duration-300">
          {description}
        </p>
      </div>

      {/* Animated Border */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent/30 rounded-2xl transition-all duration-500" />
    </motion.div>
  );
};

const Features = () => {
  const targetRef = useRef(null);
  const { scrollXProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const features = [
    {
      icon: Eye,
      title: "Threat Detection",
      description: "Advanced AI algorithms that identify and neutralize potential security breaches in real-time before they impact your network."
    },
    {
      icon: Fingerprint,
      title: "Fraud Prevention",
      description: "Comprehensive identity verification and behavioral analysis to protect your business and customers from sophisticated fraud attempts."
    },
    {
      icon: ShieldCheck,
      title: "Data Protection",
      description: "End-to-end encryption and secure storage solutions ensuring your sensitive information remains private and inaccessible to intruders."
    },
    {
      icon: Zap,
      title: "Incident Response",
      description: "Rapid recovery and forensics teams ready to react instantly to any security event, minimizing downtime and data loss."
    },
    {
      icon: Lock,
      title: "AI Monitoring",
      description: "24/7 autonomous monitoring of your digital footprint, detecting anomalies and emerging threats with predictive intelligence."
    }
  ];

  return (
    <section id="services" className="bg-primary py-24 relative overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="container mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-bold text-accent uppercase tracking-[0.3em] mb-4">Core Capabilities</h2>
          <h2 className="text-5xl md:text-6xl font-black uppercase italic tracking-tighter">
            Next-Gen Security <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-highlight">Infrastructure</span>
          </h2>
        </motion.div>
      </div>

      {/* Horizontal Scroll Area */}
      <div className="overflow-x-auto no-scrollbar pb-12">
        <div className="flex gap-8 px-6 md:px-[10%] w-max">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} index={i} />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 mt-12 flex justify-end">
        <motion.div
          animate={{ x: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-slate-500 text-sm flex items-center gap-2 uppercase font-bold tracking-widest"
        >
          Scroll to explore <span>→</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
