import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bug, X, CheckCircle, AlertCircle, Loader2, 
  Terminal, Clock, Globe, ShieldCheck, Zap, 
  ChevronRight, ChevronDown, Copy, RefreshCw
} from 'lucide-react';
import { testAnakinApi } from '../services/testAnakinApi';

const ApiDebugPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [results, setResults] = useState(null);
  const [showRaw, setShowRaw] = useState(false);

  const runTest = async () => {
    setIsTesting(true);
    const data = await testAnakinApi();
    setResults(data);
    setIsTesting(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'text-emerald-400';
      case 'error': return 'text-red-400';
      case 'warning': return 'text-yellow-400';
      default: return 'text-blue-400';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-red-400" />;
      case 'warning': return <AlertCircle className="w-4 h-4 text-yellow-400" />;
      default: return <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />;
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-primary rounded-full shadow-[0_0_20px_rgba(79,70,229,0.5)] border border-white/20 text-white"
      >
        <Bug className="w-6 h-6" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-y-0 right-0 w-full max-w-md z-[60] bg-black/90 backdrop-blur-2xl border-l border-white/10 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Terminal className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-black text-lg tracking-tight">ANAKIN DIAGNOSTICS</h3>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">System Debugger v1.0</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              
              {/* Quick Status Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col gap-1">
                  <span className="text-[9px] text-gray-500 uppercase font-black tracking-widest">API Key Status</span>
                  <div className="flex items-center gap-2">
                    {import.meta.env.VITE_ANAKIN_API_KEY ? (
                      <><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> <span className="text-xs font-bold">Connected</span></>
                    ) : (
                      <><AlertCircle className="w-3.5 h-3.5 text-red-400" /> <span className="text-xs font-bold text-red-400">Missing Key</span></>
                    )}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col gap-1">
                  <span className="text-[9px] text-gray-500 uppercase font-black tracking-widest">Latency</span>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-xs font-bold">{results?.responseTime || 0}ms</span>
                  </div>
                </div>
              </div>

              {/* Test Action */}
              <div className="space-y-4">
                <button
                  onClick={runTest}
                  disabled={isTesting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-primary-light text-white font-black text-sm tracking-widest uppercase flex items-center justify-center gap-3 shadow-lg hover:shadow-primary/20 transition-all disabled:opacity-50"
                >
                  {isTesting ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> RUNNING DIAGNOSTICS...</>
                  ) : (
                    <><RefreshCw className="w-5 h-5" /> TEST ANAKIN API</>
                  )}
                </button>
                <p className="text-[10px] text-center text-gray-500 font-medium italic">
                  Targets: https://devfolio.co/hackathons
                </p>
              </div>

              {results && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                  {/* Result Summary */}
                  <div className={`p-4 rounded-xl border ${results.success ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                    <div className="flex items-center gap-3 mb-2">
                      {getStatusIcon(results.status)}
                      <span className={`text-sm font-black uppercase tracking-tight ${getStatusColor(results.status)}`}>
                        {results.status === 'success' ? 'Scrape Successful' : 'Test Failed'}
                      </span>
                    </div>
                    {results.error && (
                      <p className="text-xs text-gray-400 font-medium leading-relaxed">
                        Reason: {results.error}
                      </p>
                    )}
                  </div>

                  {/* Detail list */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Response Data</h4>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02] border border-white/5">
                        <span className="text-[11px] text-gray-400">HTTP Status Code</span>
                        <span className="text-xs font-bold text-white">{results.code || 'N/A'}</span>
                      </div>
                      
                      {results.extractedMarkdown && (
                        <div className="p-4 rounded-lg bg-white/[0.02] border border-white/5 space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-[11px] text-gray-400">Extracted Markdown</span>
                            <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-black uppercase">Valid</span>
                          </div>
                          <div className="max-h-32 overflow-y-auto text-[10px] text-gray-500 font-mono bg-black p-3 rounded border border-white/5 whitespace-pre-wrap">
                            {results.extractedMarkdown}
                          </div>
                        </div>
                      )}

                      <div className="pt-2">
                        <button 
                          onClick={() => setShowRaw(!showRaw)}
                          className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest hover:text-white transition-colors"
                        >
                          {showRaw ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                          View Raw API Payload
                        </button>
                        
                        {showRaw && (
                          <motion.pre 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            className="mt-3 p-4 bg-black rounded-lg border border-white/10 text-[10px] text-emerald-500 font-mono overflow-x-auto max-h-64"
                          >
                            {JSON.stringify(results.rawResponse, null, 2)}
                          </motion.pre>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Troubleshooting Fallback */}
                  {!results.success && (
                    <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 space-y-3">
                      <div className="flex items-center gap-2 text-blue-400">
                        <Zap className="w-4 h-4" />
                        <span className="text-[11px] font-black uppercase tracking-wider">Troubleshooting</span>
                      </div>
                      <ul className="text-[10px] text-gray-400 space-y-2 list-disc pl-4 font-medium">
                        <li>Verify VITE_ANAKIN_API_KEY in .env file.</li>
                        <li>Ensure the target URL is reachable and publicly accessible.</li>
                        <li>Check if your Anakin account has sufficient credits.</li>
                        <li>CORS errors? Ensure you are calling from a permitted domain.</li>
                      </ul>
                      <div className="pt-2 flex gap-2">
                        <button className="text-[9px] bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 transition-colors font-bold">Copy Debug Log</button>
                        <button className="text-[9px] bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 transition-colors font-bold">Contact Support</button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-black border-t border-white/5 text-center">
              <p className="text-[9px] text-gray-600 font-black uppercase tracking-[0.3em]">System Health: {results?.success ? 'Optimal' : 'Degraded'}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ApiDebugPanel;
