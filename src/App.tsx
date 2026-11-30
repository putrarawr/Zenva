import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'

const WHATSAPP_CHANNEL_URL = 'https://whatsapp.com/channel/0029VbEDiGs4NVipo2KXvY11'
const APK_DOWNLOAD_URL = '/downloads/zenva-v1.2.0.apk'
const APK_FILE_NAME = 'Zenva-v1.2.0.apk'

interface ScreenShowcaseItem {
  id: string
  tab: string
  title: string
  summary: string
  src: string
  alt: string
  isLandscape?: boolean
}

const APP_SCREENS: ScreenShowcaseItem[] = [
  {
    id: 'player',
    tab: 'Pemutar',
    title: 'Layar Putar Adaptif',
    summary:
      'Warna latar mengikuti sampul album secara langsung, lengkap dengan unduhan offline, lirik sinkron, efek suara, antrean pintar, dan profil artis.',
    src: '/screens/player.png',
    alt: 'Tampilan layar Now Playing di aplikasi Zenva',
  },
  {
    id: 'library',
    tab: 'Pustaka',
    title: 'Pustaka & Auto-Backup',
    summary:
      'Impor playlist dari Spotify, simpan lagu untuk didengar offline, dan lindungi daftar putarmu melalui Arsip Playlist Dihapus serta cadangan otomatis.',
    src: '/screens/library.png',
    alt: 'Tampilan Pustaka Kamu di aplikasi Zenva beserta Auto-Backup dan Arsip Playlist',
  },
  {
    id: 'podcast',
    tab: 'Podcast',
    title: 'Podcast & Riwayat Lanjut',
    summary:
      'Jelajahi Top Podcast Indonesia per kategori dan lanjutkan episode tepat di detik terakhir kamu berhenti.',
    src: '/screens/podcast.png',
    alt: 'Tampilan halaman Podcast dan Cerita di aplikasi Zenva',
  },
  {
    id: 'landscape',
    tab: 'Mode Meja',
    title: 'Lirik Lanskap Penuh',
    summary:
      'Putar ponsel ke posisi horizontal untuk ruang lirik penuh tanpa bilah yang mengganggu, cocok diletakkan di meja kerja.',
    src: '/screens/landscape-lyrics.png',
    alt: 'Tampilan Mode Meja Lirik Lanskap penuh di Zenva',
    isLandscape: true,
  },
  {
    id: 'island',
    tab: 'Dynamic Island',
    title: 'Kapsul Kamera Terkalibrasi',
    summary:
      'Pilih dari lima gaya kapsul (Klasik iOS, Neon Aura, Kaca Cair, Piringan Vinyl, Minimalis Wave) dan atur posisi X/Y mengikuti kamera ponselmu.',
    src: '/screens/dynamic-island.png',
    alt: 'Pengaturan gaya dan kalibrasi posisi Dynamic Island di Zenva',
  },
  {
    id: 'profile',
    tab: 'Profil',
    title: 'Jejak Audio & Rak Vinyl',
    summary:
      'Atur banner dan foto profil kustom, lihat grafik sidik jari audio, piringan vinyl artis teratas, dan lencana pendengar.',
    src: '/screens/profile.png',
    alt: 'Tampilan Profil Pendengar dengan Jejak Audio dan Rak Vinyl Artis di Zenva',
  },
  {
    id: 'leaderboard',
    tab: 'Peringkat',
    title: 'Papan Peringkat & Tier',
    summary:
      'Kumpulkan XP dari menit dengar untuk naik dari tingkat Pendengar (I) hingga Virtuoso (XCIX) dan pantau posisimu secara global.',
    src: '/screens/leaderboard.png',
    alt: 'Tampilan Papan Peringkat Global dan tingkatan Tier di Zenva',
  },
]

