import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeatureCards from './components/FeatureCards';
import FilterBar from './components/FilterBar';
import HackathonCard from './components/HackathonCard';
import LoadingSkeleton from './components/LoadingSkeleton';
import AnimatedBackground from './components/AnimatedBackground';
import ApiDebugPanel from './components/ApiDebugPanel';
import CustomFilterInput from './components/CustomFilterInput';
import { runEventDiscoveryPipeline } from './services/eventDiscoveryPipeline';
import { validateUrl } from './utils/validateUrl';
import { Activity, X, CheckCircle, AlertCircle, Sparkles, Zap, LayoutGrid, Search, ShieldCheck } from 'lucide-react';

function App() {
  const [hackathons, setHackathons] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All'); 
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  
  const [customFilters, setCustomFilters] = useState([]);
  const defaultKeywords = ['AI', 'ML', 'Web3', 'Startup', 'Open Source'];

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const addCustomFilter = (filter) => {
    setCustomFilters(prev => [...new Set([...prev, filter])]);
    showToast(`Radar tuned to: ${filter}`);
  };

  const removeCustomFilter = (filter) => {
    setCustomFilters(prev => prev.filter(f => f !== filter));
  };

  // INITIAL LOAD: Fetch real signals from a primary node
  useEffect(() => {
    const initializeRadar = async () => {
      setIsLoading(true);
      try {
        const result = await runEventDiscoveryPipeline("https://devfolio.co/hackathons");
        if (result.success && result.events.length > 0) {
          setHackathons(result.events);
          showToast(`Global radar online. Synchronized ${result.events.length} initial nodes.`);
        } else {
          showToast("Seed node responded but content was obfuscated or empty.", "warning");
        }
      } catch (err) {
        console.error("Initialization error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    initializeRadar();
  }, [showToast]);

  const handleAnalyze = async (url) => {
    setIsLoading(true);
    setError(null);
    
    const dashboardElement = document.getElementById('dashboard');
    if (dashboardElement) {
      dashboardElement.scrollIntoView({ behavior: 'smooth' });
    }

    try {
      showToast("Initializing multi-stage node extraction...");
      const result = await runEventDiscoveryPipeline(url);
      
      if (!result.success) {
        throw new Error(result.error || "Extraction failed");
      }

      const newEvents = result.events;
      
      setHackathons(prev => {
        const uniqueNewEvents = newEvents.filter(newEvent => 
          !prev.some(p => p.title.toLowerCase() === newEvent.title.toLowerCase())
        );

        if (uniqueNewEvents.length === 0) {
          showToast("Signals already synchronized or no new data found.", "info");
          return prev;
        }

        showToast(`Decoded and injected ${uniqueNewEvents.length} new intelligence signals.`);
        return [...uniqueNewEvents, ...prev];
      });
      
    } catch (err) {
      console.error(err);
      setError(`Decoding failed: ${err.message}`);
      showToast("Node breach failed.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  // ADVANCED FILTERING LOGIC
  const processedHackathons = useMemo(() => {
    return hackathons.filter(hackathon => {
      if (hackathon.isExpired) return false;

      const contentString = `${hackathon.title} ${hackathon.organizer} ${hackathon.summary} ${hackathon.tracks?.join(' ')}`.toLowerCase();
      
      // Search Query Filter
      const searchMatch = !searchQuery || contentString.includes(searchQuery.toLowerCase());
      if (!searchMatch) return false;

      // Active Category Filter
      const categoryMatch = activeFilter === 'All' || contentString.includes(activeFilter.toLowerCase());
      if (!categoryMatch) return false;

      // Custom Keyword Filters (Inclusive - any match allowed)
      if (customFilters.length > 0) {
        const customMatch = customFilters.some(filter => contentString.includes(filter.toLowerCase()));
        if (!customMatch) return false;
      }

      return true;
    });
  }, [hackathons, searchQuery, activeFilter, customFilters]);

  // Dynamic Statistics based on REAL data
  const stats = useMemo(() => [
    { label: 'Active Signals', value: processedHackathons.length, icon: Activity, color: 'text-emerald-400' },
    { label: 'Verified Nodes', value: hackathons.length, icon: ShieldCheck, color: 'text-primary' },
    { label: 'Network Pulse', value: 'Active', icon: Sparkles, color: 'text-blue-400' },
    { label: 'Sync Status', value: '100%', icon: Zap, color: 'text-yellow-400' },
  ], [processedHackathons.length, hackathons.length]);

  return (
    <div className="min-h-screen font-sans text-white relative bg-black selection:bg-primary/30 selection:text-white noise-overlay">
      <AnimatedBackground />
      <Navbar />
      <ApiDebugPanel />
      
      <main>
        <HeroSection onAnalyze={handleAnalyze} />
        
        {/* Statistics Bar */}
        <div className="relative z-20 -mt-10 mb-20 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="glass-container p-6 rounded-[24px] border border-white/5 flex flex-col items-center justify-center text-center group hover:border-primary/30 transition-all"
              >
                <stat.icon className={`w-5 h-5 ${stat.color} mb-3 group-hover:scale-110 transition-transform`} />
                <div className="text-2xl font-black tracking-tighter mb-1">{stat.value}</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-black">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <section id="dashboard" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/20 rounded-xl border border-primary/30">
                  <LayoutGrid className="w-5 h-5 text-primary" />
                </div>
                <span className="text-primary-light text-xs font-black uppercase tracking-[0.3em]">Discovery Engine</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tighter leading-none uppercase italic">
                Active <span className="text-gray-500">Hackathon</span> <br /> 
                Intelligence <span className="text-primary-light">Radar.</span>
              </h2>
            </div>
            
            <div className="flex flex-col gap-4 w-full md:w-auto">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  placeholder="Filter signals..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full md:w-80 bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:outline-none focus:border-primary/50 focus:bg-white/[0.05] transition-all placeholder:text-gray-600"
                />
              </div>
            </div>
          </div>

          <div className="mb-12 space-y-8">
            <CustomFilterInput 
              filters={customFilters}
              onAddFilter={addCustomFilter}
              onRemoveFilter={removeCustomFilter}
            />
            
            <FilterBar 
              activeFilter={activeFilter} 
              onFilterChange={setActiveFilter}
              keywords={defaultKeywords}
            />
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-red-500/10 border border-red-500/30 text-red-400 px-6 py-4 rounded-xl mb-8 flex items-center gap-3 font-bold">
              <AlertCircle className="w-5 h-5" /> {error}
            </motion.div>
          )}

          <div className="relative">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {[...Array(6)].map((_, i) => <LoadingSkeleton key={i} />)}
                </motion.div>
              ) : processedHackathons.length > 0 ? (
                <motion.div 
                  key="grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {processedHackathons.map((hackathon, index) => (
                    <HackathonCard 
                      key={hackathon.id} 
                      hackathon={hackathon} 
                      index={index}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-40 glass-container rounded-[32px] border border-dashed border-white/10"
                >
                  <div className="p-6 bg-white/[0.02] rounded-full w-24 h-24 mx-auto mb-8 flex items-center justify-center border border-white/5">
                    <Search className="w-10 h-10 text-gray-700" />
                  </div>
                  <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-4 text-white">No Signals Detected</h3>
                  <p className="text-gray-500 max-w-md mx-auto font-medium">
                    Radar is clear. Adjust filters or analyze a new platform URL to discover events.
                  </p>
                  <button 
                    onClick={() => {setActiveFilter('All'); setSearchQuery('');}}
                    className="mt-10 px-8 py-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-xs font-black uppercase tracking-widest transition-all"
                  >
                    Clear All Filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/5 text-center relative z-10">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.5)]">
              <Zap className="w-6 h-6 text-white fill-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic">HackRadar AI</span>
          </div>
          <p className="text-[10px] text-gray-600 uppercase tracking-[0.5em] font-black">Building the Decentralized Intelligence Layer</p>
          <div className="flex gap-8 mt-4 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">Documentation</a>
            <a href="#" className="hover:text-primary transition-colors">API Access</a>
            <a href="#" className="hover:text-primary transition-colors">Security</a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] px-6 py-4 rounded-2xl glass-container border shadow-2xl flex items-center gap-4 min-w-[320px] ${
              toast.type === 'error' ? 'border-red-500/30' : 'border-emerald-500/30'
            }`}
          >
            {toast.type === 'error' ? <AlertCircle className="w-5 h-5 text-red-500" /> : <CheckCircle className="w-5 h-5 text-emerald-500" />}
            <p className="text-sm font-bold text-white tracking-tight">{toast.message}</p>
            <button onClick={() => setToast(null)} className="ml-auto text-gray-500 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
