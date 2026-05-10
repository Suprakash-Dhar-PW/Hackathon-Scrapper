import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 glassmorphism border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="bg-gradient-to-r from-primary to-secondary p-1.5 rounded-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              HackRadar <span className="text-primary">AI</span>
            </span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex space-x-8"
          >
            <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Dashboard</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Hackathons</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">API Docs</a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <button className="bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium transition-all border border-white/10">
              Sign In
            </button>
          </motion.div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
