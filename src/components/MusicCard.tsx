'use client';

import { motion } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Track {
  id: number;
  title: string;
  artist: { name: string };
  album: { cover_medium: string };
  preview: string;
}

export default function MusicCard() {
  const [volume, setVolume] = useState(0.5);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [track, setTrack] = useState<Track | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Show card after scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) setIsVisible(true);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch track
  useEffect(() => {
    fetch('/api/music?q=Time+to+Love+October')
      .then(res => res.json())
      .then(data => {
        if (data?.data?.length > 0) {
          setTrack(data.data[0]);
        }
      })
      .catch(console.error);
  }, []);

  // Sync volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume, track]);

  const togglePlay = async () => {
    if (!audioRef.current) return;

    try {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (err) {
      console.error('Play blocked:', err);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number(e.target.value);
    setVolume(newVolume);

    if (audioRef.current) {
      audioRef.current.volume = newVolume;
      if (newVolume > 0 && isMuted) {
        audioRef.current.muted = false;
        setIsMuted(false);
      }
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;

    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  if (!track || !isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-black/40 backdrop-blur-md border border-[#F7E7CE]/30 p-3 rounded-full shadow-[0_0_15px_rgba(247,231,206,0.2)] hover:shadow-[0_0_20px_rgba(247,231,206,0.4)] transition-all duration-300"
    >
      {/* Cover */}
      <div
        className="relative w-10 h-10 rounded-full overflow-hidden border border-[#F7E7CE]/50 animate-[spin_10s_linear_infinite]"
        style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
      >
        <img
          src={track.album.cover_medium}
          alt={track.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex flex-col max-w-[120px]">
        <span className="text-xs font-serif text-[#F7E7CE] truncate">
          {track.title}
        </span>
        <span className="text-[10px] text-[#F7E7CE]/70 truncate">
          {track.artist.name}
        </span>
      </div>

      {/* Play button */}
      <button
        onClick={togglePlay}
        className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F7E7CE] text-[#8B0000] hover:scale-110 transition-transform"
      >
        {isPlaying ? (
          <Pause size={14} fill="currentColor" />
        ) : (
          <Play size={14} fill="currentColor" className="ml-0.5" />
        )}
      </button>

      {/* Volume */}
      <div className="flex items-center gap-2">
        <button onClick={toggleMute} className="text-[#F7E7CE]">
          {isMuted || volume === 0 ? (
            <VolumeX size={16} />
          ) : (
            <Volume2 size={16} />
          )}
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={isMuted ? 0 : volume}
          onChange={handleVolumeChange}
          className="w-20 h-1 accent-[#F7E7CE] cursor-pointer"
        />
      </div>

      <audio
        ref={audioRef}
        src={track.preview}
        loop
        onEnded={() => setIsPlaying(false)}
      />
    </motion.div>
  );
}
