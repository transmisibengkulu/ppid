# TVRI Bengkulu — Integrasi CSV dari tautan Google Drive

## Prinsip integrasi
- Halaman Admin `Apps_Script/index.html` adalah salinan asli yang diberikan pengguna; tampilannya tidak diubah.
- `Apps_Script/Code.gs` membaca jadwal dari tautan Drive pada sheet yang memiliki kolom `Date` dan `File csv`. CSV dibaca langsung, tidak diimpor ke sheet `Program` untuk kebutuhan Display.
- CSV menggunakan kolom `Start time`, `Name`, dan `Short description`; `Duration` serta `Date` dibaca bila tersedia. Bila CSV tidak memiliki tanggal pada baris, tanggal pada tabel tautan atau tanggal dari nama file digunakan sebagai cadangan.
- Foto dibaca dari sheet `Foto`: kolom `Name` ditampilkan sebagai deskripsi dan `Image` menjadi tautan foto. Tautan Drive harus dapat dibaca oleh Display (biasanya izin berbagi Viewer dengan link).
- Video dapat berasal dari **Google Sheets berisi link Google Drive** (`VIDEO_SHEET_URL` di `config.js`) atau dari `videos.json` di repository. Bila Sheet diisi, Sheet dipakai; bila Sheet kosong/gagal dibaca, `videos.json` menjadi cadangan.
- GitHub Pages mengambil data satu kali saat halaman dibuka. Jam dan perpindahan program dihitung di browser; foto tetap berganti dari data yang sudah dimuat. Video diputar otomatis, berurutan, lalu kembali ke video pertama setelah video terakhir selesai.

## Pemasangan
1. Di project Apps Script yang sudah ada, ganti isi `Code.gs` dengan `Apps_Script/Code.gs`.
2. **Jangan ganti `index.html` Admin bila halaman Admin Anda masih sama dengan file asli.** File dalam paket disertakan sebagai salinan asli saja.
3. Deploy ulang Apps Script sebagai Web App. Pastikan akun eksekusi memiliki akses ke file CSV di Google Drive. Endpoint `page=data` mengirim data jadwal dan foto ke Display.
4. Di repository GitHub Pages, unggah isi folder `GitHub_Pages` ke root repository. Pertahankan atau isi `APPS_SCRIPT_URL` pada `config.js` dengan URL Web App yang berakhiran `/exec`.
5. Isi `videos.json` dengan path relatif file video yang memang sudah ada di repository. Contoh:

```json
{
  "videos": [
    "videos/video1.mp4",
    "videos/video2.mp4"
  ]
}
```

`videos.json` juga menerima link Google Drive, misalnya `{ "src": "https://drive.google.com/file/d/ID_FILE/view", "name": "PROMO" }`.

## Menambah video tanpa mengubah repo (Google Sheets + Google Drive)
1. Unggah video (MP4 H.264/AAC) ke Google Drive → Bagikan → **Siapa saja yang memiliki link** (Viewer) → salin link.
2. Buat Google Sheet (atau tab baru, mis. `Video`) dengan header `Nama`, `Link`, dan opsional `Aktif`. Satu baris = satu video, diputar berurutan dari atas.
3. Bagikan Sheet: **Siapa saja yang memiliki link** (Viewer).
4. Sekali saja: isi `VIDEO_SHEET_URL` di `config.js` dengan link Sheet tersebut (dan `VIDEO_SHEET_NAME` bila memakai tab tertentu).
5. Sekali saja: buat API key Google untuk memutar video Drive. Google Drive memblokir pemutaran `<video>` langsung dari situs lain (403), sehingga video diputar lewat Google Drive API:
   - Buka https://console.cloud.google.com → buat/pilih project → **APIs & Services → Library** → aktifkan **Google Drive API**.
   - **APIs & Services → Credentials → Create credentials → API key**.
   - Edit key: *Application restrictions* = **Websites**, isi `https://transmisibengkulu.github.io/*`; *API restrictions* = **Google Drive API** saja.
   - Tempel key ke `GOOGLE_API_KEY` di `config.js`. Key ini memang terlihat publik di halaman, tetapi aman karena hanya bisa dipakai dari domain tersebut dan hanya untuk Drive API.

Setelah itu, menambah/menghapus video cukup dengan mengubah baris di Sheet. Video Drive diunduh **sekali** lalu disimpan di cache browser TV dan diputar dari sana (tidak diunduh ulang tiap putaran — unduhan berulang memicu blokir "automated queries" dari Google). Bila Google Drive menolak unduhan, display sementara memutar `videos.json` dari repo dan mencoba Drive lagi setiap 15 menit. Isi `TIDAK` pada kolom `Aktif` untuk melewati video tanpa menghapus barisnya. Display memeriksa ulang Sheet setiap kali satu putaran playlist selesai, jadi video baru ikut tampil tanpa me-reload halaman. Video yang gagal dimuat dilewati otomatis.

