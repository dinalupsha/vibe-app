'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NeuralMesh from '@/components/NeuralMesh';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export default function Home() {
  const [isActive, setIsActive] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Parallax mouse tracking
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleMouseMove = (e: MouseEvent) => {
      const rx = (e.clientX / window.innerWidth) - 0.5; // range [-0.5, 0.5]
      const ry = (e.clientY / window.innerHeight) - 0.5; // range [-0.5, 0.5]
      setMousePos({ x: rx, y: ry });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Global click ripple handler
  const handleGlobalClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const newRipple = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
    };
    setRipples((prev) => [...prev, newRipple]);
  };

  // Parallax style helpers
  const getParallaxStyle = (depth: number) => {
    return {
      transform: `translate3d(${mousePos.x * depth}px, ${mousePos.y * depth}px, 0)`,
      transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    };
  };

  return (
    <div 
      onClick={handleGlobalClick} 
      className="relative min-h-screen w-full overflow-hidden select-none cursor-default"
    >
      {/* Dynamic Canvas Background */}
      <NeuralMesh />

      {/* Ripple Wave Render Container */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            initial={{
              position: 'fixed',
              left: ripple.x,
              top: ripple.y,
              x: '-50%',
              y: '-50%',
              width: 0,
              height: 0,
              borderRadius: '50%',
              border: '2px solid #00f0ff',
              boxShadow: '0 0 15px #00f0ff, inset 0 0 10px #00f0ff',
              opacity: 0.8,
              pointerEvents: 'none',
              zIndex: 40,
            }}
            animate={{
              width: '650px',
              height: '650px',
              opacity: 0,
              border: '1px solid #ff007f',
              boxShadow: '0 0 30px #ff007f, inset 0 0 15px #ff007f',
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            onAnimationComplete={() => {
              setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
            }}
          />
        ))}
      </AnimatePresence>

      {/* Main Content Layout */}
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-between p-6 md:p-12">
        {/* Top Status Bar */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={getParallaxStyle(8)}
          className="w-full max-w-6xl flex justify-between items-center border-b border-neon-cyan/20 pb-4 font-mono text-xs tracking-widest text-neon-cyan/80 pointer-events-auto"
        >
          <div>
            <span className="text-neon-pink font-bold font-display">SYSTEM_RUN: </span>
            <span>VIBE_OS_v1.0.4</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="glow-text-cyan font-semibold">ONLINE</span>
          </div>
        </motion.div>

        {/* Hero Section */}
        <div className="flex flex-col items-center justify-center my-auto text-center max-w-4xl py-12">
          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={getParallaxStyle(12)}
            className="font-mono text-xs tracking-[0.3em] uppercase text-neon-pink mb-4 glow-text-pink font-bold"
          >
            Neural Synth Interface
          </motion.p>

          {/* Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={getParallaxStyle(30)}
            className="font-display text-4xl md:text-7xl font-extrabold uppercase tracking-tight leading-none mb-8"
          >
            <span className="bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,0,127,0.15)]">
              {isActive ? "Vibe Activated" : "Start the Vibe"}
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            style={getParallaxStyle(18)}
            className="text-gray-400 text-sm md:text-lg max-w-xl mb-12 font-sans leading-relaxed pointer-events-auto"
          >
            {isActive 
              ? "Connection established. Cybernetic frequencies synced. Modulating synth harmonics to match your brainwave activity."
              : "Connect to the digital grid. Experience immersive synthwave aesthetics, neon visuals, and high-fidelity soundscapes."
            }
          </motion.p>

          {/* Glow Button */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={getParallaxStyle(25)}
            className="relative group mb-12 pointer-events-auto"
          >
            {/* External glow shadow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan rounded-lg blur-md opacity-45 group-hover:opacity-100 transition duration-500 group-hover:duration-200"></div>
            
            <button 
              onClick={(e) => {
                e.stopPropagation(); // Prevent duplicate triggers on ripple
                setIsActive(!isActive);
              }}
              className="btn-vibe relative px-10 py-5 text-sm md:text-base font-bold min-w-[220px]"
            >
              {isActive ? "Disconnect Vibe" : "Start Vibe"}
            </button>
          </motion.div>

          {/* Visualizer (if active) */}
          <div className={`w-full max-w-xl h-24 flex items-end justify-center gap-1.5 mb-12 px-4 transition-all duration-500 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none h-0 mb-0'}`}>
            {isActive && [...Array(24)].map((_, i) => {
              const delay = (i % 6) * 0.1;
              const height = [40, 70, 95, 60, 80, 50, 90, 35, 75, 45, 65, 85][i % 12];
              return (
                <div
                  key={i}
                  style={{
                    height: `${height}%`,
                    animationDelay: `${delay}s`,
                    animationDuration: `${0.8 + (i % 5) * 0.1}s`
                  }}
                  className="w-1.5 md:w-2 bg-gradient-to-t from-neon-pink to-neon-cyan rounded-t animate-bounce"
                />
              );
            })}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mt-8 pointer-events-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              style={getParallaxStyle(15)}
              className="neon-card-cyan p-6 rounded-lg text-left relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neon-cyan/20 group-hover:border-neon-cyan/80 transition-all duration-300" />
              <div className="font-display text-lg font-bold tracking-wider text-neon-cyan mb-3 glow-text-cyan">
                01 // SYNTHESIZER
              </div>
              <p className="text-gray-400 font-sans text-xs md:text-sm leading-relaxed">
                Custom web synths driven by frequency modulation. Generate high fidelity background frequencies for ultimate coding focus.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              style={getParallaxStyle(20)}
              className="neon-card-pink p-6 rounded-lg text-left relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neon-pink/20 group-hover:border-neon-pink/80 transition-all duration-300" />
              <div className="font-display text-lg font-bold tracking-wider text-neon-pink mb-3 glow-text-pink">
                02 // RHYTHM GRID
              </div>
              <p className="text-gray-400 font-sans text-xs md:text-sm leading-relaxed">
                Modular rhythm pattern sequencer. Customize tempos, drum kits, and ambient beats designed to trigger neuro-resonance.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              style={getParallaxStyle(25)}
              className="neon-card-purple p-6 rounded-lg text-left relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neon-purple/20 group-hover:border-neon-purple/80 transition-all duration-300" />
              <div className="font-display text-lg font-bold tracking-wider text-neon-purple mb-3 glow-text-purple">
                03 // AMBIENT DECK
              </div>
              <p className="text-gray-400 font-sans text-xs md:text-sm leading-relaxed">
                Immersive background loops with customizable sound filters. Control rain patterns, cyber cafe chatter, or solar winds.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={getParallaxStyle(6)}
          className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-center border-t border-neon-cyan/10 pt-4 mt-12 font-mono text-[10px] tracking-widest text-gray-500 gap-4 pointer-events-auto"
        >
          <div>
            © 2026 VIBE_OS // ALL RIGHTS RESERVED
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neon-cyan transition-colors duration-300">GITHUB</a>
            <a href="#" className="hover:text-neon-pink transition-colors duration-300">DOCUMENTATION</a>
            <a href="#" className="hover:text-neon-purple transition-colors duration-300">ACCESS_KEY</a>
          </div>
        </motion.footer>
      </main>
    </div>
  );
}