const UPDATE_FAQ = [
  {
    q: 'Apakah playlist Spotify, lagu favorit, dan unduhan offline hilang saat update?',
    a: 'Tidak. Selama kamu memasang APK baru langsung di atas aplikasi Zenva yang sudah terpasang (tanpa menghapus aplikasi lama), seluruh database SQLite, daftar putar, lagu disukai, riwayat putar, dan pengaturan tetap dipertahankan.',
  },
  {
    q: 'Bagaimana cara memasang pembaruan APK yang benar?',
    a: 'Unduh file APK terbaru dari halaman ini, buka file tersebut dari pengelola berkas Android, lalu ketuk tombol Perbarui (Update). Jangan ketuk Uninstall terlebih dahulu.',
  },
  {
    q: 'Bagaimana jika suatu saat ponsel di-reset atau saya tidak sengaja menghapus Zenva?',
    a: 'Zenva otomatis mencadangkan daftar putar ke folder bersama Documents/Zenva/zenva_playlists_backup.json dan menandai data aplikasi dengan hasFragileUserData. Saat dipasang ulang di perangkat yang sama dengan izin penyimpanan aktif, daftar putar akan dipulihkan otomatis.',
  },
  {
    q: 'Di mana saya bisa mengetahui rilis versi baru paling cepat?',
    a: 'Semua pengumuman versi baru, catatan perubahan, dan tautan unduhan terbaru diumumkan langsung melalui Saluran WhatsApp resmi Zenva.',
  },
]

const REVEAL_VIEWPORT = { once: true, amount: 0.18 } as const
const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const

function ZenvaMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 108 108"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="108" height="108" rx="24" fill="#121318" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
      <path
        d="M54 25 A29 29 0 1 1 26.8 64"
        stroke="rgba(255,255,255,0.34)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="31.4" cy="40" r="2.2" fill="#A1A1AA" />
      <rect x="37" y="40" width="6" height="28" rx="3" fill="#FFFFFF" />
      <rect x="45.5" y="34" width="6" height="40" rx="3" fill="#FFFFFF" />
      <rect x="54" y="38" width="6" height="32" rx="3" fill="#E4E4E7" />
      <rect x="62.5" y="43" width="6" height="22" rx="3" fill="#D4D4D8" />
      <rect x="71" y="47.5" width="6" height="13" rx="3" fill="#A1A1AA" />
    </svg>
  )
}

