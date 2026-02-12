import React, { useEffect, useRef, useState } from 'react';
import { AngelResponse, Language } from '../types';
import { Play, RotateCcw } from 'lucide-react';
import { TRANSLATIONS } from '../constants';

interface Props {
  data: AngelResponse;
  onReset: () => void;
  language: Language;
}

export const AngelPlayer: React.FC<Props> = ({ data, onReset, language }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const [progress, setProgress] = useState(0);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    // Initialize AudioContext
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    audioContextRef.current = new AudioContextClass({
      sampleRate: 24000,
    });

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const playAudio = async () => {
    if (!data.audioBuffer || !audioContextRef.current) return;

    // Resume context if suspended (browser policy)
    if (audioContextRef.current.state === 'suspended') {
      await audioContextRef.current.resume();
    }

    // Stop previous instance if running
    if (sourceNodeRef.current) {
        try { sourceNodeRef.current.stop(); } catch(e) {}
    }

    const source = audioContextRef.current.createBufferSource();
    source.buffer = data.audioBuffer;
    source.connect(audioContextRef.current.destination);
    
    source.onended = () => {
      setIsPlaying(false);
      setProgress(100);
    };

    source.start(0);
    sourceNodeRef.current = source;
    setIsPlaying(true);
    
    // Simple progress animation
    const duration = data.audioBuffer.duration;
    const startTime = audioContextRef.current.currentTime;
    
    const updateProgress = () => {
        if (!audioContextRef.current) return;
        const elapsed = audioContextRef.current.currentTime - startTime;
        const p = Math.min((elapsed / duration) * 100, 100);
        setProgress(p);
        if (p < 100 && sourceNodeRef.current === source) { // simple check to stop animation if stopped
             requestAnimationFrame(updateProgress);
        }
    };
    requestAnimationFrame(updateProgress);
  };

  // Auto-play on mount roughly simulating a video load
  useEffect(() => {
    // Small delay to ensure rendering, user usually expects to click to play audio in web
    // But we can try auto-playing if interaction occurred.
    // For safety, we show a play button overlay initially or if auto-play fails.
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md animate-fade-in">
      <div className="relative w-full aspect-[9/16] bg-black rounded-3xl overflow-hidden shadow-2xl border-4 border-white/30 group">
        {/* Angel Image */}
        <img 
          src={data.imageUrl} 
          alt="Angel" 
          className={`w-full h-full object-cover transition-transform duration-[20s] ease-linear ${isPlaying ? 'scale-125' : 'scale-100'}`}
        />
        
        {/* Cinematic Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

        {/* Subtitles Area */}
        <div className="absolute bottom-12 left-0 right-0 p-6 text-center pointer-events-none">
          <p className="text-white/90 text-lg md:text-xl font-medium leading-relaxed drop-shadow-md animate-pulse">
            {data.script}
          </p>
        </div>

        {/* Play Overlay Button (if not playing) */}
        {!isPlaying && progress !== 100 && (
          <button 
            onClick={playAudio}
            className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/30 transition-colors group-hover:bg-black/20"
          >
            <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-white fill-current ml-1" />
            </div>
          </button>
        )}

         {/* Replay Overlay Button (if finished) */}
         {!isPlaying && progress === 100 && (
          <button 
            onClick={playAudio}
            className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm transition-colors"
          >
            <div className="text-center">
                 <div className="mx-auto w-16 h-16 bg-white/10 rounded-full flex items-center justify-center border border-white/50 mb-2 hover:bg-white/20 transition-colors">
                    <RotateCcw className="w-8 h-8 text-white" />
                </div>
                <p className="text-white font-medium">{t.player.replay}</p>
            </div>
          </button>
        )}

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-1.5 bg-white/20">
            <div 
                className="h-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)] transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
            />
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <button 
          onClick={onReset}
          className="px-6 py-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur text-gray-700 dark:text-gray-200 rounded-full font-semibold shadow-lg hover:bg-white dark:hover:bg-slate-700 transition-all hover:-translate-y-1 border border-transparent dark:border-slate-600"
        >
          {t.player.reset}
        </button>
      </div>
    </div>
  );
};