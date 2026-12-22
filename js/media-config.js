/*
 * 動画の配信方式を切り替える設定。
 * provider:
 *   "file"    公開候補内の動画ファイルを再生する（現在のローカル確認用）
 *   "youtube" YouTube の埋め込みプレーヤーを使う。youtubeId に動画IDを入れる。
 *   "drive"   Google Drive のプレビューを埋め込む。driveFileId にファイルIDを入れる。
 * 第1回は本人がYouTubeへ限定公開でアップロードした動画 mVGc5qOnphQ を使う（2026年12月22日）。
 * 第2回は本人が承認し、YouTubeへ限定公開でアップロードしたv08の動画 0oCAXXlmve4 を使う（2026年12月22日）。
 */
window.COHORT2_MEDIA = {
  lesson01: {
    provider: "youtube",
    file: "../media/lesson01.mp4",
    youtubeId: "mVGc5qOnphQ",
    driveFileId: ""
  },
  lesson02: {
    provider: "youtube",
    file: "../media/lesson02.mp4",
    youtubeId: "0oCAXXlmve4",
    driveFileId: ""
  }
};
