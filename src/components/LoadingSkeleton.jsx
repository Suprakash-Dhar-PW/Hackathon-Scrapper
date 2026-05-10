import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="glassmorphism rounded-2xl p-6 relative overflow-hidden animate-pulse flex flex-col h-full border border-white/5">
      <div className="flex justify-between items-start mb-4">
        <div className="w-3/4">
          <div className="h-6 bg-white/10 rounded-md w-full mb-2"></div>
          <div className="h-4 bg-white/10 rounded-md w-1/2"></div>
        </div>
        <div className="h-6 bg-white/10 rounded-full w-16"></div>
      </div>
      
      <div className="space-y-2 mb-6 flex-grow">
        <div className="h-3 bg-white/10 rounded w-full"></div>
        <div className="h-3 bg-white/10 rounded w-5/6"></div>
        <div className="h-3 bg-white/10 rounded w-4/6"></div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="h-4 bg-white/10 rounded w-24"></div>
        <div className="h-4 bg-white/10 rounded w-28"></div>
        <div className="h-4 bg-white/10 rounded w-20"></div>
        <div className="h-4 bg-white/10 rounded w-24"></div>
      </div>

      <div className="flex gap-2 mb-6">
        <div className="h-6 bg-white/10 rounded w-16"></div>
        <div className="h-6 bg-white/10 rounded w-20"></div>
        <div className="h-6 bg-white/10 rounded w-14"></div>
      </div>

      <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
        <div className="w-24">
          <div className="h-3 bg-white/10 rounded w-16 mb-1"></div>
          <div className="h-4 bg-white/10 rounded w-20"></div>
        </div>
        <div className="h-9 bg-white/10 rounded-lg w-28"></div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;
