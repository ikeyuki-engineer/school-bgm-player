import { useState, useEffect, useRef, useCallback } from 'react';
import type { Track, RepeatMode } from '../types/player';
import {
  TRACKS,
  STORAGE_KEY_LAST_TRACK,
  STORAGE_KEY_REPEAT_MODE,
} from '../constants/tracks';

function getStoredTrackIndex(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LAST_TRACK);
    if (raw !== null) {
      const idx = parseInt(raw, 10);
      if (!Number.isNaN(idx) && idx >= 0 && idx < TRACKS.length) {
        return idx;
      }
    }
  } catch {
    // localStorageが利用できない環境への対策
  }
  return 0;
}

function getStoredRepeatMode(): RepeatMode {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_REPEAT_MODE);
    if (raw === 'single' || raw === 'playlist') {
      return raw;
    }
  } catch {
    // ignore
  }
  return 'playlist';
}

export function useAudioPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(getStoredTrackIndex);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>(getStoredRepeatMode);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playPromiseRef = useRef<Promise<void> | null>(null);
  const shouldPlayOnLoadRef = useRef<boolean>(false);
  const repeatModeRef = useRef<RepeatMode>(repeatMode);

  // repeatModeの最新値をrefで保持
  useEffect(() => {
    repeatModeRef.current = repeatMode;
    try {
      localStorage.setItem(STORAGE_KEY_REPEAT_MODE, repeatMode);
    } catch {
      // ignore
    }
  }, [repeatMode]);

  // currentTrackIndexの更新をlocalStorageに反映
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LAST_TRACK, currentTrackIndex.toString());
    } catch {
      // ignore
    }
  }, [currentTrackIndex]);

  const currentTrack: Track = TRACKS[currentTrackIndex] ?? TRACKS[0];

  // 音声要素の初期化
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
      setIsLoading(false);
      setErrorMessage(null);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleWaiting = () => {
      setIsLoading(true);
    };

    const handlePlaying = () => {
      setIsLoading(false);
      setIsPlaying(true);
      setErrorMessage(null);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleError = () => {
      setIsLoading(false);
      setIsPlaying(false);
      setErrorMessage('音源の読み込みまたは再生に失敗しました。再試行ボタンを押してください。');
    };

    const handleEnded = () => {
      const mode = repeatModeRef.current;
      if (mode === 'single') {
        audio.currentTime = 0;
        void audio.play().catch(() => {
          setIsPlaying(false);
        });
      } else {
        // playlistリピート
        setCurrentTrackIndex((prev) => {
          const nextIndex = (prev + 1) % TRACKS.length;
          shouldPlayOnLoadRef.current = true;
          return nextIndex;
        });
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);
    audio.addEventListener('ended', handleEnded);

    // 初期トラックのsrcを設定（自動再生はしない）
    audio.src = TRACKS[currentTrackIndex].src;
    audio.load();

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []); // 初回のみ設定

  // トラック変更時の音声切り替え
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const targetSrc = TRACKS[currentTrackIndex].src;
    // 既存と異なる場合のみ更新
    if (!audio.src.endsWith(encodeURI(targetSrc)) && !audio.src.endsWith(targetSrc)) {
      setIsLoading(true);
      setErrorMessage(null);
      setCurrentTime(0);
      setDuration(0);

      // 前の再生を安全に停止
      if (playPromiseRef.current) {
        playPromiseRef.current
          .then(() => {
            audio.pause();
            audio.src = targetSrc;
            audio.load();
            if (shouldPlayOnLoadRef.current) {
              playPromiseRef.current = audio.play();
              playPromiseRef.current.catch(() => {
                setIsPlaying(false);
              });
            }
          })
          .catch(() => {
            audio.src = targetSrc;
            audio.load();
            if (shouldPlayOnLoadRef.current) {
              playPromiseRef.current = audio.play();
              playPromiseRef.current.catch(() => {
                setIsPlaying(false);
              });
            }
          });
      } else {
        audio.pause();
        audio.src = targetSrc;
        audio.load();
        if (shouldPlayOnLoadRef.current) {
          playPromiseRef.current = audio.play();
          playPromiseRef.current.catch(() => {
            setIsPlaying(false);
          });
        }
      }
    }
  }, [currentTrackIndex]);

  // 再生制御
  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setErrorMessage(null);
    shouldPlayOnLoadRef.current = true;
    playPromiseRef.current = audio.play();
    playPromiseRef.current.catch((err: unknown) => {
      // ユーザー操作なしの自動再生ブロックや一時停止による競合をハンドリング
      if (err instanceof Error && err.name !== 'AbortError') {
        setErrorMessage('再生に失敗しました。もう一度お試しください。');
      }
      setIsPlaying(false);
    });
  }, []);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    shouldPlayOnLoadRef.current = false;
    if (playPromiseRef.current) {
      playPromiseRef.current
        .then(() => {
          audio.pause();
          setIsPlaying(false);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  // 曲の直接選択
  const selectTrack = useCallback((index: number) => {
    if (index < 0 || index >= TRACKS.length) return;
    shouldPlayOnLoadRef.current = true;
    setCurrentTrackIndex(index);
  }, []);

  // 次の曲へ
  const nextTrack = useCallback(() => {
    shouldPlayOnLoadRef.current = true;
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  }, []);

  // 前の曲へ（3秒以上再生している場合は曲の先頭へ、3秒未満なら前の曲へ）
  const prevTrack = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    shouldPlayOnLoadRef.current = true;
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  }, []);

  // シーク
  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setCurrentTime(time);
  }, []);

  // リピートモードの切り替え
  const toggleRepeatMode = useCallback(() => {
    setRepeatMode((prev) => (prev === 'playlist' ? 'single' : 'playlist'));
  }, []);

  // エラー再試行
  const retry = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setErrorMessage(null);
    audio.load();
    play();
  }, [play]);

  return {
    tracks: TRACKS,
    currentTrack,
    currentTrackIndex,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    repeatMode,
    errorMessage,
    togglePlay,
    selectTrack,
    nextTrack,
    prevTrack,
    seek,
    toggleRepeatMode,
    retry,
  };
}
