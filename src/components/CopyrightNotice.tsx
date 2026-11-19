import React from 'react';

export const CopyrightNotice: React.FC = () => {
  return (
    <footer className="copyright-footer">
      <div className="copyright-container">
        <p className="copyright-line">本プレイヤーでは、BGMerのフリーBGM素材を使用しています。</p>
        <p className="copyright-line">使用楽曲の著作権および原盤権は、それぞれの権利者に帰属します。</p>
        <p className="copyright-credit">
          <strong>音楽：BGMer</strong>
        </p>
        <div className="copyright-links">
          <a
            href="https://bgmer.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="copyright-link"
          >
            BGMer 公式サイト
            <span className="external-mark" aria-hidden="true">
              ↗
            </span>
          </a>
          <span className="link-divider" aria-hidden="true">
            |
          </span>
          <a
            href="https://bgmer.net/terms/"
            target="_blank"
            rel="noopener noreferrer"
            className="copyright-link"
          >
            利用規約
            <span className="external-mark" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};
