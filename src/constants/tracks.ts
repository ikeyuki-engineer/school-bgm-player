import type { Track } from '../types/player';

export const TRACKS: Track[] = [
  {
    id: 1,
    title: '日曜のおわりに',
    filename: '日曜のおわりに.mp3',
    src: '/audio/日曜のおわりに.mp3',
  },
  {
    id: 2,
    title: 'ガーデンパーティー',
    filename: 'ガーデンパーティー.mp3',
    src: '/audio/ガーデンパーティー.mp3',
  },
  {
    id: 3,
    title: '電気街の悪魔',
    filename: '電気街の悪魔.mp3',
    src: '/audio/電気街の悪魔.mp3',
  },
  {
    id: 4,
    title: '雫のワルツ',
    filename: '雫のワルツ.mp3',
    src: '/audio/雫のワルツ.mp3',
  },
  {
    id: 5,
    title: 'うきわにゆられ',
    filename: 'うきわにゆられ.mp3',
    src: '/audio/うきわにゆられ.mp3',
  },
  {
    id: 6,
    title: '角砂糖をもうひとつ',
    filename: '角砂糖をもうひとつ.mp3',
    src: '/audio/角砂糖をもうひとつ.mp3',
  },
];

export const STORAGE_KEY_LAST_TRACK = 'school_bgm_last_track_index';
export const STORAGE_KEY_REPEAT_MODE = 'school_bgm_repeat_mode';
