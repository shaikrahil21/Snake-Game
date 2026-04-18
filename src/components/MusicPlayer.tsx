import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2 } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Cyber City Drift",
    artist: "AI Gen: Synthwave",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Demo music
    color: "#ff00ff"
  },
  {
    id: 2,
    title: "Neon Pulse",
    artist: "AI Gen: Techno",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#00ffff"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "AI Gen: Lo-Fi",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#39ff14"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const onLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-sm neon-border-cyan bg-neutral-900/50 backdrop-blur-xl p-6 rounded-3xl overflow-hidden relative">
      {/* Background Glow */}
      <div 
        className="absolute -top-24 -right-24 w-48 h-48 rounded-full opacity-20 blur-3xl transition-colors duration-1000"
        style={{ backgroundColor: currentTrack.color }}
      />
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={handleNext}
      />

      <div className="flex flex-col gap-4">
        {/* Track Display */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-neutral-800 flex items-center justify-center relative overflow-hidden group">
            <motion.div
              animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 flex items-center justify-center"
            >
               <Music2 className="w-8 h-8 opacity-20" style={{ color: currentTrack.color }} />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/10" />
            
            {/* Pulsing Visualizer while playing */}
            {isPlaying && (
              <div className="flex items-end gap-0.5 h-6">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ height: ["20%", "100%", "40%", "80%", "20%"] }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 0.8 / i,
                      ease: "easeInOut"
                    }}
                    className="w-1 rounded-full"
                    style={{ backgroundColor: currentTrack.color }}
                  />
                ))}
              </div>
            )}
          </div>
          
          <div className="flex-1 overflow-hidden">
            <h3 className="font-mono text-lg font-bold truncate leading-none mb-1 neon-text-cyan">
              {currentTrack.title}
            </h3>
            <p className="text-xs uppercase tracking-widest text-neutral-500 font-mono">
              {currentTrack.artist}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex flex-col gap-1">
          <div className="relative w-full h-1 bg-neutral-800 rounded-full group cursor-pointer">
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleProgressChange}
              className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
            />
            <motion.div
              className="absolute top-0 left-0 h-full rounded-full"
              style={{ 
                backgroundColor: currentTrack.color,
                width: `${(currentTime / (duration || 1)) * 100}%`,
                boxShadow: `0 0 10px ${currentTrack.color}`
              }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-neutral-500 uppercase tracking-tighter">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-8 py-2">
          <button onClick={handleBack} className="text-neutral-500 hover:text-white transition-colors cursor-pointer">
            <SkipBack className="w-5 h-5" />
          </button>
          
          <button
            onClick={togglePlay}
            className="w-12 h-12 rounded-full flex items-center justify-center bg-white text-black hover:scale-105 active:scale-95 transition-all cursor-pointer box-shadow-xl"
            style={{ 
              boxShadow: isPlaying ? `0 0 20px ${currentTrack.color}` : 'none'
            }}
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current translate-x-0.5" />}
          </button>

          <button onClick={handleNext} className="text-neutral-500 hover:text-white transition-colors cursor-pointer">
            <SkipForward className="w-5 h-5" />
          </button>
        </div>

        {/* Bottom Utility */}
        <div className="flex justify-between items-center opacity-40 hover:opacity-100 transition-opacity">
          <Volume2 className="w-4 h-4 text-neutral-400" />
          <div className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <div 
                key={i} 
                className={`w-1 h-1 rounded-full ${i - 1 === currentTrackIndex ? 'bg-white' : 'bg-neutral-600'}`} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
