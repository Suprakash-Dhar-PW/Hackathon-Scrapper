import React from 'react';
import { motion } from 'framer-motion';
import URLInput from './URLInput';
import { Zap, Shield, Search, Cpu } from 'lucide-react';

const HeroSection = ({ onAnalyze }) => {
  return (
    <div className="relative pt-32 pb-20 sm:pt-48 sm:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-[95vh]">
      {/* Premium Background Elements */}
      <div className="absolute inset-0 bg-grid-premium z-0"></div>
      <div className="blur-orb orb-primary top-1/4 -left-20 animate-float"></div>
      <div className="blur-orb orb-secondary bottom-1/4 -right-20 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-0 opacity-80"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass-container text-white text-xs font-black mb-10 border border-white/10 hover:border-primary/50 transition-all cursor-default group"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary shadow-[0_0_10px_rgba(99,102,241,0.8)]"></span>
          </span>
          <span className="tracking-[0.2em] uppercase opacity-80 group-hover:opacity-100 transition-opacity">HackRadar AI v2.0 Global</span>
          <div className="h-4 w-px bg-white/20 mx-1"></div>
          <span className="text-primary-light">LIVE RADAR</span>
        </motion.div>

        {/* Main Headline */}
        <div className="relative mb-8">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-6xl sm:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] uppercase italic"
          >
            Decode <br className="hidden sm:block" />
            <span className="animate-text-shimmer">Signals.</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 2, delay: 1 }}
            className="absolute -top-10 -right-10 hidden lg:block"
          >
            <div className="text-[150px] font-black text-white/5 select-none tracking-tighter">AI</div>
          </motion.div>
        </div>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-lg sm:text-xl text-gray-400 mb-16 font-medium tracking-tight leading-relaxed"
        >
          The world's most advanced AI engine for real-time hackathon discovery. <br className="hidden sm:block" />
          Paste any URL. Extract intelligence. Build the future.
        </motion.p>

        {/* Input Component with Glow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="w-full relative group"
        >
          <div className="absolute -inset-4 bg-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          <URLInput onAnalyze={onAnalyze} />
        </motion.div>
        
        {/* Supported Platforms with Animated Reveal */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="mt-24 pt-12 border-t border-white/5"
        >
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.4em] mb-10 font-black">Supported Intelligence Nodes</p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="flex items-center gap-2 group cursor-default">
              <Zap className="w-5 h-5 text-yellow-500 group-hover:animate-pulse" />
              <span className="text-xl font-black tracking-tighter uppercase italic group-hover:text-white transition-colors">devfolio</span>
            </div>
            <div className="flex items-center gap-2 group cursor-default">
              <Shield className="w-5 h-5 text-blue-500 group-hover:animate-pulse" />
              <span className="text-xl font-black tracking-tighter uppercase italic group-hover:text-white transition-colors">luma</span>
            </div>
            <div className="flex items-center gap-2 group cursor-default">
              <Search className="w-5 h-5 text-emerald-500 group-hover:animate-pulse" />
              <span className="text-xl font-black tracking-tighter uppercase italic group-hover:text-white transition-colors">unstop</span>
            </div>
            <div className="flex items-center gap-2 group cursor-default">
              <Cpu className="w-5 h-5 text-purple-500 group-hover:animate-pulse" />
              <span className="text-xl font-black tracking-tighter uppercase italic group-hover:text-white transition-colors">mlh</span>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default HeroSection;
