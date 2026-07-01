import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

const LOADING_MESSAGES = [
  "Booking your flight...",
  "Painting your face...",
  "Finding your seat in the stands...",
  "Getting the perfect angle...",
  "Tuning the stadium lighting..."
];

export default function GeneratingScreen() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % LOADING_MESSAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center justify-center space-y-12 py-12">
      <div className="text-center space-y-8">
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl animate-pulse"></div>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="text-emerald-400 relative z-10"
          >
            <Loader2 size={64} strokeWidth={1.5} />
          </motion.div>
        </div>
        
        <div className="h-8 relative overflow-hidden flex justify-center">
             <motion.p
               key={messageIndex}
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               exit={{ y: -20, opacity: 0 }}
               className="text-xl font-medium text-slate-200 absolute tracking-wide"
             >
               {LOADING_MESSAGES[messageIndex]}
             </motion.p>
        </div>
      </div>

      <div className="w-full p-4 border border-slate-800/60 bg-slate-900/40 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center min-h-[250px] relative overflow-hidden ring-1 ring-white/5">
        <div className="absolute top-4 left-4 px-2 py-1 bg-slate-800/80 rounded text-[10px] uppercase tracking-widest text-slate-400 font-bold">Advertisement</div>
        {/* Placeholder for real ad unit */}
        <div className="text-slate-500 max-w-[300px] text-center px-4 space-y-3">
           <div className="w-16 h-16 bg-slate-800/50 rounded-2xl mx-auto mb-4 animate-pulse"></div>
           <p className="text-sm font-medium text-slate-400">Space reserved for Ad</p>
           <p className="text-xs text-slate-600">This ad placement pays for your free generation.</p>
        </div>
      </div>
    </div>
  );
}
