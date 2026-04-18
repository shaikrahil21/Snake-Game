import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Radio, Gamepad2, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white relative flex flex-col font-sans selection:bg-neon-cyan selection:text-black overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-cyan/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-pink/5 rounded-full blur-[120px] animate-pulse delay-1000" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]" />
      </div>

      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center border-b border-white/5 backdrop-blur-md">
        <div className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg neon-border-cyan flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Zap className="w-6 h-6 neon-text-cyan" />
          </div>
          <div>
            <h1 className="text-xl font-mono font-bold tracking-tighter uppercase neon-text-cyan leading-none">Neon Pulse</h1>
            <p className="text-[10px] text-neutral-500 uppercase tracking-widest mt-1">Experimental Audio-Gaming Lab</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-[10px] font-mono uppercase tracking-widest text-neutral-400">
             <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-ping" />
             System Stable
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 p-8 overflow-y-auto">
        
        {/* Left Side: Game Info / Branding (Visual fluff for "Lab" feel) */}
        <div className="hidden xl:flex flex-col gap-8 w-64 opacity-50">
          <section className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-neon-cyan">
              <Gamepad2 className="w-4 h-4" />
              Game Specs
            </div>
            <div className="space-y-2 border-l border-neutral-800 pl-4 py-1">
              <div className="text-[10px] font-mono text-neutral-500">ENGINE: VIRTUAL_GRID v2.4</div>
              <div className="text-[10px] font-mono text-neutral-500">REFRESH: 60FPS_TARGET</div>
              <div className="text-[10px] font-mono text-neutral-500">LATENCY: NULL_PROC</div>
            </div>
          </section>

          <section className="space-y-4">
             <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-neon-pink">
              <Radio className="w-4 h-4" />
              Audio Link
            </div>
            <div className="space-y-2 border-l border-neutral-800 pl-4 py-1">
              <div className="text-[10px] font-mono text-neutral-500">BITRATE: LOSSLESS_FLAC</div>
              <div className="text-[10px] font-mono text-neutral-500">SYNC: AI_OPTIMIZED</div>
            </div>
          </section>
        </div>

        {/* Center: Snake Game */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 max-w-2xl w-full flex justify-center"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Side: Music Player */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:w-[400px] w-full flex justify-center"
        >
          <MusicPlayer />
        </motion.div>
      </main>

      {/* Footer / Status Bar */}
      <footer className="relative z-10 p-4 border-t border-white/5 flex justify-between items-center bg-black/50 backdrop-blur-sm">
        <div className="text-[9px] font-mono text-neutral-600 uppercase tracking-[0.3em]">
          User Session: {new Date().toLocaleTimeString()} :: Asia/SE1
        </div>
        <div className="flex items-center gap-4">
           <div className="text-[9px] font-mono text-neon-cyan uppercase tracking-[0.3em]">
            Connection Peer-to-Peer
          </div>
           <div className="text-[9px] font-mono text-neutral-600 uppercase tracking-[0.3em]">
            v1.0.4-NEON
          </div>
        </div>
      </footer>
    </div>
  );
}

