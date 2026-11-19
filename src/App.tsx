import React from 'react';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { useWakeLock } from './hooks/useWakeLock';
import { Header } from './components/Header';
import { NowPlaying } from './components/NowPlaying';
import { TrackList } from './components/TrackList';
import { CopyrightNotice } from './components/CopyrightNotice';
import './App.css';

export const App: React.FC = () => {
  const {
    tracks,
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
  } = useAudioPlayer();

  // 再生中はiPad画面のスリープを防止
  useWakeLock(isPlaying);

  return (
    <div className="app-layout">
      <Header isPlaying={isPlaying} isLoading={isLoading} />

      <main className="main-content">
        <div className="player-grid">
          {/* メイン再生パネル */}
          <section className="section-now-playing" aria-label="再生コントロール">
            <NowPlaying
              currentTrack={currentTrack}
              trackIndex={currentTrackIndex}
              totalTracks={tracks.length}
              isPlaying={isPlaying}
              isLoading={isLoading}
              currentTime={currentTime}
              duration={duration}
              repeatMode={repeatMode}
              errorMessage={errorMessage}
              onTogglePlay={togglePlay}
              onPrevTrack={prevTrack}
              onNextTrack={nextTrack}
              onSeek={seek}
              onToggleRepeatMode={toggleRepeatMode}
              onRetry={retry}
            />
          </section>

          {/* 楽曲一覧パネル */}
          <section className="section-track-list" aria-label="プレイリスト">
            <TrackList
              tracks={tracks}
              currentTrackIndex={currentTrackIndex}
              isPlaying={isPlaying}
              onSelectTrack={selectTrack}
            />
          </section>
        </div>
      </main>

      <CopyrightNotice />
    </div>
  );
};

export default App;
