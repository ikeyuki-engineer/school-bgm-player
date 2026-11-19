interface HeaderProps {
  isPlaying: boolean;
  isLoading: boolean;
}

export const Header: React.FC<HeaderProps> = ({ isPlaying, isLoading }) => {
  return (
    <header className="player-header">
      <div className="header-brand">
        <div className="header-icon" aria-hidden="true">
          🎵
        </div>
        <div>
          <h1 className="header-title">教室 BGMプレイヤー</h1>
          <p className="header-subtitle">プログラミング教室・体験会用</p>
        </div>
      </div>
      <div className="header-status">
        {isLoading ? (
          <span className="status-badge loading">
            <span className="pulse-dot"></span> 読み込み中
          </span>
        ) : isPlaying ? (
          <span className="status-badge playing">
            <span className="pulse-dot active"></span> 再生中
          </span>
        ) : (
          <span className="status-badge paused">一時停止中</span>
        )}
      </div>
    </header>
  );
};
