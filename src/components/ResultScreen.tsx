import React from 'react';
import { Download, RefreshCw } from 'lucide-react';

interface ResultScreenProps {
  imageUrl: string;
  onRetry: () => void;
}

export default function ResultScreen({ imageUrl, onRetry }: ResultScreenProps) {
  
  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = 'my-worldcup-ticket.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
      
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-display font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">You're in the crowd!</h2>
        <p className="text-slate-400 text-lg">Share your match day photo with the world.</p>
      </div>

      <div className="bg-slate-900/50 backdrop-blur-md p-3 rounded-3xl border border-slate-800 shadow-2xl shadow-emerald-900/20">
        <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-square flex flex-col items-center justify-center ring-1 ring-white/10">
          <img 
            src={imageUrl} 
            alt="Generated fan" 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button 
          onClick={handleDownload}
          className="flex-1 py-4 px-6 rounded-2xl font-semibold text-slate-950 shadow-lg shadow-emerald-500/20
            bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 
            active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <Download size={20} />
          <span>Save Photo</span>
        </button>
        <button 
          onClick={onRetry}
          className="py-4 px-6 rounded-2xl font-medium text-slate-200 shadow-sm
            bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/50 backdrop-blur-md 
            active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <RefreshCw size={20} />
          <span>Try Another Vibe</span>
        </button>
      </div>
    </div>
  );
}