## Format sheet
### Tabel tautan CSV
Header minimal: `Date` dan `File csv`. Kolom `ID`, `Created`, dan `Created_By` didukung dan dapat tetap dipakai.

### Sheet foto
Nama tab: `Foto`. Header yang digunakan: `Name`, `Date`, dan `Image`; kolom `ID` dan `Created_By` boleh tetap ada.

Catatan: jadwal CSV yang memiliki kolom tanggal menggunakan tanggal pada CSV. Untuk format tanggal ambigu `D/M/YYYY` pada CSV, kode mengikuti format file jadwal TVRI (misalnya `3/9/2026` = 3 September 2026). Pada kolom `Date` di sheet tautan dan foto, format teks ambigu seperti `10/1/2026` dibaca sebagai `1 Oktober 2026`; nilai tanggal asli Google Sheets dibaca sebagai tanggal.

## Jadwal sholat & imsakiyah
Bar jadwal sholat di header (samping logo) memakai data resmi Kemenag dari `api.myquran.com` untuk Kota Bengkulu (kode `0710`). Data diambil sebulan sekali dan disimpan di browser, sehingga tetap tampil bila koneksi sempat putus. Kotak hijau menandai waktu sholat yang sedang berlangsung (waktu terakhir yang sudah masuk). Untuk kota lain, tambahkan `PRAYER_CITY_ID` dan `PRAYER_CITY_NAME` di `config.js` (cari kode kota di `https://api.myquran.com/v2/sholat/kota/cari/<nama>`).

## Pengaturan display dari halaman Admin (tanpa update repo)
Display membaca tab **`Pengaturan`** di Google Sheet setiap 1 menit. Karena Admin Apps Script menampilkan setiap tab sebagai menu dan setiap kolom sebagai isian form, pengaturan ini bisa diubah langsung dari Admin.

**Sekali saja, siapkan:**
1. Buat tab baru bernama `Pengaturan` dengan header: `ID`, `Name`, `Jadwal Sholat`, `Sumber Video`, `Link Live`, `Created_By`.
2. Di tab `Settings`, tambahkan tiga baris (Field Name / Type / Placeholder / Dropdown Options / Required / Filter):
   - `Jadwal Sholat` / `dropdown` / `Tampilkan jadwal sholat` / `Aktif, Tidak Aktif` / `FALSE` / `FALSE`
   - `Sumber Video` / `dropdown` / `Pilih sumber video` / `Drive, Live` / `FALSE` / `FALSE`
   - `Link Live` / `url` / `Link siaran .m3u8` / *(kosong)* / `FALSE` / `FALSE`
3. Di Admin, buka menu **Pengaturan** → tambah **satu** baris: Name `Display`, Jadwal Sholat `Aktif`, Sumber Video `Drive`. `Link Live` boleh dikosongkan.
4. Pastikan akun yang boleh mengubah pengaturan memiliki `Pengaturan` di kolom `Allowed Sheets` (tab `Users`).

**Arti pengaturan:**
- `Jadwal Sholat`: `Aktif` = bar jadwal sholat & imsakiyah tampil; `Tidak Aktif` = disembunyikan.
- `Sumber Video`: `Drive` = playlist dari tab `Video`; `Live` = siaran live TVRI Bengkulu.
- `Link Live`: bila kosong, dipakai siaran resmi `https://ott-balancer.tvri.go.id/live/eds/Bengkulu/hls/Bengkulu.m3u8`.
- Bila siaran live gagal, display otomatis kembali ke playlist Drive dan mencoba live lagi setiap 5 menit.
- Format lama (kolom A = nama pengaturan, kolom B = nilainya) juga tetap dikenali.


## Video adzan otomatis
- Tambahkan video di tab `Video` dengan **Name** (atau nama file di Google Drive) mengandung `Adzan Maghrib`. Pola yang sama juga berlaku untuk `Adzan Subuh`, `Adzan Dzuhur`, `Adzan Ashar`, dan `Adzan Isya`.
- Video adzan **tidak ikut playlist biasa**. Video itu diputar otomatis tepat pada waktu sholatnya (jadwal Kemenag Kota Bengkulu yang sama dengan bar jadwal sholat), menyela video Drive atau siaran live, lalu tayangan sebelumnya dilanjutkan.
- Bila tidak ada video adzan, playlist Drive/live berjalan seperti biasa.
- Video dengan `Status` **Tidak Aktif** tidak diputar sama sekali, termasuk video adzan.
- Adzan dicoba diputar dengan suara; bila browser TV menolak autoplay bersuara, video tetap diputar tanpa suara (atur browser/kiosk TV agar mengizinkan autoplay dengan suara).
