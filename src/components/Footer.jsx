import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Shield, Twitter, Linkedin, Github, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary pt-24 pb-12 relative overflow-hidden">
      {/* Top Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

      <div className="container mx-auto px-6">
        {/* Animated Lock Icon */}
        <div className="flex flex-col items-center mb-20">
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              boxShadow: [
                "0 0 20px rgba(181, 26, 43, 0.2)",
                "0 0 40px rgba(181, 26, 43, 0.5)",
                "0 0 20px rgba(181, 26, 43, 0.2)"
              ]
            }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center border border-accent/40 relative group cursor-pointer"
          >
            <Lock className="w-10 h-10 text-accent group-hover:scale-110 transition-transform" />
          </motion.div>
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent text-[10px] font-bold uppercase tracking-[0.5em] mt-4"
          >
            Encrypted Connection Established
          </motion.span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          {/* Left: Branding */}
          <div className="flex flex-col gap-6">
            <motion.div
              whileHover={{ y: -5 }}
              className="flex items-center gap-2 cursor-pointer w-fit"
            >
              <Shield className="w-8 h-8 text-accent" />
              <span className="text-xl font-black uppercase italic tracking-tighter">
                CR <span className="text-accent">Cyber</span> Crime
              </span>
            </motion.div>
            <p className="text-slate-400 max-w-xs leading-relaxed">
              Securing your digital future through advanced threat intelligence and autonomous defense systems.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
                <a key={i} href="#" className="p-2 border border-white/10 rounded-lg hover:bg-accent hover:border-accent transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Center: Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-8">Important Links</h4>
            <div className="grid grid-cols-1 gap-4">
              {['Terms & Conditions', 'Privacy Policy', 'Security Policy', 'Demo Link 1'].map((item) => (
                <a key={item} href="#" className="text-slate-400 hover:text-accent transition-colors w-fit">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Resources */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-8">Resources</h4>
            <div className="grid grid-cols-1 gap-4">
              {['Demo Link 2', 'Demo Link 3', 'Blog', 'Contact'].map((item) => (
                <a key={item} href="#" className="text-slate-400 hover:text-accent transition-colors w-fit">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Rights */}
        <div className="pt-12 border-t border-white/5 flex flex-col items-center gap-4">
          <p className="text-slate-500 text-xs uppercase tracking-widest text-center">
            © 2026 CR Cyber Crime Defence Foundation. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] text-slate-600 uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-slate-400">Security Audit: PASS</a>
            <a href="#" className="hover:text-slate-400">Status: OPERATIONAL</a>
            <a href="#" className="hover:text-slate-400">IP: 192.168.1.1</a>
          </div>
        </div>
      </div>

      {/* Background Decorative Blur */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent/5 blur-[120px] pointer-events-none" />
    </footer>
  );
};

export default Footer;
