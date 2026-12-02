import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { birthdayConfig, NasheedTrack } from '../config/birthdayConfig';

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    elementId: string,
    options: {
      height: string;
      width: string;
      videoId: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayer;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface MusicContextValue {
  tracks: NasheedTrack[];
  currentTrack: NasheedTrack;
  isPlaying: boolean;
  isLoading: boolean;
  awaitingFirstTap: boolean;
  volume: number;
  error: string | null;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  setVolume: (val: number) => void;
  selectTrack: (trackId: string, autoPlay?: boolean) => void;
  nextTrack: () => void;
  prevTrack: () => void;
}

const VOLUME_STORAGE_KEY = 'mawa_nasheed_volume';
const TRACK_STORAGE_KEY = 'mawa_nasheed_track';

const MusicContext = createContext<MusicContextValue | null>(null);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const tracks = birthdayConfig.music.tracks;

  const [currentTrackId, setCurrentTrackId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(TRACK_STORAGE_KEY);
      if (saved && tracks.some((t) => t.id === saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return tracks[0].id;
  });

  const [volume, setVolumeState] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(VOLUME_STORAGE_KEY);
      if (saved !== null) {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 100) return parsed;
      }
    } catch {
      // ignore
    }
    return 70;
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [awaitingFirstTap, setAwaitingFirstTap] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const volumeRef = useRef(volume);
  const userPausedRef = useRef(false);
  volumeRef.current = volume;

  const currentTrack =
    tracks.find((t) => t.id === currentTrackId) ?? tracks[0];

  // Cleanup YT player on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore
        }
        ytPlayerRef.current = null;
      }
    };
  }, []);

  const stopAllPlayers = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (ytPlayerRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }
  }, []);

  const startHtmlAudio = useCallback(
    (track: NasheedTrack, options?: { silentAutoplayAttempt?: boolean }) => {
      if (!track.audioUrl) {
        setError('Audio URL is missing for this Nasheed.');
        setIsPlaying(false);
        return;
      }

      setError(null);

      const audio = audioRef.current;
      if (!audio) return;

      const currentTrackAttr = audio.getAttribute('data-track-id');
      if (currentTrackAttr === track.id && !audio.paused) {
        setIsLoading(false);
        setIsPlaying(true);
        setAwaitingFirstTap(false);
        return;
      }

      setIsLoading(true);
      if (currentTrackAttr !== track.id) {
        audio.src = track.audioUrl;
        audio.setAttribute('data-track-id', track.id);
        audio.load();
      }
      audio.volume = volumeRef.current / 100;

      audio.onplaying = () => {
        setIsLoading(false);
        setIsPlaying(true);
        setAwaitingFirstTap(false);
        setError(null);
      };
      audio.onpause = () => {
        setIsPlaying(false);
      };
      audio.onerror = () => {
        setIsLoading(false);
        setIsPlaying(false);
        setError('Unable to load the Nasheed audio file.');
      };

      audio
        .play()
        .then(() => {
          setIsLoading(false);
          setIsPlaying(true);
          setAwaitingFirstTap(false);
        })
        .catch((err) => {
          if (err instanceof DOMException && err.name === 'AbortError') return;
          setIsLoading(false);
          setIsPlaying(false);
          if (options?.silentAutoplayAttempt) {
            setAwaitingFirstTap(true);
          } else {
            setError('Tap play again to start the Nasheed.');
          }
        });
    },
    []
  );

  const startYouTubeTrack = useCallback((track: NasheedTrack) => {
    if (!track.youtubeId) {
      setError('YouTube video ID is missing.');
      setIsPlaying(false);
      return;
    }

    setError(null);
    setIsLoading(true);

    const mountPlayer = () => {
      if (!window.YT || !window.YT.Player) return;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore
        }
        ytPlayerRef.current = null;
      }

      ytPlayerRef.current = new window.YT.Player('yt-nasheed-host', {
        height: '1',
        width: '1',
        videoId: track.youtubeId!,
        playerVars: {
          autoplay: 1,
          controls: 0,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
        },
        events: {
          onReady: (event) => {
            event.target.setVolume(volumeRef.current);
            event.target.playVideo();
            setIsLoading(false);
          },
          onStateChange: (event) => {
            if (event.data === 1) {
              setIsPlaying(true);
              setIsLoading(false);
              setError(null);
            } else if (event.data === 2) {
              setIsPlaying(false);
            } else if (event.data === 0) {
              ytPlayerRef.current?.playVideo();
            }
          },
          onError: (event) => {
            setIsLoading(false);
            setIsPlaying(false);
            if (event.data === 101 || event.data === 150) {
              setError(
                'This YouTube video has embedding disabled by its owner. Please switch to the MP3 Nasheed.'
              );
            } else {
              setError('YouTube playback failed or is unavailable.');
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      mountPlayer();
      return;
    }

    const existingScript = document.getElementById('yt-iframe-api');
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.id = 'yt-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      mountPlayer();
    };
  }, []);

  const play = useCallback(() => {
    userPausedRef.current = false;
    setAwaitingFirstTap(false);
    if (currentTrack.type === 'audio') {
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.pauseVideo();
        } catch {
          // ignore
        }
      }
      startHtmlAudio(currentTrack);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.setVolume(volumeRef.current);
          ytPlayerRef.current.playVideo();
          setIsPlaying(true);
        } catch {
          startYouTubeTrack(currentTrack);
        }
      } else {
        startYouTubeTrack(currentTrack);
      }
    }
  }, [currentTrack, startHtmlAudio, startYouTubeTrack]);

  const pause = useCallback(() => {
    userPausedRef.current = true;
    setAwaitingFirstTap(false);
    stopAllPlayers();
    setIsPlaying(false);
  }, [stopAllPlayers]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  // Attempt automatic playback immediately when entering the website
  useEffect(() => {
    if (userPausedRef.current) return;
    if (currentTrack.type === 'audio') {
      startHtmlAudio(currentTrack, { silentAutoplayAttempt: true });
    } else {
      setAwaitingFirstTap(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // If browser blocked unmuted autoplay on entry, start automatically on the very first real tap/click/key anywhere
  useEffect(() => {
    if (!awaitingFirstTap || isPlaying || userPausedRef.current) return;

    const unlock = (event: Event) => {
      if (userPausedRef.current) return;
      if (
        event.target instanceof Element &&
        event.target.closest('[data-music-toggle]')
      ) {
        return;
      }
      if (currentTrack.type === 'audio') {
        startHtmlAudio(currentTrack, { silentAutoplayAttempt: true });
      } else {
        play();
      }
    };

    window.addEventListener('click', unlock, { capture: true });
    window.addEventListener('touchend', unlock, { capture: true, passive: true });
    window.addEventListener('pointerup', unlock, { capture: true });
    window.addEventListener('keydown', unlock, { capture: true });

    return () => {
      window.removeEventListener('click', unlock, { capture: true });
      window.removeEventListener('touchend', unlock, { capture: true });
      window.removeEventListener('pointerup', unlock, { capture: true });
      window.removeEventListener('keydown', unlock, { capture: true });
    };
  }, [awaitingFirstTap, isPlaying, currentTrack, startHtmlAudio, play]);

  const setVolume = useCallback((val: number) => {
    const clamped = Math.max(0, Math.min(100, val));
    setVolumeState(clamped);
    try {
      localStorage.setItem(VOLUME_STORAGE_KEY, String(clamped));
    } catch {
      // ignore
    }
    if (audioRef.current) {
      audioRef.current.volume = clamped / 100;
    }
    if (ytPlayerRef.current) {
      try {
        ytPlayerRef.current.setVolume(clamped);
      } catch {
        // ignore
      }
    }
  }, []);

  const selectTrack = useCallback(
    (trackId: string, autoPlay = true) => {
      const found = tracks.find((t) => t.id === trackId);
      if (!found) return;
      stopAllPlayers();
      setIsPlaying(false);
      setError(null);
      setCurrentTrackId(trackId);
      try {
        localStorage.setItem(TRACK_STORAGE_KEY, trackId);
      } catch {
        // ignore
      }
      if (autoPlay) {
        if (found.type === 'audio') {
          startHtmlAudio(found);
        } else {
          startYouTubeTrack(found);
        }
      }
    },
    [tracks, stopAllPlayers, startHtmlAudio, startYouTubeTrack]
  );

  const nextTrack = useCallback(() => {
    const idx = tracks.findIndex((t) => t.id === currentTrackId);
    const next = tracks[(idx + 1) % tracks.length];
    selectTrack(next.id, isPlaying);
  }, [tracks, currentTrackId, selectTrack, isPlaying]);

  const prevTrack = useCallback(() => {
    const idx = tracks.findIndex((t) => t.id === currentTrackId);
    const prev = tracks[(idx - 1 + tracks.length) % tracks.length];
    selectTrack(prev.id, isPlaying);
  }, [tracks, currentTrackId, selectTrack, isPlaying]);

  return (
    <MusicContext.Provider
      value={{
        tracks,
        currentTrack,
        isPlaying,
        isLoading,
        awaitingFirstTap,
        volume,
        error,
        play,
        pause,
        togglePlay,
        setVolume,
        selectTrack,
        nextTrack,
        prevTrack,
      }}
    >
      <audio
        ref={audioRef}
        src={currentTrack.type === 'audio' ? currentTrack.audioUrl : undefined}
        data-track-id={currentTrack.type === 'audio' ? currentTrack.id : ''}
        autoPlay
        loop
        playsInline
        preload="metadata"
        className="hidden"
        aria-hidden="true"
      />
      <div
        id="yt-nasheed-host"
        className="sr-only pointer-events-none fixed -left-[9999px] -top-[9999px]"
        aria-hidden="true"
      />
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error('useMusic must be used within MusicProvider');
  }
  return ctx;
}
