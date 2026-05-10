import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Globe, Cpu, Link } from 'lucide-react';

const features = [
  {
    icon: <Shield className="w-6 h-6 text-emerald-400" />,
    title: "SIGNAL VALIDATION",
    description: "Every link is pre-checked and sanitized before appearing on your radar."
  },
  {
    icon: <Cpu className="w-6 h-6 text-primary" />,
    title: "NEURAL EXTRACTION",
    description: "Deep-parsing technology converts unstructured text into actionable event data."
  },
  {
    icon: <Link className="w-6 h-6 text-secondary" />,
    title: "SMART FALLBACKS",
    description: "Never hit a dead end. Automatic routing to platform hubs if deep links expire."
  },
  {
    icon: <Globe className="w-6 h-6 text-blue-400" />,
    title: "GLOBAL SYNCHRONIZATION",
    description: "Real-time updates from Devfolio, Luma, Unstop, and MLH databases."
  }
];

const FeatureCards = () => {
  return (
    <div className="py-24 relative z-10 border-y border-white/5 bg-black/50 backdrop-blur-3xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="text-4xl font-black text-white mb-6 uppercase tracking-tighter italic">THE INFRASTRUCTURE</h2>
            <p className="text-gray-400 text-lg font-medium leading-relaxed">
              We've engineered a high-fidelity discovery engine that prioritizes <span className="text-white">reliability</span> and <span className="text-white">user safety</span> above all else.
            </p>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent hidden md:block"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-all duration-500 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-2xl">
                {feature.icon}
              </div>
              <h3 className="text-sm font-black text-white mb-4 uppercase tracking-[0.2em]">{feature.title}</h3>
              <p className="text-gray-500 text-xs leading-loose font-bold group-hover:text-gray-300 transition-colors">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureCards;
