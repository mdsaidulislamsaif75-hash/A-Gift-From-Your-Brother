import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  AlertCircle,
} from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { birthdayConfig } from '../config/birthdayConfig';

export function FloatingMusicPlayer({
  variant = 'floating',
}: {
  variant?: 'floating' | 'intro';
}) {
  const {
    tracks,
    currentTrack,
    isPlaying,
    isLoading,
    awaitingFirstTap,
    volume,
    error,
    togglePlay,
    setVolume,
    selectTrack,
    nextTrack,
    prevTrack,
  } = useMusic();

  const [collapsed, setCollapsed] = useState(false);
  const [showTrackMenu, setShowTrackMenu] = useState(false);

  if (variant === 'floating' && collapsed) {
    return (
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <button
          type="button"
          data-music-toggle="true"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause Nasheed' : 'Play Nasheed'}
          className="h-11 w-11 rounded-full bg-[#49354F]/95 text-[#FFFAFC] border border-[#E8CA87]/50 shadow-lg backdrop-blur-md flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Expand music player"
          className="h-11 px-3 rounded-full bg-[#49354F]/95 text-[#F7DCE8] border border-[#E8CA87]/40 shadow-lg backdrop-blur-md flex items-center gap-1.5 text-xs font-medium hover:bg-[#594161] transition-colors cursor-pointer"
        >
          <Music className="w-3.5 h-3.5 text-[#E8CA87]" />
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div
      className={
        variant === 'intro'
          ? 'w-full max-w-md mx-auto relative'
          : 'fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.25rem)] max-w-xl'
      }
    >
      {error && (
        <div
          role="alert"
          className="mb-2 rounded-xl bg-[#49354F]/95 text-[#FFFAFC] border border-[#D6A0B5]/60 px-3 py-2 text-xs flex items-center gap-2 shadow-lg backdrop-blur-md"
        >
          <AlertCircle className="w-4 h-4 text-[#E8CA87] shrink-0" />
          <span className="leading-snug">{error}</span>
        </div>
      )}

      {showTrackMenu && (
        <div className="mb-2 rounded-2xl bg-[#382540]/95 border border-[#E8CA87]/40 p-2 shadow-2xl backdrop-blur-md">
          <p className="px-2.5 py-1 text-[11px] font-medium text-[#E8CA87]">
            Select Nasheed
          </p>
          <div className="space-y-1">
            {tracks.map((track) => {
              const active = track.id === currentTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    selectTrack(track.id, true);
                    setShowTrackMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between cursor-pointer ${
                    active
                      ? 'bg-[#F7DCE8]/20 text-[#FFFAFC] font-semibold'
                      : 'text-[#F7DCE8]/80 hover:bg-white/10'
                  }`}
                >
                  <span className="truncate pr-2">
                    {track.title} — {track.artist}
                  </span>
                  <span className="text-[10px] text-[#E8CA87] shrink-0">
                    {track.type === 'audio' ? 'MP3' : 'YouTube'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="rounded-full bg-gradient-to-r from-[#3D2745]/92 via-[#49354F]/92 to-[#3A2541]/92 border border-[#E8CA87]/40 shadow-[0_8px_30px_rgba(73,53,79,0.45)] backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 flex items-center justify-between gap-2">
        {/* Track Info */}
        <button
          type="button"
          onClick={() => setShowTrackMenu((prev) => !prev)}
          className="flex items-center gap-2.5 min-w-0 text-left group cursor-pointer"
          aria-label="Choose Nasheed track"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-[#E8CA87]/60 shrink-0 bg-[#2C1B33]">
            <img
              src={birthdayConfig.artwork.islamicDuaBackdrop}
              alt="Nasheed cover"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] text-[#E8CA87] leading-none mb-0.5 truncate">
              {isLoading
                ? 'Loading...'
                : isPlaying
                  ? 'Now Playing'
                  : awaitingFirstTap
                    ? 'Tap anywhere to play'
                    : 'Nasheed Paused'}
            </div>
            <div className="text-xs font-medium text-[#FFFAFC] truncate max-w-[82px] xs:max-w-[115px] sm:max-w-[160px] flex items-center gap-1">
              <span className="truncate">{currentTrack.title}</span>
              <ChevronDown className="w-3 h-3 text-[#F7DCE8]/80 shrink-0" />
            </div>
          </div>
        </button>

        {/* Playback Controls */}
        <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={prevTrack}
            aria-label="Previous track"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[#F7DCE8]/85 hover:text-[#FFFAFC] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            data-music-toggle="true"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause Nasheed' : 'Play Nasheed'}
            className="w-9 h-9 rounded-full bg-[#FFFAFC] text-[#49354F] flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={nextTrack}
            aria-label="Next track"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[#F7DCE8]/85 hover:text-[#FFFAFC] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Volume & Collapse */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setVolume(volume === 0 ? 70 : 0)}
            aria-label={volume === 0 ? 'Unmute' : 'Mute'}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#F7DCE8]/85 hover:text-[#FFFAFC] cursor-pointer"
          >
            {volume === 0 ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Nasheed volume"
            className="nasheed-slider w-11 sm:w-20 cursor-pointer"
          />
          {variant === 'floating' && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Minimize music player"
              className="w-7 h-7 rounded-full flex items-center justify-center text-[#F7DCE8]/80 hover:text-[#FFFAFC] cursor-pointer"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
