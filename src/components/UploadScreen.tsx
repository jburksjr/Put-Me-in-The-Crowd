import React, { useCallback, useRef, useState } from 'react';
import { Upload, Image as ImageIcon, Camera, Globe, Smile, Move, MapPin } from 'lucide-react';
import { COUNTRIES, EXPRESSIONS, POSES, STADIUMS, PROMPT_TEMPLATE } from '../constants';
import { GenerationOptions } from '../types';

interface UploadScreenProps {
  onGenerate: (base64Image: string, prompt: string) => void;
}

export default function UploadScreen({ onGenerate }: UploadScreenProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  
  const [options, setOptions] = useState<GenerationOptions>({
    country: COUNTRIES[0].value,
    expression: EXPRESSIONS[0].value,
    pose: POSES[0].value,
    stadium: STADIUMS[0].value,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageLoad = (file: File) => {
    const supportedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
    if (!supportedTypes.includes(file.type)) {
      alert('Unsupported image format. Please upload a JPEG, PNG, WEBP, or HEIC image.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setImagePreview(result);
      setBase64Image(result);
    };
    reader.readAsDataURL(file);
  };

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleImageLoad(e.dataTransfer.files[0]);
    }
  }, []);

  const handleGenerateClick = () => {
    if (!base64Image) return;

    // Construct the prompt
    let prompt = PROMPT_TEMPLATE;
    prompt = prompt.replace('[COUNTRY]', options.country);
    prompt = prompt.replace('[EXPRESSION]', options.expression);
    prompt = prompt.replace('[POSE]', options.pose);
    prompt = prompt.replace('[STADIUM_DESCRIPTION]', options.stadium);

    onGenerate(base64Image, prompt);
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="text-center space-y-3">
        <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent pb-1">Put Me in the Crowd</h1>
        <p className="text-slate-400 text-lg">World Cup 2026 Fan Generator</p>
      </div>

      <div 
        className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all duration-300 cursor-pointer backdrop-blur-sm ${
          imagePreview ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-slate-800 hover:border-emerald-500/50 bg-slate-900/40 hover:bg-slate-800/40'
        }`}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/jpeg,image/png,image/webp,image/heic,image/heif" 
          onChange={(e) => e.target.files && handleImageLoad(e.target.files[0])}
        />
        
        {imagePreview ? (
          <div className="space-y-4">
             <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-slate-900 shadow-2xl ring-2 ring-emerald-500/30">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
             </div>
             <p className="text-sm font-medium text-emerald-400 flex items-center justify-center gap-2">
               <ImageIcon size={16} /> Photo selected (tap to change)
             </p>
          </div>
        ) : (
          <div className="space-y-4 py-8">
            <div className="bg-slate-800/80 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-emerald-400 ring-1 ring-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
              <Camera size={32} />
            </div>
            <div>
              <p className="text-slate-200 font-semibold text-lg">Upload a selfie</p>
              <p className="text-slate-400 text-sm mt-1">Tap to select or drag and drop</p>
            </div>
          </div>
        )}
      </div>

      <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl ring-1 ring-white/5">
        <div className="space-y-3">
          <label className="text-sm font-medium flex items-center gap-2 text-slate-300">
            <Globe size={18} className="text-emerald-400" /> Choose Your Team
          </label>
          <div className="relative">
            <select 
              value={options.country}
              onChange={e => setOptions({...options, country: e.target.value})}
              className="w-full h-14 bg-slate-950 border border-slate-800 rounded-xl px-4 appearance-none outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-sans text-slate-200"
            >
              {COUNTRIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-sm font-medium flex items-center gap-2 text-slate-300">
              <Smile size={18} className="text-emerald-400" /> Expression
            </label>
            <div className="relative">
              <select 
                value={options.expression}
                onChange={e => setOptions({...options, expression: e.target.value})}
                className="w-full h-14 bg-slate-950 border border-slate-800 rounded-xl px-4 appearance-none outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-sans text-slate-200 truncate pr-10"
              >
                {EXPRESSIONS.map(e => <option key={e.value} value={e.value}>{e.label}</option>)}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium flex items-center gap-2 text-slate-300">
              <Move size={18} className="text-emerald-400" /> Pose
            </label>
            <div className="relative">
              <select 
                value={options.pose}
                onChange={e => setOptions({...options, pose: e.target.value})}
                className="w-full h-14 bg-slate-950 border border-slate-800 rounded-xl px-4 appearance-none outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-sans text-slate-200 truncate pr-10"
              >
                {POSES.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium flex items-center gap-2 text-slate-300">
            <MapPin size={18} className="text-emerald-400" /> Stadium
          </label>
          <div className="relative">
            <select 
              value={options.stadium}
              onChange={e => setOptions({...options, stadium: e.target.value})}
              className="w-full h-14 bg-slate-950 border border-slate-800 rounded-xl px-4 appearance-none outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-sans text-slate-200 truncate pr-10"
            >
              {STADIUMS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={handleGenerateClick}
        disabled={!base64Image}
        className="w-full py-5 px-6 rounded-2xl font-semibold text-slate-950 text-lg shadow-[0_0_40px_rgba(16,185,129,0.3)]
          bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 
          disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none
          active:scale-[0.98] transition-all flex items-center justify-center gap-3"
      >
        <span>Generate Ticket to the Match</span>
        <Upload size={20} />
      </button>

      <p className="text-xs text-center text-slate-500/80 uppercase tracking-wider font-semibold">
        Photos are processed instantly and are never stored on our servers
      </p>
    </div>
  );
}
