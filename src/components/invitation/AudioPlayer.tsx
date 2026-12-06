import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioPlayerProps {
  trackTitle?: string;
  musicMood?: string;
  isPlaying: boolean;
  isMuted: boolean;
  volume?: number;
  onToggleMute: () => void;
  onVolumeChange?: (volume: number) => void;
  className?: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  isPlaying,
  isMuted,
  onToggleMute,
  className = '',
}) => {
  return (
    <div className={`relative flex items-center select-none ${className}`}>
      {/* Sleek, professional luxury music button without long clutter text */}
      <button
        onClick={onToggleMute}
        type="button"
        aria-label={isMuted ? 'Unmute wedding music' : 'Mute wedding music'}
        title={isMuted ? 'Unmute music' : 'Mute music'}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 hover:bg-black/95 text-[#ffd700] border border-[#ffd700]/50 backdrop-blur-md shadow-xl transition-all cursor-pointer active:scale-95 group"
      >
        {/* Animated Soundwave Equalizer Bars */}
        <div className="flex items-end gap-[2px] h-3.5 w-3.5" title={isPlaying && !isMuted ? 'Music playing' : 'Music muted'}>
          <span
            className={`w-[2px] rounded-full bg-[#ffd700] transition-all duration-300 ${
              isPlaying && !isMuted ? 'h-3 animate-pulse' : 'h-1 opacity-40'
            }`}
            style={{ animationDuration: '600ms' }}
          />
          <span
            className={`w-[2px] rounded-full bg-[#f3cf7a] transition-all duration-300 ${
              isPlaying && !isMuted ? 'h-3.5 animate-pulse' : 'h-1.5 opacity-50'
            }`}
            style={{ animationDuration: '450ms', animationDelay: '150ms' }}
          />
          <span
            className={`w-[2px] rounded-full bg-[#e8ba7a] transition-all duration-300 ${
              isPlaying && !isMuted ? 'h-2 animate-pulse' : 'h-1 opacity-30'
            }`}
            style={{ animationDuration: '750ms', animationDelay: '300ms' }}
          />
        </div>

        {/* Volume / Mute Icon */}
        {isMuted ? (
          <VolumeX className="w-3.5 h-3.5 text-rose-300 group-hover:scale-105 transition-transform" />
        ) : (
          <Volume2 className="w-3.5 h-3.5 text-[#ffd700] group-hover:scale-105 transition-transform" />
        )}
      </button>
    </div>
  );
};
