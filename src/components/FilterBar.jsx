import React from 'react';
import { motion } from 'framer-motion';
import { Filter, Zap, Globe, LayoutGrid, Sparkles } from 'lucide-react';

const FilterBar = ({ activeFilter, onFilterChange, keywords }) => {
  const categories = ['All', ...keywords];

  return (
    <div className="relative w-full">
      {/* Floating Glass Container */}
      <div className="flex items-center gap-2 p-1.5 bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[20px] overflow-x-auto no-scrollbar scroll-smooth shadow-2xl">
        
        {/* Label Icon */}
        <div className="flex items-center gap-3 px-5 py-2.5 border-r border-white/10 mr-2 shrink-0">
          <Filter className="w-4 h-4 text-primary" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Node Filter</span>
        </div>

        <div className="flex items-center gap-2 pr-4">
          {categories.map((category) => {
            const isActive = activeFilter === category;
            
            return (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onFilterChange(category)}
                className={`relative px-6 py-2.5 rounded-[14px] text-xs font-black uppercase tracking-widest transition-all duration-300 whitespace-nowrap overflow-hidden group ${
                  isActive 
                    ? 'text-white' 
                    : 'text-gray-500 hover:text-gray-300 bg-white/[0.02] hover:bg-white/[0.05] border border-transparent hover:border-white/10'
                }`}
              >
                {/* Active Indicator Background */}
                {isActive && (
                  <motion.div 
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-gradient-to-r from-primary via-primary-light to-secondary z-0"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                {/* Shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none"></div>

                <span className="relative z-10 flex items-center gap-2">
                  {category === 'All' && <LayoutGrid className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-gray-500'}`} />}
                  {category === 'AI' && <Zap className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-gray-500'}`} />}
                  {category === 'Web3' && <Globe className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-gray-500'}`} />}
                  {category === 'Startup' && <Sparkles className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-gray-500'}`} />}
                  {category}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Subtle Bottom Glow */}
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent blur-sm"></div>
    </div>
  );
};

export default FilterBar;
