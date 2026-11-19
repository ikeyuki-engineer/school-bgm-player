import React from 'react';
import type { Track } from '../types/player';

interface TrackListProps {
  tracks: Track[];
  currentTrackIndex: number;
  isPlaying: boolean;
  onSelectTrack: (index: number) => void;
}

export const TrackList: React.FC<TrackListProps> = ({
  tracks,
  currentTrackIndex,
  isPlaying,
  onSelectTrack,
}) => {
  return (
    <div className="track-list-card">
      <div className="track-list-header">
        <h3 className="track-list-title">楽曲一覧</h3>
        <span className="track-count">全 {tracks.length} 曲</span>
      </div>

      <ul className="track-items-list" role="list">
        {tracks.map((track, index) => {
          const isSelected = index === currentTrackIndex;
          return (
            <li key={track.id} className="track-item-wrapper">
              <button
                type="button"
                className={`track-item-btn ${isSelected ? 'active' : ''}`}
                onClick={() => onSelectTrack(index)}
                aria-current={isSelected ? 'true' : undefined}
                aria-label={`${index + 1}番目の楽曲: ${track.title}${isSelected ? (isPlaying ? '（再生中）' : '（選択中）') : ''}`}
              >
                <div className="track-item-left">
                  <span className="track-index-num">
                    {isSelected && isPlaying ? (
                      <span className="equalizer-icon" aria-label="再生中">
                        <span className="eq-bar bar-1"></span>
                        <span className="eq-bar bar-2"></span>
                        <span className="eq-bar bar-3"></span>
                      </span>
                    ) : (
                      (index + 1).toString().padStart(2, '0')
                    )}
                  </span>
                  <div className="track-details">
                    <span className="track-name">{track.title}</span>
                  </div>
                </div>

                <div className="track-item-right">
                  {isSelected && (
                    <span className={`track-badge ${isPlaying ? 'playing' : 'selected'}`}>
                      {isPlaying ? '再生中' : '選択中'}
                    </span>
                  )}
                  <span className="play-cue-icon" aria-hidden="true">
                    ▶
                  </span>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
