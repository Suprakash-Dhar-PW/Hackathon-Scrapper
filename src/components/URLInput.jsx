import React, { useState } from 'react';
import { Sparkles, Command } from 'lucide-react';

const URLInput = ({ onAnalyze }) => {
  const [url, setUrl] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url);
      setUrl('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative group w-full max-w-2xl mx-auto">
      {/* Animated glow behind input */}
      <div className={`absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-2xl blur-lg opacity-40 group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-gradient ${isFocused ? 'opacity-100 blur-xl duration-200' : ''}`} style={{ backgroundSize: '200% 200%' }}></div>
      
      <div className="relative flex items-center bg-[#050505]/90 backdrop-blur-xl rounded-2xl border border-white/10 p-2 shadow-2xl transition-all duration-300">
        <div className="pl-4 pr-2 text-primary animate-pulse">
          <Command className="w-5 h-5" />
        </div>
        
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Paste Devfolio, Luma, or Unstop URL..."
          className="w-full bg-transparent border-none text-white placeholder-gray-500 focus:outline-none focus:ring-0 py-3 text-lg"
          required
        />
        
        <button
          type="submit"
          disabled={!url.trim()}
          className="flex items-center gap-2 bg-white text-black font-semibold px-6 py-3 rounded-xl hover:bg-gray-200 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shadow-[0_0_20px_rgba(255,255,255,0.3)]"
        >
          <Sparkles className="w-4 h-4 text-black" />
          <span>Extract AI</span>
        </button>
      </div>
    </form>
  );
};

export default URLInput;
