<div align="center">

<img src="public/zenva-mark.svg" width="96" height="96" alt="Zenva Logo" />

# Zenva Web

**Halaman resmi penjelasan produk dan unduhan APK Zenva untuk Android.**  
Dibangun dengan React, TypeScript, Tailwind CSS v4, dan Framer Motion.

<p>
  <a href="https://github.com/putrarawr/Zenva-Mobile"><strong>Source Code Android (Zenva-Mobile)</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://whatsapp.com/channel/0029VbEDiGs4NVipo2KXvY11"><strong>Saluran Info Update WhatsApp</strong></a>
</p>

</div>

---

## Ringkasan

Repositori ini berisi website resmi **Zenva** untuk memperkenalkan fitur utama aplikasi, menampilkan cuplikan layar asli perangkat Android, menyediakan unduhan paket APK langsung (`public/downloads/zenva-v1.2.0.apk`), serta panduan pembaruan agar daftar putar (*playlist*) dan data pengguna tidak hilang saat update versi.

## Tampilan & Isi Halaman

- **Penjelajah Layar Interaktif (7 Layar Asli)**: Beralih antar cuplikan layar *Pemutar*, *Pustaka & Auto-Backup*, *Podcast*, *Mode Meja Lanskap*, *Dynamic Island*, *Profil & Rak Vinyl*, hingga *Papan Peringkat Global* menggunakan transisi Framer Motion.
- **Unduhan APK Langsung**: Menyajikan file APK `Zenva-v1.2.0.apk` beserta pengingat langkah update di tempat (*Perbarui* tanpa *Uninstall*).
- **Panduan Perlindungan Data Update**: Menjelaskan penggunaan `com.sonora.mobile`, `hasFragileUserData`, **Arsip Playlist Dihapus**, dan cadangan otomatis di `Documents/Zenva/zenva_playlists_backup.json`.
- **CTA Info Update Resmi**: Tautan langsung ke [Saluran WhatsApp Zenva](https://whatsapp.com/channel/0029VbEDiGs4NVipo2KXvY11).

## Pengembangan & Deploy

```bash
npm install
npm run dev
```

Untuk build produksi:

```bash
npm run build
```

Output siap deploy tersedia di folder `dist/` (kompatibel langsung dengan Vercel, Cloudflare Pages, atau Netlify dengan preset **Vite**).

---

## Tautan Terkait

- **Source Code Aplikasi Android**: [github.com/putrarawr/Zenva-Mobile](https://github.com/putrarawr/Zenva-Mobile)
- **Saluran WhatsApp Info Update Resmi**: [Saluran WhatsApp Zenva](https://whatsapp.com/channel/0029VbEDiGs4NVipo2KXvY11)
