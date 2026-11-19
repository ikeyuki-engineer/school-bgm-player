import React, { useRef } from 'react';
import type { Track, RepeatMode } from '../types/player';
import { formatTime } from '../utils/formatTime';

interface NowPlayingProps {
  currentTrack: Track;
  trackIndex: number;
  totalTracks: number;
  isPlaying: boolean;
  isLoading: boolean;
  currentTime: number;
  duration: number;
  repeatMode: RepeatMode;
  errorMessage: string | null;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onSeek: (time: number) => void;
  onToggleRepeatMode: () => void;
  onRetry: () => void;
}

export const NowPlaying: React.FC<NowPlayingProps> = ({
  currentTrack,
  trackIndex,
  totalTracks,
  isPlaying,
  isLoading,
  currentTime,
  duration,
  repeatMode,
  errorMessage,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  onSeek,
  onToggleRepeatMode,
  onRetry,
}) => {
  // ドラッグ中は timeupdate による値の上書きを防ぐため、操作中フラグを管理
  const isSeeking = useRef(false);
  const seekValueRef = useRef<number>(currentTime);

  const handleSeekStart = () => {
    isSeeking.current = true;
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    seekValueRef.current = parseFloat(e.target.value);
    // Android でのリアルタイムフィードバックのために即時反映
    onSeek(seekValueRef.current);
  };

  // PointerUp / TouchEnd で確実にシークを確定させる（Android Chrome 対策）
  const handleSeekCommit = () => {
    isSeeking.current = false;
    onSeek(seekValueRef.current);
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="now-playing-card">
      {errorMessage && (
        <div className="error-banner" role="alert">
          <p className="error-text">⚠️ {errorMessage}</p>
          <button
            type="button"
            className="retry-button"
            onClick={onRetry}
            aria-label="再試行"
          >
            再試行
          </button>
        </div>
      )}

      <div className="track-info">
        <span className="track-number">
          Track {trackIndex + 1} / {totalTracks}
        </span>
        <h2 className="current-title">{currentTrack.title}</h2>
        <p className="artist-name">音楽：BGMer</p>
      </div>

      {/* シークバー */}
      <div className="seekbar-container">
        <div className="time-display">
          <span className="current-time">{formatTime(currentTime)}</span>
          <span className="duration-time">{formatTime(duration)}</span>
        </div>
        <div className="range-wrapper">
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.5}
            value={currentTime}
            className="seekbar-input"
            aria-label="再生位置"
            style={{
              background: `linear-gradient(to right, var(--color-primary) ${progressPercent}%, var(--color-seekbar-bg) ${progressPercent}%)`,
            }}
            onChange={handleSeekChange}
            onPointerDown={handleSeekStart}
            onPointerUp={handleSeekCommit}
            onTouchEnd={handleSeekCommit}
          />
        </div>
      </div>

      {/* コントロールエリア */}
      <div className="controls-area">
        {/* メイン再生操作 */}
        <div className="main-playback-controls">
          <button
            type="button"
            className="control-btn prev-btn"
            onClick={onPrevTrack}
            title="前の曲へ"
            aria-label="前の曲へ"
          >
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
              <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
            </svg>
          </button>

          <button
            type="button"
            className={`control-btn play-main-btn ${isPlaying ? 'playing' : ''}`}
            onClick={onTogglePlay}
            disabled={isLoading}
            title={isPlaying ? '一時停止' : '再生'}
            aria-label={isPlaying ? '一時停止' : '再生'}
          >
            {isLoading ? (
              <span className="spinner" aria-hidden="true"></span>
            ) : isPlaying ? (
              <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor" aria-hidden="true">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="control-btn next-btn"
            onClick={onNextTrack}
            title="次の曲へ"
            aria-label="次の曲へ"
          >
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>
        </div>

        {/* リピートモードボタン */}
        <div className="sub-controls">
          <button
            type="button"
            className={`control-btn mode-btn ${repeatMode === 'single' ? 'active' : ''}`}
            onClick={onToggleRepeatMode}
            aria-label={
              repeatMode === 'single'
                ? '単曲リピート中。全曲リピートへ切り替える'
                : '全曲リピート中。単曲リピートへ切り替える'
            }
          >
            <span className="mode-icon" aria-hidden="true">
              {repeatMode === 'single' ? '🔂' : '🔁'}
            </span>
            <span className="mode-label">
              {repeatMode === 'single' ? '1曲リピート' : '全曲リピート'}
            </span>
          </button>
        </div>
      </div>

      {/* 音量注記 */}
      <div className="ipad-volume-note">
        <span className="volume-icon" aria-hidden="true">🔊</span>
        <span>音量は端末本体の音量ボタンで調整してください</span>
      </div>
    </div>
  );
};
