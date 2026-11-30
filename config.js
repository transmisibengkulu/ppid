// Konfigurasi TVRI Display untuk GitHub Pages.
// Isi dengan URL Web App Apps Script yang berakhiran /exec.
window.TVRI_CONFIG = {
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbwG8N4bpImNgnyJ-6zl3TKzFquXxQSAvzmxsByw0G_HbWoyauheuHusqUDP--BMuyXT/exec',

  // Playlist video dari Google Sheets (isi SEKALI saja).
  // Tempel link Google Sheet (dibagikan "Siapa saja yang memiliki link" → Viewer).
  // Tiap baris Sheet berisi link Google Drive video. Menambah/menghapus video
  // cukup dari Sheet, tanpa mengubah repo. Kosongkan untuk memakai videos.json.
  VIDEO_SHEET_URL: 'https://docs.google.com/spreadsheets/d/1nQziPez5nExFy8O5S7oWBcR84Pdd03auaf0SoRXO06k/edit?usp=drive_link',

  // Opsional: nama tab di Sheet (mis. 'Video'). Bila kosong, tab mengikuti
  // gid pada link di atas, atau tab pertama.
  VIDEO_SHEET_NAME: 'Video',

  // Sumber video awal: 'drive' (playlist Sheet/Drive) atau 'live' (siaran OTT TVRI).
  // Bisa diganti kapan saja tanpa update repo lewat tab 'Pengaturan' di Sheet:
  // tulis "Sumber Video" di kolom A dan "Live" atau "Drive" di kolom B.
  VIDEO_SOURCE_MODE: 'drive',
  VIDEO_SETTINGS_SHEET_NAME: 'Pengaturan',
  // Link siaran live (HLS .m3u8, wajib https). Bisa juga diisi di tab 'Pengaturan':
  // "Link Live" di kolom A dan URL-nya di kolom B.
  LIVE_STREAM_URL: 'https://ott-balancer.tvri.go.id/live/eds/Bengkulu/hls/Bengkulu.m3u8',

  // API key Google (Google Drive API) untuk memutar video dari Google Drive.
  // Google Drive memblokir pemutaran video langsung dari situs lain, jadi video
  // diputar lewat Drive API. Batasi key ini: hanya "Google Drive API" dan
  // HTTP referrer https://transmisibengkulu.github.io/*
  GOOGLE_API_KEY: 'AIzaSyApodYM2PTlbMZID1mwR2bwoIQiWG-WlKc'
};
