# プログラミング教室向け BGMプレイヤー

プログラミング教室の授業中や体験会で使用する、Web型のシンプルなBGMプレイヤーです。  
iPadのSafariからのアクセス・操作を最優先に設計されています。

---

## 🌐 本番公開URL & QRコード

- **本番URL**: **[https://school-bgm-player.pages.dev/](https://school-bgm-player.pages.dev/)**

iPadやスマートフォンのカメラで以下のQRコードを読み取ると、直接プレイヤーにアクセスできます。

<p align="center">
  <img src="docs/qr-code.png" width="220" alt="教室BGMプレイヤー QRコード" />
</p>

---

## 🎵 主な特徴

- **直感的で落ち着いたUI**: 保護者やスタッフが見ても違和感のない、シンプルで視認性の高いデザイン
- **iPad・スマホ両対応**: 指で押しやすい大型タッチターゲット、画面幅に合わせたレスポンシブ設計
- **画面スリープ防止**: 再生中は Screen Wake Lock API により端末の画面自動消灯を防止
- **リピート機能**: 全曲リピート（初期設定）および単曲リピートに対応
- **設定の永続化**: 最後に選択した楽曲とリピートモードを `localStorage` に自動保存・次回アクセス時に復元（※自動再生は行いません）
- **安定した再生制御**: 連続操作時でも競合しない HTML Audio API 設計、ローディング表示、エラー通知・再試行機能

---

## 🎼 収録楽曲

本プレイヤーでは、**BGMer** のフリーBGM素材を使用しています。  
使用楽曲の著作権および原盤権は、それぞれの権利者に帰属します。

| 曲順 | 曲名 | ファイル名 |
| :---: | :--- | :--- |
| 1 | 日曜のおわりに | `日曜のおわりに.mp3` |
| 2 | ガーデンパーティー | `ガーデンパーティー.mp3` |
| 3 | 電気街の悪魔 | `電気街の悪魔.mp3` |
| 4 | 雫のワルツ | `雫のワルツ.mp3` |
| 5 | うきわにゆられ | `うきわにゆられ.mp3` |
| 6 | 角砂糖をもうひとつ | `角砂糖をもうひとつ.mp3` |

- **音楽**: [BGMer (https://bgmer.net/)](https://bgmer.net/)
- **利用規約**: [BGMer 利用規約 (https://bgmer.net/terms/)](https://bgmer.net/terms/)

---

## 🛠 技術構成

- **フロントエンド**: React 19 / TypeScript
- **ビルドツール**: Vite 6
- **音声制御**: HTML Audio API / Screen Wake Lock API
- **ホスティング**: Cloudflare Pages
- **音声圧縮**: FFmpeg（MP3 128kbps / 44.1kHz / Stereo）

---

## 💻 開発・実行環境

- **Node.js**: `v26.13.1`（NVM for Windows で管理、`.nvmrc` 配置済み）
- **npm**: `v11.20.0`

### セットアップ

```bash
# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev

# プロダクションビルド（型チェック + ビルド）
npm run build

# ビルド成果物のプレビュー
npm run preview
```

---

## 📁 ディレクトリ構成

```text
school-bgm-player/
├── docs/
│   └── qr-code.png         # README用アクセスQRコード
├── public/
│   ├── audio/              # 圧縮済みBGM音源（全6曲）
│   └── favicon.svg
├── src/
│   ├── components/         # UIコンポーネント
│   │   ├── Header.tsx      # ヘッダー・再生状態バッジ
│   │   ├── NowPlaying.tsx  # 再生パネル・シークバー・操作ボタン
│   │   ├── TrackList.tsx   # 楽曲一覧リスト
│   │   └── CopyrightNotice.tsx # 著作権クレジット
│   ├── constants/          # トラック一覧・定数定義
│   ├── hooks/              # カスタムフック（音声制御・WakeLock）
│   │   ├── useAudioPlayer.ts
│   │   └── useWakeLock.ts
│   ├── types/              # TypeScript型定義
│   ├── utils/              # ユーティリティ（時間フォーマット等）
│   ├── App.tsx             # メインレイアウト
│   ├── App.css             # アプリスタイル
│   └── main.tsx
├── .nvmrc                  # Node.jsバージョン指定（26.13.1）
├── package.json
└── README.md
```