export default function App() {
  const [selectedScreenId, setSelectedScreenId] = useState<string>(APP_SCREENS[0].id)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0)
  const [showInstallTip, setShowInstallTip] = useState(false)

  const activeScreen = APP_SCREENS.find((item) => item.id === selectedScreenId) ?? APP_SCREENS[0]

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowInstallTip(false)
        setMobileNavOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#08080A] text-[#F4F4F6] overflow-x-clip">
        {/* Static Editorial Header (tanpa floating bar) */}
        <header className="border-b border-white/10 bg-[#08080A]">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
            <a
              href="#"
              className="flex items-center gap-3 rounded-lg text-[#F4F4F6] transition-opacity hover:opacity-85"
            >
              <ZenvaMark className="h-9 w-9 shrink-0" />
              <div>
                <span className="block text-base font-extrabold tracking-tight text-white">Zenva</span>
                <span className="block text-[11px] font-medium text-[#A1A1AA]">Android · v1.2.0</span>
              </div>
            </a>

            <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
              <a href="#tentang" className="text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white">
                Apa itu Zenva
              </a>
              <a href="#fitur" className="text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white">
                Tampilan & Fitur
              </a>
              <a href="#update" className="text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white">
                Panduan Update
              </a>
              <a
                href={WHATSAPP_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 bg-[#121318] px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#E2C799]/60 hover:text-[#E2C799]"
              >
                Saluran Update
              </a>
            </nav>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-label="Buka menu navigasi"
              className="flex h-11 min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#121318] px-3 text-sm font-semibold text-white md:hidden"
            >
              {mobileNavOpen ? 'Tutup' : 'Menu'}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {mobileNavOpen && (
              <motion.nav
                aria-label="Navigasi seluler"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                className="overflow-hidden border-t border-white/10 bg-[#0D0E12] md:hidden"
              >
                <div className="flex flex-col gap-1 px-5 py-3">
                  <a
                    href="#tentang"
                    onClick={() => setMobileNavOpen(false)}
                    className="flex min-h-[44px] items-center text-sm font-medium text-[#D4D4D8]"
                  >
                    Apa itu Zenva
                  </a>
                  <a
                    href="#fitur"
                    onClick={() => setMobileNavOpen(false)}
                    className="flex min-h-[44px] items-center text-sm font-medium text-[#D4D4D8]"
                  >
                    Tampilan & Fitur
                  </a>
                  <a
                    href="#update"
                    onClick={() => setMobileNavOpen(false)}
                    className="flex min-h-[44px] items-center text-sm font-medium text-[#D4D4D8]"
                  >
                    Panduan Update
                  </a>
                  <a
                    href={WHATSAPP_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileNavOpen(false)}
                    className="mt-1 flex min-h-[44px] items-center justify-center rounded-lg border border-[#E2C799]/45 bg-[#E2C799]/10 px-4 text-sm font-semibold text-[#E2C799]"
                  >
                    Saluran Info Update WhatsApp
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* Section 1: Hero & Interactive Real Screen Showcase */}
          <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                className="lg:col-span-5"
              >
                <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[48px]">
                  Ruang dengar musik, podcast, dan lirik tanpa iklan.
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B4B4BC]">
                  Zenva adalah aplikasi pemutar audio Android yang menggabungkan streaming musik tanpa jeda iklan,
                  podcast Indonesia, lirik sinkron penuh layar, Dynamic Island terkalibrasi, dan pencadangan playlist otomatis.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={APK_DOWNLOAD_URL}
                    download={APK_FILE_NAME}
                    onClick={() => setShowInstallTip(true)}
                    className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#E2C799] px-5 py-3 text-[13.5px] font-extrabold text-[#090A0D] transition-colors hover:bg-[#ebd4ab]"
                  >
                    <span>Unduh APK v1.2.0</span>
                    <span className="rounded bg-[#090A0D]/12 px-1.5 py-0.5 text-[11px] font-bold">25 MB</span>
                  </a>

                  <a
                    href={WHATSAPP_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#121318] px-4 py-3 text-[13.5px] font-semibold text-white transition-colors hover:border-[#E2C799]/50 hover:text-[#E2C799]"
                  >
                    Info Update WhatsApp
                  </a>
                </div>

                <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#8E8E98]">Versi Terbaru</dt>
                    <dd className="mt-1 text-sm font-bold text-white">v1.2.0 (Build 2)</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#8E8E98]">Kompatibilitas</dt>
                    <dd className="mt-1 text-sm font-bold text-white">Android 8.0 ke atas</dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#8E8E98]">Data Update</dt>
                    <dd className="mt-1 text-sm font-bold text-[#E2C799]">Playlist tetap aman</dd>
                  </div>
                </dl>
              </motion.div>

              {/* Interactive Real App Screenshot Explorer */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: 0.04, ease: EASE_EDITORIAL }}
                className="lg:col-span-7"
              >
                <div className="rounded-2xl border border-white/10 bg-[#101115] p-4 sm:p-6">
                  {/* Screen switcher buttons */}
                  <div
                    role="tablist"
                    aria-label="Pilih cuplikan layar Zenva"
                    className="flex flex-wrap gap-1.5 pb-4 border-b border-white/10"
                  >
                    {APP_SCREENS.map((screen) => {
                      const active = screen.id === activeScreen.id
                      return (
                        <button
                          key={screen.id}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setSelectedScreenId(screen.id)}
                          className={`relative min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                            active ? 'text-[#090A0D]' : 'text-[#A1A1AA] hover:text-white'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="activeScreenTab"
                              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                              className="absolute inset-0 rounded-lg bg-[#E2C799]"
                            />
                          )}
                          <span className="relative z-10">{screen.tab}</span>
                        </button>
                      )
                    })}
                  </div>

                  {/* Active Screenshot Display */}
                  <div className="mt-5 flex flex-col items-center">
                    <div className="flex h-[430px] w-full items-center justify-center sm:h-[470px]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeScreen.id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                          className="flex h-full w-full items-center justify-center"
                        >
                          <img
                            src={activeScreen.src}
                            alt={activeScreen.alt}
                            className={
                              activeScreen.isLandscape
                                ? 'max-h-[260px] w-full rounded-xl border border-white/15 object-contain shadow-2xl'
                                : 'h-full w-auto max-w-full rounded-[22px] border border-white/15 object-contain shadow-2xl'
                            }
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="mt-5 w-full border-t border-white/10 pt-4 text-left">
                      <h2 className="text-sm font-bold text-white">{activeScreen.title}</h2>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                        {activeScreen.summary}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Section 2: Apa itu Zenva? Editorial Exposition */}
          <section id="tentang" className="border-t border-white/10 bg-[#0B0C0F]">
            <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#E2C799]">
                    Apa itu Zenva
                  </h2>
                  <p className="mt-3 text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                    Dibuat untuk mendengarkan musik dan cerita dengan fokus penuh, langsung di Android.
                  </p>
                </div>
                <div className="space-y-4 text-sm leading-relaxed text-[#B4B4BC] sm:text-base lg:col-span-7">
                  <p>
                    Banyak aplikasi streaming membatasi kontrol pemutaran, menyisipkan iklan di tengah lagu, atau
                    memisahkan musik dari file audio lokal milikmu. Zenva menyatukan streaming lagu, podcast Indonesia,
                    file musik lokal perangkat, dan lirik sinkron dalam satu antarmuka gelap yang tenang.
                  </p>
                  <p>
                    Seluruh warna latar di layar putar bergerak mengikuti sampul lagu yang sedang berjalan. Kamu bisa
                    mengunduh lagu untuk diputar offline, mengimpor daftar putar dari Spotify, mengaktifkan radio artis
                    yang searah selera, hingga memotong foto pribadi menjadi Kartu 3D dan Video Lirik.
                  </p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Section 3: Tampilan & Fitur Nyata (Rhythm Bervariasi, Bukan Card Grid Seragam) */}
          <section id="fitur" className="border-t border-white/10">
            <div className="mx-auto max-w-6xl space-y-24 px-5 py-16 md:px-8 md:py-24">
              {/* Narrative Band A: Audio + Podcast + Mode Meja */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                className="space-y-10"
              >
                <div className="max-w-2xl">
                  <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Musik, podcast, dan mode meja lanskap dalam satu aliran.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#B4B4BC] sm:text-base">
                    Berpindah dari lagu ke episode podcast terbaru atau meletakkan ponsel horizontal dengan lirik penuh layar
                    dilakukan tanpa membuka aplikasi terpisah.
                  </p>
                </div>

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                  <div className="grid grid-cols-2 gap-4 lg:col-span-5">
                    <div className="rounded-2xl border border-white/10 bg-[#101115] p-3">
                      <img
                        src="/screens/player.png"
                        alt="Layar putar musik dengan latar warna sampul album dan tentang artis"
                        className="w-full rounded-xl"
                        loading="lazy"
                      />
                      <p className="mt-2.5 text-xs font-medium text-[#A1A1AA]">
                        Layar putar adaptif dan ringkasan artis
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-[#101115] p-3">
                      <img
                        src="/screens/podcast.png"
                        alt="Halaman Podcast Indonesia dan riwayat lanjut dengar"
                        className="w-full rounded-xl"
                        loading="lazy"
                      />
                      <p className="mt-2.5 text-xs font-medium text-[#A1A1AA]">
                        Top Podcast & lanjut di detik terakhir
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#101115] p-4 sm:p-6 lg:col-span-7">
                    <img
                      src="/screens/landscape-lyrics.png"
                      alt="Mode Meja Lanskap dengan lirik sinkron ukuran besar"
                      className="w-full rounded-xl border border-white/10"
                      loading="lazy"
                    />
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <h3 className="text-sm font-bold text-white">Mode Meja Lanskap</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                          Lirik sinkron berjalan mulus di layar horizontal tanpa menu bertumpuk. Ketuk area kosong bila ingin
                          memunculkan progres dan tombol kontrol lagu.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">Studio Kartu 3D & Video Lirik</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                          Tahan baris lirik favorit untuk membuat kartu poster atau video swipe MP4, atau susun 1 sampai 6 lagu
                          menjadi kartu 3D dengan foto subjek yang dipotong otomatis.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Narrative Band B: Dynamic Island & Kalibrasi */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                className="grid grid-cols-1 items-center gap-10 border-t border-white/10 pt-16 lg:grid-cols-12"
              >
                <div className="order-2 flex justify-center lg:order-1 lg:col-span-5">
                  <div className="w-full max-w-[300px] rounded-2xl border border-white/10 bg-[#101115] p-3">
                    <img
                      src="/screens/dynamic-island.png"
                      alt="Pengaturan lima gaya Dynamic Island dan slider kalibrasi kamera"
                      className="w-full rounded-xl"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="order-1 space-y-5 lg:order-2 lg:col-span-7">
                  <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Dynamic Island yang menyesuaikan letak kamera ponselmu.
                  </h2>
                  <p className="text-sm leading-relaxed text-[#B4B4BC] sm:text-base">
                    Posisi lubang kamera setiap ponsel Android berbeda. Zenva menyediakan penggeser kalibrasi horizontal,
                    vertikal, lebar, dan tinggi secara langsung sehingga kapsul musik duduk tepat di sekitar kamera depan.
                  </p>
                  <ul className="grid grid-cols-1 gap-3 border-t border-white/10 pt-5 text-sm text-[#D4D4D8] sm:grid-cols-2">
                    <li className="rounded-xl border border-white/10 bg-[#101115] px-4 py-3">
                      <span className="block font-bold text-white">5 Gaya Kapsul</span>
                      <span className="mt-0.5 block text-xs text-[#A1A1AA]">
                        Klasik iOS, Neon Aura, Kaca Cair, Piringan Vinyl, dan Minimalis Wave.
                      </span>
                    </li>
                    <li className="rounded-xl border border-white/10 bg-[#101115] px-4 py-3">
                      <span className="block font-bold text-white">Lirik Langsung di Kapsul</span>
                      <span className="mt-0.5 block text-xs text-[#A1A1AA]">
                        Baris lirik lagu tampil langsung di tengah pil saat kamu berpindah ke aplikasi lain.
                      </span>
                    </li>
                  </ul>
                </div>
              </motion.div>

              {/* Narrative Band C: Profil, Tier & Papan Peringkat */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                className="grid grid-cols-1 items-center gap-10 border-t border-white/10 pt-16 lg:grid-cols-12"
              >
                <div className="space-y-5 lg:col-span-5">
                  <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Profil personal, Rak Vinyl artis, dan Papan Peringkat Global.
                  </h2>
                  <p className="text-sm leading-relaxed text-[#B4B4BC] sm:text-base">
                    Setiap menit dengar mencatat jejak audio unikmu, menampilkan artis terfavorit dalam format piringan vinyl
                    yang bisa diketuk langsung ke profil artisnya, serta menaikkan Tier Romawi dari Pendengar (I) hingga
                    Virtuoso (XCIX).
                  </p>
                  <div className="space-y-2 border-t border-white/10 pt-4 text-xs text-[#A1A1AA] sm:text-sm">
                    <p>
                      <strong className="font-semibold text-white">7 Jenjang Tier:</strong> Pendengar, Melodis, Kurator,
                      Audiophile, Maestro, Sovereign, dan Virtuoso.
                    </p>
                    <p>
                      <strong className="font-semibold text-white">Wrapped Berkala:</strong> Rekap persona musik dan lagu
                      teratas terbuka setiap akhir bulan dan akhir tahun.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 lg:col-span-7">
                  <div className="rounded-2xl border border-white/10 bg-[#101115] p-3">
                    <img
                      src="/screens/profile.png"
                      alt="Halaman Profil Zenva dengan banner kustom, Tier Maestro, Jejak Audio, dan Rak Vinyl"
                      className="w-full rounded-xl"
                      loading="lazy"
                    />
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#101115] p-3">
                    <img
                      src="/screens/leaderboard.png"
                      alt="Halaman Papan Peringkat Global Zenva beserta daftar tingkatan Tier"
                      className="w-full rounded-xl"
                      loading="lazy"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Section 4: Cara Update Tanpa Menghapus Playlist & Data */}
          <section id="update" className="border-t border-white/10 bg-[#0B0C0F]">
            <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <div className="rounded-2xl border border-white/10 bg-[#101115] p-3">
                    <img
                      src="/screens/library.png"
                      alt="Pustaka Zenva yang menampilkan badge Auto-Backup dan Arsip Playlist Dihapus"
                      className="w-full rounded-xl"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="space-y-8 lg:col-span-8">
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      Update Zenva tanpa kehilangan playlist, lagu favorit, atau riwayat putar.
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#B4B4BC] sm:text-base">
                      Setiap rilis APK Zenva mempertahankan identitas paket yang sama (<code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-white">com.sonora.mobile</code>) dan menaikkan versi secara bertahap agar Android dapat memperbarui aplikasi secara langsung di tempat.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-white/10 bg-[#121318] p-4">
                      <span className="text-xs font-extrabold text-[#E2C799]">LANGKAH 01</span>
                      <h3 className="mt-1.5 text-sm font-bold text-white">Jangan Uninstall</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                        Biarkan aplikasi Zenva versi lama tetap terpasang di ponsel sebelum memasang file APK terbaru.
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#121318] p-4">
                      <span className="text-xs font-extrabold text-[#E2C799]">LANGKAH 02</span>
                      <h3 className="mt-1.5 text-sm font-bold text-white">Pilih Perbarui (Update)</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                        Buka file APK hasil unduhan lalu ketuk Perbarui. Playlist, riwayat, dan lagu offline otomatis terbawa.
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#121318] p-4">
                      <span className="text-xs font-extrabold text-[#E2C799]">PERLINDUNGAN GANDA</span>
                      <h3 className="mt-1.5 text-sm font-bold text-white">Vault & Arsip Otomatis</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                        Daftar putar dicadangkan otomatis ke Documents/Zenva dan dapat dipulihkan dari Arsip Playlist.
                      </p>
                    </div>
                  </div>

                  {/* Real Product Update Questions Accordion */}
                  <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#101115]">
                    {UPDATE_FAQ.map((item, idx) => {
                      const isOpen = openFaqIdx === idx
                      return (
                        <div key={item.q}>
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-sm font-semibold text-white transition-colors hover:bg-white/[0.03]"
                          >
                            <span>{item.q}</span>
                            <span className="shrink-0 text-base font-bold text-[#E2C799]">
                              {isOpen ? '−' : '+'}
                            </span>
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                                className="overflow-hidden"
                              >
                                <p className="px-5 pb-4 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                                  {item.a}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )
                    })}
                  </div>

                  {/* Final Combined Download + WhatsApp Channel CTA */}
                  <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E2C799]/30 bg-[#121318] p-6 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-extrabold text-white">
                        Dapatkan kabar rilis Zenva berikutnya lebih dulu
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#B4B4BC] sm:text-sm">
                        Catatan pembaruan, perbaikan bug, dan rilis APK baru dibagikan lewat Saluran WhatsApp resmi Zenva.
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
                      <a
                        href={WHATSAPP_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#E2C799] px-5 py-2.5 text-sm font-extrabold text-[#090A0D] transition-colors hover:bg-[#ebd4ab]"
                      >
                        Buka Saluran WhatsApp
                      </a>
                      <a
                        href={APK_DOWNLOAD_URL}
                        download={APK_FILE_NAME}
                        onClick={() => setShowInstallTip(true)}
                        className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-white/15 bg-[#0B0C0F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/35"
                      >
                        Unduh APK v1.2.0
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        {/* Minimal Grounded Footer */}
        <footer className="border-t border-white/10 bg-[#08080A]">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 text-xs text-[#8E8E98] sm:flex-row sm:items-center md:px-8">
            <div className="flex items-center gap-3">
              <ZenvaMark className="h-7 w-7" />
              <div>
                <p className="font-semibold text-white">Zenva untuk Android</p>
                <p>Paket com.sonora.mobile · Versi 1.2.0 (25 MB)</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={APK_DOWNLOAD_URL}
                download={APK_FILE_NAME}
                onClick={() => setShowInstallTip(true)}
                className="font-semibold text-[#D4D4D8] transition-colors hover:text-white"
              >
                Unduh APK
              </a>
              <a
                href={WHATSAPP_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#E2C799] transition-opacity hover:opacity-80"
              >
                Saluran Info Update WhatsApp
              </a>
            </div>
          </div>
        </footer>

        {/* Modal Reminder Saat User Mengunduh APK (Closable with Escape) */}
        <AnimatePresence>
          {showInstallTip && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="install-tip-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
              onClick={() => setShowInstallTip(false)}
            >
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl border border-white/15 bg-[#121318] p-6"
              >
                <h2 id="install-tip-title" className="text-lg font-extrabold text-white">
                  Unduhan {APK_FILE_NAME} dimulai
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#B4B4BC]">
                  Jika kamu sudah memasang versi Zenva sebelumnya, langsung buka file APK yang selesai diunduh dan pilih{' '}
                  <strong className="text-white">Perbarui (Update)</strong> tanpa menghapus aplikasi lama agar semua playlist
                  dan riwayat tetap tersimpan.
                </p>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
                  <a
                    href={WHATSAPP_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 px-4 text-xs font-semibold text-[#E2C799] hover:border-[#E2C799]/60"
                  >
                    Gabung Saluran Update
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowInstallTip(false)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-white px-5 text-xs font-bold text-[#090A0D] hover:bg-[#E4E4E7]"
                  >
                    Mengerti
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
