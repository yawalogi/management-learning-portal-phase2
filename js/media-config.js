/*
 * 動画の配信方式を切り替える設定。
 * provider:
 *   "file"    公開候補内の動画ファイルを再生する（現在のローカル確認用）
 *   "youtube" YouTube の埋め込みプレーヤーを使う。youtubeId に動画IDを入れる。
 *   "drive"   Google Drive のプレビューを埋め込む。driveFileId にファイルIDを入れる。
 * 第1回は本人が承認してYouTubeへ限定公開でアップロードしたv05の動画 dzWhzEdTOqM を使う（2026年12月23日）。
 * 第2回は本人が承認し、YouTubeへ限定公開でアップロードしたv08の動画 0oCAXXlmve4 を使う（2026年12月22日）。
 * 第3回は本人が承認し、YouTubeへ限定公開でアップロードしたv02の動画 w5sSe3MAzgM を使う（2026年12月24日）。
 */
window.COHORT2_MEDIA = {
  lesson01: {
    provider: "youtube",
    file: "../media/lesson01.mp4",
    youtubeId: "dzWhzEdTOqM",
    driveFileId: ""
  },
  lesson02: {
    provider: "youtube",
    file: "../media/lesson02.mp4",
    youtubeId: "0oCAXXlmve4",
    driveFileId: ""
  },
  lesson03: {
    provider: "youtube",
    file: "../media/lesson03.mp4",
    youtubeId: "w5sSe3MAzgM",
    driveFileId: ""
  },
  lesson04: {
    provider: "youtube",
    file: "../media/lesson04.mp4",
    youtubeId: "F1N_vYMz6LQ",
    driveFileId: ""
  },
  lesson05: {
    provider: "youtube",
    file: "../media/lesson05.mp4",
    youtubeId: "1ISng3Tv8Rw",
    driveFileId: ""
  },
  lesson06: {
    provider: "youtube",
    file: "../media/lesson06.mp4",
    youtubeId: "wd04JPhXElo",
    driveFileId: ""
  },
  lesson07: {
    provider: "youtube",
    file: "../media/lesson07.mp4",
    youtubeId: "cIP2mhorJko",
    driveFileId: ""
  },
  lesson08: {
    provider: "youtube",
    file: "../media/lesson08.mp4",
    youtubeId: "3_nKI-0Vrqs",
    driveFileId: ""
  },
  practice: {
    provider: "youtube",
    file: "../media/practice.mp4",
    youtubeId: "WTiifK9CkS4",
    driveFileId: ""
  }
};
