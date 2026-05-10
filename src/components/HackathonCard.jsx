import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, Users, MapPin, Clock, Globe, ArrowUpRight, AlertCircle, ShieldCheck, Zap } from 'lucide-react';
import { validateUrl, getPlatformFallback } from '../utils/validateUrl';

const HackathonCard = ({ hackathon, index }) => {
  // Compute Badges
  const isOnline = useMemo(() => 
    (hackathon.mode || "").toLowerCase().includes('online') || 
    (hackathon.location || "").toLowerCase().includes('online'),
    [hackathon.mode, hackathon.location]
  );
  
  const { isDeadlineSoon, isUpcoming } = useMemo(() => {
    let deadlineSoon = false;
    let upcoming = true;

    if (hackathon.deadline && hackathon.deadline !== "TBA") {
      try {
        const dDate = new Date(hackathon.deadline);
        const now = new Date();
        const diffTime = dDate.getTime() - now.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays > 0 && diffDays <= 7) {
          deadlineSoon = true;
        }
        if (diffDays < 0) {
          upcoming = false;
        }
      } catch (e) {
        upcoming = true;
      }
    }
    return { isDeadlineSoon: deadlineSoon, isUpcoming: upcoming };
  }, [hackathon.deadline]);

  // Comprehensive URL Validation & Fallback System
  const finalRegistrationLink = useMemo(() => {
    let link = validateUrl(hackathon.registrationLink);
    if (link) return link;
    link = validateUrl(hackathon.officialWebsite);
    if (link) return link;
    link = validateUrl(hackathon.sourceUrl);
    if (link) return link;
    return getPlatformFallback(hackathon.organizer, hackathon.sourceUrl);
  }, [hackathon.registrationLink, hackathon.officialWebsite, hackathon.sourceUrl, hackathon.organizer]);

  const hasValidLink = !!finalRegistrationLink;

  // Generate a mock avatar based on organizer string
  const avatarSeed = encodeURIComponent(hackathon.organizer || "org");
  const avatarUrl = `https://api.dicebear.com/7.x/shapes/svg?seed=${avatarSeed}&backgroundColor=0a0a0a,121212`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      whileHover={{ y: -12, scale: 1.01 }}
      className="group relative h-full flex flex-col rounded-[24px] glass-panel overflow-hidden bg-black/40 border border-white/10 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_50px_rgba(99,102,241,0.2)]"
    >
      {/* Animated Shine Effect */}
      <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden rounded-[24px]">
        <div className="absolute top-0 -left-[100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-25deg] group-hover:left-[150%] transition-all duration-1000"></div>
      </div>

      {/* Banner Image Section */}
      <div className="relative h-44 w-full overflow-hidden bg-gray-900 border-b border-white/5">
        {hackathon.bannerImage ? (
          <img 
            src={hackathon.bannerImage} 
            alt={hackathon.title} 
            className="w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-80 transition-all duration-1000 ease-in-out" 
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-surface opacity-80 group-hover:scale-110 transition-all duration-1000"></div>
        )}
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10"></div>
        
        {/* Status Badges */}
        <div className="absolute top-4 right-4 flex flex-col items-end gap-2 z-30">
          {isUpcoming && (
            <span className="px-3 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur-xl text-emerald-400 text-[10px] font-black border border-emerald-500/40 shadow-2xl flex items-center gap-2 uppercase tracking-widest ring-1 ring-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]"></span> LIVE
            </span>
          )}
          <span className={`px-3 py-1.5 rounded-full backdrop-blur-xl text-[10px] font-black border shadow-2xl flex items-center gap-2 uppercase tracking-widest ring-1 ${isOnline ? 'bg-blue-500/20 text-blue-400 border-blue-500/40 ring-blue-500/20' : 'bg-purple-500/20 text-purple-400 border-purple-500/40 ring-purple-500/20'}`}>
            {isOnline ? <Globe className="w-3.5 h-3.5" /> : <MapPin className="w-3.5 h-3.5" />}
            {isOnline ? 'Virtual' : 'In-Person'}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow relative z-10">
        {/* Organizer Branding */}
        <div className="flex items-center gap-4 mb-5 -mt-14 relative z-30">
          <div className="p-1 bg-black/80 backdrop-blur-2xl rounded-2xl border border-white/20 shadow-2xl group-hover:border-primary/50 transition-all duration-500">
            <img src={avatarUrl} alt={hackathon.organizer} className="w-12 h-12 rounded-xl bg-[#121212] object-cover" />
          </div>
          <div className="pt-6">
            <div className="flex items-center gap-1.5">
              <p className="text-white text-[11px] font-black uppercase tracking-[0.2em] opacity-80 group-hover:opacity-100 transition-opacity">
                {hackathon.organizer}
              </p>
              <ShieldCheck className="w-3.5 h-3.5 text-primary animate-pulse" />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-black text-white mb-3 group-hover:text-primary-light transition-all duration-300 leading-tight tracking-tighter group-hover:translate-x-1">
          {hackathon.title}
        </h3>
        
        <p className="text-gray-300 text-sm mb-6 flex-grow line-clamp-2 leading-relaxed font-medium group-hover:text-white transition-colors">
          {hackathon.summary}
        </p>

        {/* Feature Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex items-center gap-3 text-[11px] bg-white/[0.04] p-3 rounded-2xl border border-white/5 hover:bg-white/[0.08] transition-colors group/info">
            <Trophy className="w-4 h-4 text-yellow-500 shrink-0" />
            <span className="text-white font-black truncate tracking-tight">{hackathon.prizePool}</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] bg-white/[0.04] p-3 rounded-2xl border border-white/5 hover:bg-white/[0.08] transition-colors group/info">
            <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
            <span className="text-gray-200 font-bold truncate tracking-tight">{hackathon.eventDate}</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] bg-white/[0.04] p-3 rounded-2xl border border-white/5 hover:bg-white/[0.08] transition-colors group/info">
            <Zap className="w-4 h-4 text-secondary shrink-0" />
            <span className="text-gray-200 font-bold truncate tracking-tight">{hackathon.teamSize}</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] bg-white/[0.04] p-3 rounded-2xl border border-white/5 hover:bg-white/[0.08] transition-colors group/info">
            <MapPin className="w-4 h-4 text-red-400 shrink-0" />
            <span className="text-gray-200 font-bold truncate tracking-tight">{hackathon.location}</span>
          </div>
        </div>

        {/* Tracks */}
        <div className="flex flex-wrap gap-2 mb-8">
          {hackathon.tracks && hackathon.tracks.slice(0, 3).map((track, i) => (
            <span key={i} className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-[10px] font-black text-primary-light uppercase tracking-widest hover:bg-primary/20 transition-colors cursor-default">
              {track}
            </span>
          ))}
          {hackathon.tracks && hackathon.tracks.length > 3 && (
            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-black text-gray-500 uppercase tracking-widest">
              +{hackathon.tracks.length - 3}
            </span>
          )}
        </div>

        {/* CTA Section */}
        <div className="mt-auto pt-5 border-t border-white/10 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-[9px] text-gray-500 uppercase tracking-[0.2em] font-black mb-1">REGISTRATION</span>
            <span className={`text-[13px] font-black flex items-center gap-2 tracking-tighter ${isDeadlineSoon ? 'text-red-500' : 'text-white'}`}>
              {isDeadlineSoon && <Clock className="w-3.5 h-3.5 animate-pulse" />}
              {hackathon.deadline === "TBA" ? "UPCOMING" : hackathon.deadline}
            </span>
          </div>
          
          {hasValidLink ? (
            <a 
              href={finalRegistrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden group/btn inline-flex items-center justify-center gap-2 bg-gradient-to-br from-primary via-primary to-primary-light text-white px-6 py-3 rounded-xl text-xs font-black transition-all duration-500 hover:scale-[1.05] active:scale-95 shadow-[0_10px_20px_rgba(99,102,241,0.3)] hover:shadow-[0_15px_30px_rgba(99,102,241,0.5)] border border-white/10 hover:border-white/40"
            >
              <span className="relative">REGISTER</span>
              <ArrowUpRight className="relative w-4 h-4 stroke-[3px] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </a>
          ) : (
            <div className="relative group/tooltip">
              <button 
                disabled
                className="inline-flex items-center gap-2 bg-white/5 text-gray-600 border border-white/5 px-5 py-3 rounded-xl text-xs font-black cursor-not-allowed grayscale transition-all"
              >
                UNAVAILABLE
                <AlertCircle className="w-4 h-4" />
              </button>
              <div className="absolute bottom-full mb-3 right-0 w-48 p-3 bg-black/95 backdrop-blur-2xl border border-red-500/30 text-[10px] text-red-400 rounded-2xl shadow-2xl opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none text-center font-bold translate-y-2 group-hover/tooltip:translate-y-0">
                Invalid or broken link detected. Blocked for safety.
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default HackathonCard;
