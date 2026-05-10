import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Tag, Hash } from 'lucide-react';

const CustomFilterInput = ({ onAddFilter, onRemoveFilter, filters }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() && !filters.includes(inputValue.trim())) {
      onAddFilter(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="relative group">
        <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add custom interest (e.g. Fintech, Solana)..."
          className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-sm font-medium focus:outline-none focus:border-primary/50 focus:bg-white/[0.05] transition-all placeholder:text-gray-600"
        />
        <button
          type="submit"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-primary/20 hover:bg-primary/40 rounded-xl border border-primary/30 text-primary transition-all"
        >
          <Plus className="w-4 h-4" />
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        <AnimatePresence>
          {filters.map((filter) => (
            <motion.div
              key={filter}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-[11px] font-black uppercase tracking-wider group"
            >
              <Tag className="w-3 h-3" />
              {filter}
              <button
                onClick={() => onRemoveFilter(filter)}
                className="hover:text-white transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CustomFilterInput;
