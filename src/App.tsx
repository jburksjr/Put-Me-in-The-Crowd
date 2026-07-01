/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import UploadScreen from './components/UploadScreen';
import GeneratingScreen from './components/GeneratingScreen';
import ResultScreen from './components/ResultScreen';
import { AppState } from './types';

export default function App() {
  const [appState, setAppState] = useState<AppState>('upload');
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const loadingStartTimeRef = useRef<number>(0);

  const handleGenerate = async (base64Image: string, prompt: string) => {
    setAppState('generating');
    loadingStartTimeRef.current = Date.now();

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: base64Image,
          prompt,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate image');
      }

      const elapsed = Date.now() - loadingStartTimeRef.current;
      const minLoadingTimeMs = 3000; // Force loading screen for at least 3 seconds
      if (elapsed < minLoadingTimeMs) {
        await new Promise(resolve => setTimeout(resolve, minLoadingTimeMs - elapsed));
      }

      setGeneratedImageUrl(data.imageUrl);
      setAppState('result');
      
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : 'An error occurred');
      setAppState('upload');
    }
  };

  const handleRetry = () => {
    setGeneratedImageUrl(null);
    setAppState('upload');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-emerald-500/30">
      {/* Abstract stadium lights background effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-emerald-600/20 blur-[120px] rounded-full mix-blend-screen"></div>
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] bg-cyan-600/20 blur-[120px] rounded-full mix-blend-screen"></div>
      </div>
      
      <main className="container relative mx-auto px-4 py-8 md:py-16 min-h-screen flex flex-col items-center justify-center z-10">
        {appState === 'upload' && <UploadScreen onGenerate={handleGenerate} />}
        {appState === 'generating' && <GeneratingScreen />}
        {appState === 'result' && generatedImageUrl && (
          <ResultScreen imageUrl={generatedImageUrl} onRetry={handleRetry} />
        )}
      </main>
    </div>
  );
}

