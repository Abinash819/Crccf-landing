import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Partners from './components/Partners';
import Footer from './components/Footer';

function App() {
  // Smooth scroll logic for cinematic feel
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen bg-primary selection:bg-accent/40 selection:text-white">
      {/* Background Cyber Grid */}
      <div className="fixed inset-0 z-[-1] pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      </div>

      <Navbar />
      
      <main>
        <Hero />
        
        {/* About / Context Section (Subtle) */}
        <section id="about" className="py-20 bg-primary flex justify-center text-center">
          <div className="container mx-auto px-6 max-w-4xl">
            <span className="text-accent text-xs font-bold uppercase tracking-[0.5em] mb-4 block">Our Mission</span>
            <p className="text-2xl md:text-3xl font-medium text-slate-300 leading-relaxed italic">
              "We provide a unified defense layer against evolving digital threats, combining human intelligence with autonomous response systems to ensure absolute zero-day coverage."
            </p>
          </div>
        </section>

        <Features />
        
        <Partners />
        
        {/* Contact / CTA section before footer */}
        <section id="contact" className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-accent/5" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="glass-card p-12 md:p-20 flex flex-col items-center text-center gap-8">
              <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">
                Ready to <span className="text-accent underline underline-offset-8 decoration-accent/30">Secure</span> your future?
              </h2>
              <p className="text-slate-400 text-lg max-w-xl">
                Contact our elite security experts today for a comprehensive vulnerability assessment and tailored defense strategy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary text-xl px-12 py-4">
                  Request Security Audit
                </button>
                <button className="btn-secondary text-xl px-12 py-4">
                  Talk to an Expert
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
