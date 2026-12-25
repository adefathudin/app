(() => {
  'use strict';

  const STORAGE_KEY = 'wamiau_site_lang';

  const TRANSLATIONS = {
    id: {
      meta_home_title: 'WAMiau — Pendamping Serba Bisa WhatsApp',
      meta_home_desc: 'Satu aplikasi Android ringan untuk chat tanpa simpan nomor, buat stiker di Studio, impor stiker Telegram, simpan status, dan kompres media.',
      meta_privacy_title: 'Kebijakan Privasi — WAMiau',
      meta_privacy_desc: 'Kebijakan Privasi resmi aplikasi Android WAMiau (com.adefathudin.wamiau). Transparan soal penyimpanan lokal, izin perangkat, dan layanan pihak ketiga.',
      meta_terms_title: 'Persyaratan Layanan — WAMiau',
      meta_terms_desc: 'Persyaratan Layanan resmi aplikasi Android WAMiau (com.adefathudin.wamiau). Aturan penggunaan, hak kekayaan intelektual, layanan pihak ketiga, dan kontak developer.',

      nav_features: 'Fitur',
      nav_privacy_architecture: 'Privasi & Data',
      nav_privacy_policy: 'Kebijakan Privasi',
      nav_terms: 'Persyaratan Layanan',
      nav_home: 'Beranda',

      hero_badge: 'Android Companion • Offline-First',
      hero_title: 'Chat cepat &amp; stiker <mark>WhatsApp</mark> dalam satu tempat.',
      hero_lead: 'WAMiau menggabungkan Direct Chat tanpa simpan nomor, Studio Stiker dengan hapus background langsung di HP, impor paket Telegram, Status Saver, pemotong video status, hingga kompresor media.',
      hero_cta_features: 'Lihat Semua Alat',
      hero_cta_privacy: 'Baca Kebijakan Privasi',
      hero_fact_pkg: 'Paket:',
      hero_fact_android: 'Android 7.0+',
      hero_fact_no_account: 'Tanpa akun atau login',

      phone_settings: 'Pengaturan',
      phone_bubble_1: 'Ketuk maskot untuk stiker kucing lucu! 🐾',
      phone_bubble_2: 'Purr~ Chat cepat tanpa simpan nomor!',
      phone_bubble_3: 'Foto kegedean? Kompres aja dulu 🐾',
      phone_bubble_4: 'Bikin stiker WhatsApp lucumu sekarang!',
      phone_greeting: 'Pendamping Serba Bisa WhatsApp',
      phone_sub: 'Satu aplikasi untuk chat tanpa simpan nomor, kompres foto & video, simpan & potong status, teks keren, hingga buat stiker.',
      phone_direct_title: 'Chat Langsung WhatsApp',
      phone_direct_placeholder: 'Contoh: 081234567890',
      phone_chat_cta: 'Chat',
      phone_toolkit_title: 'WA Toolkit',
      phone_nav_home: 'Beranda',
      phone_nav_collection: 'Koleksi',
      phone_nav_settings: 'Pengaturan',

      tool_studio_title: 'Sticker Studio',
      tool_studio_sub: 'Foto, teks & video → Stiker WA',
      tool_telegram_title: 'Impor Paket Telegram',
      tool_telegram_sub: 'Impor paket stiker dari tautan Telegram',
      tool_status_title: 'Status Saver',
      tool_status_sub: 'Foto & Video',
      tool_text_title: 'Teks & Template',
      tool_text_sub: 'Format & Gaya',
      tool_split_title: 'Potong',
      tool_split_sub: '15 / 30 / 60 dtk',
      tool_compress_title: 'Kompres',
      tool_compress_sub: 'Foto & Video',
      tool_qr_title: 'QR & Tautan',
      tool_qr_sub: 'Scan QR',
      tool_catalog_title: 'Koleksi Stiker',
      tool_catalog_sub: 'Katalog',

      preview_badge_default: 'Pratinjau Layar Utama',
      preview_caption_default: 'Ketuk Mochi atau salah satu kartu alat di layar HP untuk melihat detail cara kerjanya.',
      preview_chat_empty: 'Masukkan nomor HP di kolom Chat Langsung pada pratinjau untuk melihat tautan wa.me yang dibuat.',
      preview_chat_ready: 'Tautan siap dibuka ke WhatsApp tanpa menyimpan kontak: ',

      tool_detail_studio: 'Buat stiker statis 512×512 WebP atau stiker gerak langsung di perangkat: potong foto, hapus background offline, tambah bingkai telinga kucing, atau ubah klip video.',
      tool_detail_telegram: 'Tempel tautan t.me/addstickers/NamaPaket untuk mengambil pratinjau paket Telegram publik, pilih stiker favorit saja, dan simpan ke koleksimu.',
      tool_detail_status: 'Pilih folder .Statuses melalui Storage Access Framework resmi Android (tanpa izin penyimpanan luas) untuk menyimpan foto atau video status ke galeri.',
      tool_detail_text: 'Format teks WhatsApp (*tebal*, _miring_), ubah gaya huruf Unicode, huruf emoji warna-warni, pesan kosong, pengulang teks, dan template balasan cepat.',
      tool_detail_split: 'Potong video panjang otomatis menjadi klip 15, 30, atau 60 detik siap unggah ke WhatsApp Status.',
      tool_detail_compress: 'Perkecil ukuran foto dan video secara lokal sebelum dikirim agar hemat kuota dan tetap tajam.',
      tool_detail_qr: 'Pindai kode QR nomor WhatsApp dengan kamera atau buat tautan wa.me beserta kode QR yang bisa dibagikan.',
      tool_detail_catalog: 'Jelajahi katalog stiker kucing WAMiau, periksa tiap stiker dalam ukuran penuh, lalu simpan pilihanmu ke koleksi baru atau yang sudah ada.',

      features_kicker: 'Alur Kerja Harian',
      features_title: 'Dibuat untuk tugas WhatsApp yang sering berulang',
      features_sub: 'Setiap alat di WAMiau berfokus pada pekerjaan spesifik agar ringan dibuka saat dibutuhkan.',

      wf_sticker_title: 'Sticker Studio, Impor Telegram & Katalog',
      wf_sticker_desc: 'Olahan stiker otomatis mengikuti batas teknis WhatsApp: kanvas 512×512 WebP, ukuran statis ≤ 100 KB, pemisahan otomatis paket di atas 30 stiker, serta dukungan WhatsApp & WhatsApp Business.',
      wf_sticker_spec_1: '512×512 WebP',
      wf_sticker_spec_2: 'Hapus Background Offline',
      wf_sticker_spec_3: 'Pilih Stiker Tertentu',
      wf_sticker_spec_4: 'Auto-Split 3–30 Stiker',

      wf_direct_title: 'Chat Langsung & Kode QR',
      wf_direct_desc: 'Hubungi kurir, toko online, atau kontak sementara tanpa memenuhi buku telepon. Tempel nomor dari papan klip, pindai kode QR, atau buat kartu tautan wa.me beserta pesan pembuka.',
      wf_direct_spec_1: 'Deteksi Kode Negara',
      wf_direct_spec_2: 'Riwayat Terakhir Lokal',
      wf_direct_spec_3: 'Ekspor QR',

      wf_media_title: 'Utilitas Media & Teks Harian',
      wf_media_desc: 'Semua perkakas pelengkap dikelola langsung dari satu layar beranda tanpa perlu pindah aplikasi.',
      util_1_title: 'Status Saver (SAF)',
      util_1_desc: 'Akses folder status yang dipilih pengguna lewat dialog sistem Android tanpa meminta izin baca seluruh galeri.',
      util_2_title: 'Potong Video 15/30/60s',
      util_2_desc: 'Pecah video panjang menjadi beberapa bagian berurutan yang pas untuk durasi Status.',
      util_3_title: 'Kompres Foto & Video',
      util_3_desc: 'Preset Ringan, Seimbang, dan HD dengan perbandingan ukuran sebelum dan sesudah.',
      util_4_title: 'Teks & Balasan Cepat',
      util_4_desc: 'Simpan template pesan toko/kerja, format teks, huruf warna, dan pesan kosong.',

      arch_kicker: 'Transparansi Data',
      arch_title: 'Apa yang diproses di HP vs. lewat jaringan',
      arch_sub: 'WAMiau dirancang agar mayoritas alat bekerja secara lokal tanpa akun.',

      arch_local_title: 'Berjalan Lokal di Perangkat',
      arch_local_1: '<strong>Koleksi &amp; File Stiker:</strong> Disimpan privat di database Room dan penyimpanan aplikasi di HP Anda.',
      arch_local_2: '<strong>Studio &amp; Media:</strong> Pemotongan gambar, hapus background, kompresi foto/video, dan pemotongan video diproses di perangkat.',
      arch_local_3: '<strong>Riwayat &amp; Template:</strong> Nomor chat terakhir, template balasan cepat, dan tema tersimpan lokal.',
      arch_local_4: '<strong>Izin Minimal:</strong> Menggunakan Android Photo Picker dan SAF tanpa izin baca penyimpanan massal.',

      arch_net_title: 'Membutuhkan Koneksi Internet',
      arch_net_1: '<strong>Impor Paket Telegram:</strong> Hanya saat Anda memasukkan tautan paket Telegram publik untuk dikonversi ke format WebP.',
      arch_net_2: '<strong>Katalog Stiker Online:</strong> Mengambil daftar dan gambar stiker dari server katalog ketika tab Katalog dibuka.',
      arch_net_3: '<strong>Iklan &amp; Pembaruan Play:</strong> SDK Google AdMob dan Google Play Update/Review.',

      banner_title: 'Butuh detail lengkap izin &amp; privasi?',
      banner_desc: 'Lihat dokumentasi lengkap Kebijakan Privasi WAMiau untuk Google Play dan pengguna.',
      banner_cta: 'Buka Kebijakan Privasi',

      footer_desc: 'Aplikasi pendamping independen oleh Ade Fathudin. Tidak berafiliasi dengan WhatsApp LLC maupun Telegram FZ-LLC.',
      footer_contact_label: 'Kontak Developer:',
      footer_copy_email: 'Salin Email',
      footer_copied: 'Tersalin!',

      // Privacy Policy page
      privacy_kicker: 'Dokumen Resmi • com.adefathudin.wamiau',
      privacy_title: 'Kebijakan Privasi WAMiau',
      privacy_lead: 'Penjelasan jelas dan jujur tentang bagaimana WAMiau menangani data, izin perangkat, penyimpanan lokal, serta layanan pihak ketiga.',
      privacy_updated: 'Berlaku sejak: 24 Desember 2026',
      privacy_dev_pill: 'Developer: Ade Fathudin',

      toc_title: 'Daftar Isi',
      toc_1: 'Ringkasan Singkat',
      toc_2: 'Data Lokal di Perangkat',
      toc_3: 'Izin Aplikasi',
      toc_4: 'Fitur Jaringan Opsional',
      toc_5: 'Layanan Pihak Ketiga',
      toc_6: 'Retensi &amp; Penghapusan Data',
      toc_7: 'Privasi Anak',
      toc_8: 'Perubahan &amp; Kontak',

      sum_title: 'Ringkasan Singkat',
      sum_lead: 'WAMiau dirancang agar Anda bisa memakai sebagian besar alat langsung di perangkat tanpa membuat akun atau mengunggah data pribadi.',
      sum_1_t: 'Tanpa Akun &amp; Login',
      sum_1_b: 'Tidak ada pendaftaran email, kata sandi, maupun profil pengguna di server kami.',
      sum_2_t: 'Stiker Disimpan Lokal',
      sum_2_b: 'Koleksi stiker, template teks, dan riwayat nomor chat tersimpan di HP Anda saja.',
      sum_3_t: 'Izin Seperlunya',
      sum_3_b: 'Kamera hanya untuk QR; pilih foto/status memakai Photo Picker &amp; SAF resmi Android.',
      sum_4_t: 'Layanan Pihak Ketiga',
      sum_4_b: 'Menggunakan Google AdMob, Google Play Services, dan layanan konversi Telegram saat diminta.',

      sec2_title: '1. Informasi yang Disimpan Secara Lokal di Perangkat',
      sec2_p1: 'WAMiau tidak mengharuskan Anda membuat akun dan tidak mengumpulkan daftar kontak, isi pesan WhatsApp pribadi, maupun kredensial akun Telegram Anda.',
      sec2_p2: 'Data berikut disimpan secara lokal di penyimpanan pribadi aplikasi pada perangkat Anda agar fitur aplikasi berjalan:',
      sec2_li1: '<strong>Koleksi &amp; File Stiker:</strong> Gambar stiker WebP, nama koleksi, ikon tray, dan metadata paket yang Anda buat di Sticker Studio atau simpan dari Katalog/Telegram.',
      sec2_li2: '<strong>Riwayat Chat Langsung &amp; Template:</strong> Nomor tujuan terakhir yang Anda buka melalui Direct Chat dan template balasan cepat yang Anda tulis sendiri di menu Teks &amp; Template.',
      sec2_li3: '<strong>Preferensi Aplikasi:</strong> Pengaturan bahasa, tema (Terang/Gelap/Sistem), animasi maskot, dan getar umpan balik.',
      sec2_li4: '<strong>Cache Pratinjau Sementara:</strong> File sementara hasil pratinjau katalog atau konversi yang dapat dihapus kapan saja melalui menu Pengaturan.',

      sec3_title: '2. Izin Perangkat yang Digunakan',
      sec3_p1: 'WAMiau menerapkan prinsip izin minimal dan tidak meminta izin akses penyimpanan luas seperti <code>READ_EXTERNAL_STORAGE</code> atau <code>READ_MEDIA_IMAGES</code>.',
      perm_col_1: 'Izin / Mekanisme',
      perm_col_2: 'Tujuan Penggunaan',
      perm_col_3: 'Kapan Diminta',
      perm_r1_1: 'Kamera (<code>CAMERA</code>)',
      perm_r1_2: 'Memindai kode QR untuk mengisi nomor atau tautan WhatsApp di fitur Pemindai QR.',
      perm_r1_3: 'Hanya saat Anda membuka Pemindai QR.',
      perm_r2_1: 'Android Photo Picker &amp; Storage Access Framework (SAF)',
      perm_r2_2: 'Memilih foto/video untuk Studio &amp; Kompresor, serta mengakses folder <code>.Statuses</code> yang Anda pilih secara eksplisit di Status Saver.',
      perm_r2_3: 'Saat Anda memilih file atau folder secara manual.',
      perm_r3_1: 'Internet &amp; Status Jaringan (<code>INTERNET</code>, <code>ACCESS_NETWORK_STATE</code>)',
      perm_r3_2: 'Mengambil katalog stiker online, memproses tautan stiker Telegram publik yang Anda minta, memeriksa pembaruan aplikasi, dan memuat iklan.',
      perm_r3_3: 'Otomatis hanya ketika fitur jaringan digunakan.',

      sec4_title: '3. Fitur Jaringan Opsional &amp; Pemrosesan Media',
      sec4_p1: '<strong>Pemrosesan di Perangkat:</strong> Fitur Sticker Studio (pemotongan foto, hapus background, penambahan teks, konversi video ke stiker), Kompresor Media, Pemotong Video Status, dan pembuatan kode QR berjalan secara lokal di perangkat Anda.',
      sec4_p2: '<strong>Impor Paket Telegram &amp; Katalog Stiker:</strong> Jika Anda memilih mengimpor paket stiker Telegram publik atau membuka Katalog Stiker, aplikasi hanya mengirimkan nama/tautan paket stiker publik tersebut ke server konversi atau mengambil file stiker statis/animasi terkait. Server tidak menerima kontak, pesan pribadi, atau identitas akun Anda.',

      sec5_title: '4. Layanan Pihak Ketiga &amp; Integrasi WhatsApp',
      sec5_p1: 'WAMiau menggunakan beberapa layanan pihak ketiga resmi untuk mendukung distribusi aplikasi dan operasional:',
      sec5_li1: '<strong>Google AdMob:</strong> Digunakan untuk menampilkan banner iklan di aplikasi. Google dapat memproses Advertising ID perangkat, alamat IP (untuk lokasi perkiraan), informasi perangkat, dan data interaksi iklan sesuai <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Kebijakan Privasi Google</a>.',
      sec5_li2: '<strong>Google Play Services (In-App Update &amp; In-App Review):</strong> Digunakan untuk memberi tahu pembaruan versi aplikasi dan menampilkan dialog penilaian Play Store.',
      sec5_li3: '<strong>WhatsApp &amp; WhatsApp Business:</strong> Saat Anda menekan tombol tambah stiker atau buka chat, paket stiker (melalui <code>StickerContentProvider</code>) atau nomor/teks chat dikirim langsung ke aplikasi WhatsApp di perangkat Anda berdasarkan tindakan eksplisit Anda. WAMiau tidak berafiliasi dengan WhatsApp LLC maupun Telegram FZ-LLC.',

      sec6_title: '5. Retensi, Kontrol &amp; Penghapusan Data',
      sec6_p1: 'Karena data pengguna Anda disimpan secara lokal di perangkat, Anda memegang kendali penuh atas data tersebut:',
      sec6_li1: 'Anda dapat menghapus cache pratinjau sementara di menu <strong>Pengaturan &rarr; Penyimpanan</strong>.',
      sec6_li2: 'Anda dapat menghapus koleksi stiker atau riwayat chat tertentu langsung dari antarmuka aplikasi.',
      sec6_li3: 'Menghapus instalasi (uninstall) WAMiau atau membersihkan data aplikasi melalui Pengaturan Android akan menghapus seluruh koleksi lokal, preferensi, dan riwayat secara permanen.',

      sec7_title: '6. Privasi Anak',
      sec7_p1: 'WAMiau tidak ditujukan untuk anak-anak di bawah usia 13 tahun (atau batas usia minimum yang berlaku di wilayah Anda). Kami tidak dengan sengaja mengumpulkan informasi pribadi dari anak-anak. Jika Anda merasa ada data yang perlu dihapus atau ditinjau, hubungi kami melalui email di bawah.',

      sec8_title: '7. Pembaruan Kebijakan &amp; Kontak',
      sec8_p1: 'Kebijakan Privasi ini dapat diperbarui sewaktu-waktu apabila ada perubahan fitur atau kepatuhan regulasi. Versi terbaru akan selalu tersedia di halaman resmi: <code>https://app.adefathudin.my.id/wamiau/privacy-policy.html</code>.',
      sec8_p2: 'Jika Anda memiliki pertanyaan mengenai privasi atau praktik data aplikasi WAMiau (<code>com.adefathudin.wamiau</code>), silakan hubungi developer <strong>Ade Fathudin</strong> di <a href="mailto:adefathudin76@gmail.com">adefathudin76@gmail.com</a>.',

      terms_kicker: 'Dokumen Resmi • com.adefathudin.wamiau',
      terms_title: 'Persyaratan Layanan WAMiau',
      terms_lead: 'Ketentuan penggunaan aplikasi Android WAMiau, termasuk tanggung jawab pengguna, hak kekayaan intelektual, layanan pihak ketiga, dan kontak resmi pengembang.',
      terms_updated: 'Berlaku sejak: 25 Desember 2026',
      terms_dev_pill: 'Developer: Ade Fathudin',

      terms_toc_1: 'Ringkasan Singkat',
      terms_toc_2: 'Penerimaan &amp; Layanan',
      terms_toc_3: 'Penggunaan yang Diizinkan',
      terms_toc_4: 'Konten &amp; Hak Cipta',
      terms_toc_5: 'Pihak Ketiga &amp; Afiliasi',
      terms_toc_6: 'Biaya &amp; Iklan',
      terms_toc_7: 'Batasan Tanggung Jawab',
      terms_toc_8: 'Hukum, Pembaruan &amp; Kontak',

      terms_sum_title: 'Ringkasan Singkat',
      terms_sum_lead: 'Dengan mengunduh atau menggunakan WAMiau, Anda menyetujui ketentuan sederhana dan transparan di bawah ini.',
      terms_sum_1_t: 'Gratis &amp; Tanpa Akun',
      terms_sum_1_b: 'Seluruh alat utama dapat dipakai gratis tanpa login, tanpa langganan, didukung iklan banner.',
      terms_sum_2_t: 'Konten Milik Anda',
      terms_sum_2_b: 'Stiker dan media yang Anda olah lokal tetap menjadi milik dan tanggung jawab Anda.',
      terms_sum_3_t: 'Aplikasi Independen',
      terms_sum_3_b: 'WAMiau bukan produk resmi dan tidak berafiliasi dengan WhatsApp LLC maupun Telegram FZ-LLC.',
      terms_sum_4_t: 'Dukungan Jelas',
      terms_sum_4_b: 'Pertanyaan, keluhan, atau laporan pelanggaran hak cipta dapat dikirim langsung ke email pengembang.',

      terms_s1_title: '1. Penerimaan Persyaratan &amp; Deskripsi Layanan',
      terms_s1_p1: 'Persyaratan Layanan ini merupakan perjanjian antara Anda dan pengembang independen <strong>Ade Fathudin</strong> terkait penggunaan aplikasi Android <strong>WAMiau</strong> (<code>com.adefathudin.wamiau</code>) beserta layanan konversi pendukung terkait.',
      terms_s1_p2: 'WAMiau menyediakan perangkat utilitas pendamping WhatsApp, antara lain: Sticker Studio, impor paket stiker Telegram publik, katalog stiker, Status Saver berbasis Storage Access Framework (SAF), pemotong video status, kompresor foto dan video, pembuat dan pemindai kode QR untuk Direct Chat, serta alat teks dan template balasan cepat.',
      terms_s1_p3: 'Dengan memasang, mengakses, atau menggunakan aplikasi ini, Anda menyatakan telah membaca dan menyetujui Persyaratan Layanan ini serta <a href="privacy-policy.html">Kebijakan Privasi WAMiau</a>. Jika Anda tidak menyetujuinya, harap hentikan penggunaan dan hapus aplikasi dari perangkat Anda. Aplikasi ini ditujukan bagi pengguna berusia minimal 13 tahun (atau usia minimum sesuai hukum yang berlaku di negara Anda).',

      terms_s2_title: '2. Penggunaan yang Diizinkan &amp; Larangan',
      terms_s2_p1: 'Anda setuju untuk menggunakan WAMiau hanya untuk tujuan yang sah dan sesuai hukum yang berlaku. Anda dilarang:',
      terms_s2_li1: 'Membuat, mengimpor, menyimpan, atau mendistribusikan stiker, gambar, video, atau teks yang melanggar hukum, mengandung ujaran kebencian, pelecehan, pornografi, kekerasan ekstrem, penipuan, atau melanggar hak pihak lain.',
      terms_s2_li2: 'Menggunakan fitur Direct Chat, kode QR, atau template pesan untuk mengirim spam, pesan massal tanpa izin, phishing, maupun aktivitas yang mengganggu pengguna lain.',
      terms_s2_li3: 'Melakukan rekayasa balik (<em>reverse engineering</em>), membongkar kode sumber, menyalahgunakan endpoint konversi/katalog Telegram secara otomatis (<em>scraping</em> atau serangan beban berlebih), atau mencoba melewati pembatasan teknis layanan.',
      terms_s2_li4: 'Menggunakan nama, merek, atau aplikasi WAMiau untuk menyesatkan pihak lain seolah-olah aplikasi ini diterbitkan atau disponsori oleh WhatsApp, Meta, atau Telegram.',

      terms_s3_title: '3. Konten Pengguna &amp; Hak Kekayaan Intelektual',
      terms_s3_p1: '<strong>Kepemilikan Aplikasi:</strong> Kode sumber, antarmuka, nama, logo, maskot Mochi, ikon, serta aset asli WAMiau dilindungi oleh hukum hak cipta dan kekayaan intelektual milik <strong>Ade Fathudin</strong>. Anda diberikan lisensi terbatas, non-eksklusif, tidak dapat dipindahtangankan, dan dapat dicabut untuk menggunakan aplikasi pada perangkat Android pribadi Anda.',
      terms_s3_p2: '<strong>Konten yang Anda Buat &amp; Impor:</strong> WAMiau tidak mengklaim kepemilikan atas foto, video, teks, atau stiker yang Anda buat secara lokal. Namun, Anda bertanggung jawab penuh memastikan Anda memiliki hak atau izin yang diperlukan sebelum mengimpor paket stiker Telegram publik, menyimpan status milik orang lain, atau membagikan ulang karya pihak ketiga ke WhatsApp.',
      terms_s3_p3: '<strong>Penghapusan Konten Katalog:</strong> Apabila Anda adalah pemegang hak cipta yang meyakini adanya materi pada katalog stiker online WAMiau yang melanggar hak Anda, silakan kirim pemberitahuan ke <a href="mailto:adefathudin76@gmail.com">adefathudin76@gmail.com</a> beserta bukti kepemilikan dan tautan/nama paket terkait untuk ditinjau dan ditindaklanjuti.',

      terms_s4_title: '4. Layanan Pihak Ketiga &amp; Penafian Afiliasi',
      terms_s4_p1: 'WAMiau adalah aplikasi utilitas independen yang <strong>tidak berafiliasi, tidak didukung, tidak disponsori, dan tidak terhubung secara resmi</strong> dengan WhatsApp LLC, Meta Platforms, Inc., maupun Telegram FZ-LLC. Seluruh merek dagang dan nama produk terkait adalah milik masing-masing pemegang haknya.',
      terms_s4_p2: 'Beberapa fungsi aplikasi bergantung pada atau berinteraksi dengan layanan pihak ketiga, termasuk:',
      terms_s4_li1: '<strong>Google Play Services &amp; Google AdMob</strong> (pembaruan aplikasi, ulasan dalam aplikasi, dan iklan) sesuai persyaratan layanan Google.',
      terms_s4_li2: '<strong>WhatsApp / WhatsApp Business</strong> saat Anda mengekspor paket stiker atau membuka tautan chat <code>wa.me</code>.',
      terms_s4_li3: '<strong>API / Bot Telegram</strong> untuk memproses tautan paket stiker publik yang Anda masukkan sendiri secara sukarela.',
      terms_s4_p3: 'Kami tidak mengendalikan kebijakan, perubahan teknis, atau ketersediaan layanan pihak ketiga tersebut. Penggunaan layanan pihak ketiga tunduk pada syarat dan kebijakan privasi masing-masing penyedia.',

      terms_s5_title: '5. Biaya, Pembelian &amp; Iklan',
      terms_s5_p1: 'Saat ini WAMiau tersedia secara <strong>gratis</strong> tanpa sistem langganan, keanggotaan berbayar, maupun pembelian dalam aplikasi (<em>in-app purchase</em>). Aplikasi ini didukung oleh penayangan iklan melalui <strong>Google AdMob</strong> untuk membantu biaya pemeliharaan server dan pengembangan.',
      terms_s5_p2: 'Apabila di masa mendatang ditambahkan fitur berbayar atau langganan opsional, syarat harga, pembatalan, dan pengembalian dana akan dijelaskan dengan tegas sebelum Anda melakukan transaksi melalui Google Play Billing.',

      terms_s6_title: '6. Ketersediaan Layanan &amp; Batasan Tanggung Jawab',
      terms_s6_p1: 'WAMiau disediakan <strong>“sebagaimana adanya” (<em>as is</em>)</strong> dan <strong>“sebagaimana tersedia” (<em>as available</em>)</strong>. Kami berupaya menjaga aplikasi tetap stabil, aman, dan akurat, namun tidak menjamin bahwa seluruh fitur—khususnya impor paket Telegram, katalog online, atau kompatibilitas dengan pembaruan WhatsApp/Android di masa depan—akan selalu berjalan tanpa gangguan atau bebas dari kesalahan.',
      terms_s6_p2: 'Sejauh diizinkan oleh hukum yang berlaku, Ade Fathudin tidak bertanggung jawab atas kerugian tidak langsung, insidental, khusus, atau kehilangan data lokal akibat penggunaan maupun ketidakmampuan menggunakan aplikasi, termasuk penghapusan koleksi stiker saat Anda membersihkan data aplikasi atau mengganti perangkat. Ketentuan ini tidak mengurangi hak-hak wajib konsumen yang dilindungi oleh hukum di negara tempat tinggal Anda (termasuk konsumen di Uni Eropa/EEA jika berlaku).',

      terms_s7_title: '7. Perubahan Ketentuan, Hukum yang Berlaku &amp; Kontak',
      terms_s7_p1: 'Kami dapat memperbarui Persyaratan Layanan ini sewaktu-waktu seiring pembaruan fitur, kebijakan Google Play, atau kewajiban hukum. Setiap perubahan akan langsung dipublikasikan di halaman resmi: <code>https://app.adefathudin.my.id/wamiau/terms-of-service.html</code> dengan tanggal berlaku terbaru. Penggunaan berkelanjutan atas WAMiau setelah perubahan dipublikasikan berarti Anda menyetujui ketentuan yang telah diperbarui.',
      terms_s7_p2: 'Persyaratan Layanan ini diatur oleh hukum Republik Indonesia, tanpa mengesampingkan ketentuan perlindungan konsumen wajib yang berlaku di yurisdiksi tempat tinggal pengguna.',
      terms_s7_p3: '<strong>Informasi Pengembang / Trader:</strong><br />Nama Pengembang: <strong>Ade Fathudin</strong><br />Aplikasi: WAMiau (<code>com.adefathudin.wamiau</code>)<br />Email Dukungan &amp; Legal: <a href="mailto:adefathudin76@gmail.com">adefathudin76@gmail.com</a><br />Kebijakan Privasi: <a href="privacy-policy.html">https://app.adefathudin.my.id/wamiau/privacy-policy.html</a>'
    },

    en: {
      meta_home_title: 'WAMiau — Your All-in-One WhatsApp Companion',
      meta_home_desc: 'A compact Android companion app to open WhatsApp chats without saving contacts, craft stickers in Studio, import Telegram packs, save statuses, and compress media.',
      meta_privacy_title: 'Privacy Policy — WAMiau',
      meta_privacy_desc: 'Official Privacy Policy for the WAMiau Android app (com.adefathudin.wamiau). Clear breakdown of local storage, permissions, and third-party services.',
      meta_terms_title: 'Terms of Service — WAMiau',
      meta_terms_desc: 'Official Terms of Service for the WAMiau Android app (com.adefathudin.wamiau). Acceptable use, intellectual property, third-party services, and developer contact.',

      nav_features: 'Features',
      nav_privacy_architecture: 'Privacy & Data',
      nav_privacy_policy: 'Privacy Policy',
      nav_terms: 'Terms of Service',
      nav_home: 'Home',

      hero_badge: 'Android Companion • Offline-First',
      hero_title: 'Fast chats &amp; <mark>WhatsApp</mark> stickers in one tidy app.',
      hero_lead: 'WAMiau brings together Direct Chat without saving numbers, an on-device Sticker Studio with background removal, Telegram sticker import, Status Saver, video status splitting, and media compression.',
      hero_cta_features: 'Explore Tools',
      hero_cta_privacy: 'Read Privacy Policy',
      hero_fact_pkg: 'Package:',
      hero_fact_android: 'Android 7.0+',
      hero_fact_no_account: 'No account or login required',

      phone_settings: 'Settings',
      phone_bubble_1: 'Tap the mascot for cute cat stickers! 🐾',
      phone_bubble_2: 'Purr~ Chat fast without saving contacts!',
      phone_bubble_3: 'File too big? Compress it right here 🐾',
      phone_bubble_4: 'Craft your own WhatsApp stickers!',
      phone_greeting: 'Your All-in-One WhatsApp Companion',
      phone_sub: 'One app to chat without saving numbers, compress photos & videos, save & split statuses, style text, and make stickers.',
      phone_direct_title: 'Direct WhatsApp Chat',
      phone_direct_placeholder: 'e.g. 081234567890',
      phone_chat_cta: 'Chat',
      phone_toolkit_title: 'WA Toolkit',
      phone_nav_home: 'Home',
      phone_nav_collection: 'Collection',
      phone_nav_settings: 'Settings',

      tool_studio_title: 'Sticker Studio',
      tool_studio_sub: 'Photo, text & video → WA stickers',
      tool_telegram_title: 'Import Telegram Pack',
      tool_telegram_sub: 'Import sticker packs from a Telegram link',
      tool_status_title: 'Status Saver',
      tool_status_sub: 'Photos & Videos',
      tool_text_title: 'Text & Templates',
      tool_text_sub: 'Format & Style',
      tool_split_title: 'Split',
      tool_split_sub: '15 / 30 / 60s',
      tool_compress_title: 'Compress',
      tool_compress_sub: 'Photo & Video',
      tool_qr_title: 'QR & Link',
      tool_qr_sub: 'Scan QR',
      tool_catalog_title: 'Sticker Collection',
      tool_catalog_sub: 'Catalog',

      preview_badge_default: 'Home Screen Preview',
      preview_caption_default: 'Tap Mochi or any tool tile inside the phone mockup to inspect how it works.',
      preview_chat_empty: 'Type a phone number inside the Direct Chat preview to inspect the generated wa.me link.',
      preview_chat_ready: 'Ready to launch WhatsApp without saving a contact: ',

      tool_detail_studio: 'Create 512×512 WebP static or animated stickers right on your device: crop photos, remove backgrounds offline, add cat-ear frames, or trim video clips.',
      tool_detail_telegram: 'Paste a public t.me/addstickers/PackName link to preview the pack, pick only the stickers you want, and save them to your collections.',
      tool_detail_status: 'Pick your .Statuses folder through Android\'s official Storage Access Framework (no broad storage permission) to save viewed photos or videos.',
      tool_detail_text: 'Apply WhatsApp formatting (*bold*, _italic_), Unicode text styles, color emoji letters, blank messages, text repeater, and quick-reply templates.',
      tool_detail_split: 'Automatically split long videos into 15, 30, or 60-second clips ready for WhatsApp Status.',
      tool_detail_compress: 'Shrink photo and video file sizes locally before sending so uploads stay fast and crisp.',
      tool_detail_qr: 'Scan WhatsApp QR codes with your camera or generate shareable wa.me links and QR cards.',
      tool_detail_catalog: 'Browse WAMiau\'s cat sticker catalog, inspect full-size stickers, and save individual picks to new or existing collections.',

      features_kicker: 'Everyday Workflows',
      features_title: 'Built for the WhatsApp tasks you actually repeat',
      features_sub: 'Every tool in WAMiau handles one concrete job cleanly without bloat.',

      wf_sticker_title: 'Sticker Studio, Telegram Import & Catalog',
      wf_sticker_desc: 'Sticker output automatically matches WhatsApp rules: 512×512 WebP canvas, static files ≤ 100 KB, auto-splitting packs above 30 stickers, and support for both WhatsApp and WhatsApp Business.',
      wf_sticker_spec_1: '512×512 WebP',
      wf_sticker_spec_2: 'Offline Background Cutout',
      wf_sticker_spec_3: 'Pick Individual Stickers',
      wf_sticker_spec_4: 'Auto-Split 3–30 Packs',

      wf_direct_title: 'Direct Chat & QR Codes',
      wf_direct_desc: 'Message couriers, stores, or one-off contacts without cluttering your address book. Paste numbers from the clipboard, scan QR codes, or create wa.me links with an optional message.',
      wf_direct_spec_1: 'Country Code Formatting',
      wf_direct_spec_2: 'Local Recent Numbers',
      wf_direct_spec_3: 'Shareable QR',

      wf_media_title: 'Daily Media & Text Utilities',
      wf_media_desc: 'All supporting utilities sit directly on the home grid so you can jump straight in.',
      util_1_title: 'Status Saver (SAF)',
      util_1_desc: 'Reads only the folder you explicitly pick via Android\'s system picker—no broad gallery permissions.',
      util_2_title: '15/30/60s Video Splitter',
      util_2_desc: 'Splits long clips sequentially to fit WhatsApp Status length limits.',
      util_3_title: 'Photo & Video Compressor',
      util_3_desc: 'Compact, Balanced, and HD presets with before/after size readouts.',
      util_4_title: 'Text & Quick Replies',
      util_4_desc: 'Save reusable reply templates, format styles, color letters, and blank messages.',

      arch_kicker: 'Data Transparency',
      arch_title: 'What runs on your phone vs. over the network',
      arch_sub: 'WAMiau is built local-first and requires no account.',

      arch_local_title: 'Processed & Stored Locally',
      arch_local_1: '<strong>Collections &amp; Sticker Files:</strong> Stored privately in on-device Room database and app storage.',
      arch_local_2: '<strong>Studio &amp; Media Tools:</strong> Photo cropping, background removal, compression, and video splitting run on your device.',
      arch_local_3: '<strong>History &amp; Templates:</strong> Recent Direct Chat numbers, text templates, and theme preferences stay local.',
      arch_local_4: '<strong>Least-Privilege Access:</strong> Uses Android Photo Picker and SAF rather than broad storage permissions.',

      arch_net_title: 'Uses Internet Only When Needed',
      arch_net_1: '<strong>Telegram Pack Import:</strong> Only when you submit a public Telegram pack link to convert stickers into WebP.',
      arch_net_2: '<strong>Online Sticker Catalog:</strong> Fetches cat sticker packs when you browse the Catalog tab.',
      arch_net_3: '<strong>Ads &amp; Play Updates:</strong> Google AdMob banners and Google Play In-App Update/Review.',

      banner_title: 'Need full permission &amp; privacy details?',
      banner_desc: 'Read the complete WAMiau Privacy Policy prepared for Google Play and users.',
      banner_cta: 'Open Privacy Policy',

      footer_desc: 'Independent companion app by Ade Fathudin. Not affiliated with WhatsApp LLC or Telegram FZ-LLC.',
      footer_contact_label: 'Developer Contact:',
      footer_copy_email: 'Copy Email',
      footer_copied: 'Copied!',

      // Privacy Policy page
      privacy_kicker: 'Official Policy • com.adefathudin.wamiau',
      privacy_title: 'WAMiau Privacy Policy',
      privacy_lead: 'A clear, accurate overview of how WAMiau handles on-device data, Android permissions, optional network features, and third-party services.',
      privacy_updated: 'Effective Date: December 24, 2026',
      privacy_dev_pill: 'Developer: Ade Fathudin',

      toc_title: 'Contents',
      toc_1: 'At a Glance',
      toc_2: 'Local Device Data',
      toc_3: 'App Permissions',
      toc_4: 'Optional Network Features',
      toc_5: 'Third-Party Services',
      toc_6: 'Data Retention &amp; Deletion',
      toc_7: 'Children\'s Privacy',
      toc_8: 'Updates &amp; Contact',

      sum_title: 'At a Glance',
      sum_lead: 'WAMiau is designed so most tools run directly on your phone without creating an account or uploading personal content.',
      sum_1_t: 'No Account Required',
      sum_1_b: 'No sign-up, password, or personal user profile is collected on our servers.',
      sum_2_t: 'Stickers Stay Local',
      sum_2_b: 'Your sticker collections, text templates, and recent chat numbers remain on your device.',
      sum_3_t: 'Minimal Permissions',
      sum_3_b: 'Camera is only for QR scanning; media selection uses Android Photo Picker &amp; SAF.',
      sum_4_t: 'Third-Party Services',
      sum_4_b: 'Uses Google AdMob, Google Play Services, and Telegram sticker conversion only when requested.',

      sec2_title: '1. Information Stored Locally on Your Device',
      sec2_p1: 'WAMiau does not require account registration and does not read your contact list, private WhatsApp chats, or Telegram account credentials.',
      sec2_p2: 'The following items are stored locally in app-private storage on your device so your tools and collections work offline:',
      sec2_li1: '<strong>Sticker Collections &amp; Files:</strong> WebP sticker images, collection names, tray icons, and pack metadata you create in Studio or save from Catalog/Telegram.',
      sec2_li2: '<strong>Direct Chat History &amp; Templates:</strong> Recent phone numbers opened through Direct Chat and custom quick-reply templates saved in Text &amp; Templates.',
      sec2_li3: '<strong>App Preferences:</strong> Language choice, theme mode (System/Light/Dark), mascot animation toggle, and haptic preferences.',
      sec2_li4: '<strong>Temporary Preview Cache:</strong> Short-lived preview or conversion cache files that you can clear anytime inside Settings.',

      sec3_title: '2. Permissions We Request &amp; Why',
      sec3_p1: 'WAMiau follows least-privilege access and does not request broad storage permissions such as <code>READ_EXTERNAL_STORAGE</code> or <code>READ_MEDIA_IMAGES</code>.',
      perm_col_1: 'Permission / System API',
      perm_col_2: 'Purpose',
      perm_col_3: 'When Requested',
      perm_r1_1: 'Camera (<code>CAMERA</code>)',
      perm_r1_2: 'Scans QR codes inside the QR Scanner to extract WhatsApp phone numbers or links.',
      perm_r1_3: 'Only when you open the QR Scanner.',
      perm_r2_1: 'Android Photo Picker &amp; Storage Access Framework (SAF)',
      perm_r2_2: 'Lets you pick photos/videos for Studio &amp; Compressor, or grant one-folder access to <code>.Statuses</code> in Status Saver.',
      perm_r2_3: 'Only when you manually select files or a folder.',
      perm_r3_1: 'Network Access (<code>INTERNET</code>, <code>ACCESS_NETWORK_STATE</code>)',
      perm_r3_2: 'Fetches the online sticker catalog, converts public Telegram sticker packs you submit, checks app updates, and loads banner ads.',
      perm_r3_3: 'Only when network-connected features are active.',

      sec4_title: '3. Optional Network Features &amp; On-Device Processing',
      sec4_p1: '<strong>On-Device Processing:</strong> Sticker Studio (photo cropping, background removal, text stickers, video-to-sticker conversion), Media Compressor, Status Video Splitter, and QR generation run locally on your device.',
      sec4_p2: '<strong>Telegram Import &amp; Online Catalog:</strong> When you paste a public Telegram sticker link or open the Catalog tab, WAMiau sends only the requested pack identifier/URL to retrieve and convert public sticker assets. Contacts, personal chats, and device files are never uploaded.',

      sec5_title: '4. Third-Party Services &amp; WhatsApp Integration',
      sec5_p1: 'WAMiau integrates with the following third-party SDKs and platform intents:',
      sec5_li1: '<strong>Google AdMob:</strong> Displays banner ads and may collect device Advertising IDs, IP-based coarse location, diagnostics, and ad interaction metrics under the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.',
      sec5_li2: '<strong>Google Play Services (In-App Update &amp; In-App Review):</strong> Handles app update prompts and Play Store review dialogs.',
      sec5_li3: '<strong>WhatsApp &amp; WhatsApp Business:</strong> When you tap "Add to WhatsApp" or "Chat", your chosen sticker pack (via <code>StickerContentProvider</code>) or phone number/message is passed directly to WhatsApp on your device. WAMiau is independent and not affiliated with WhatsApp LLC or Telegram FZ-LLC.',

      sec6_title: '5. Data Retention &amp; Deletion',
      sec6_p1: 'Because your data stays locally on your device, you remain in direct control:',
      sec6_li1: 'Clear temporary preview cache anytime via <strong>Settings &rarr; Storage</strong>.',
      sec6_li2: 'Delete individual sticker collections or clear recent numbers directly inside the app.',
      sec6_li3: 'Uninstalling WAMiau or clearing app data in Android Settings permanently removes all stored collections, templates, and preferences.',

      sec7_title: '6. Children\'s Privacy',
      sec7_p1: 'WAMiau is not directed at children under 13 (or the equivalent minimum age in your jurisdiction), and we do not knowingly collect personal information from children. Contact us if you believe any data needs review.',

      sec8_title: '7. Policy Updates &amp; Contact',
      sec8_p1: 'We may update this Privacy Policy when features or legal requirements change. The current version is always published at <code>https://app.adefathudin.my.id/wamiau/privacy-policy.html</code>.',
      sec8_p2: 'If you have questions about WAMiau (<code>com.adefathudin.wamiau</code>) or this Privacy Policy, contact developer <strong>Ade Fathudin</strong> at <a href="mailto:adefathudin76@gmail.com">adefathudin76@gmail.com</a>.',

      terms_kicker: 'Official Legal Notice • com.adefathudin.wamiau',
      terms_title: 'WAMiau Terms of Service',
      terms_lead: 'Terms governing use of the WAMiau Android app, including user responsibilities, intellectual property, third-party services, and official developer contact details.',
      terms_updated: 'Effective date: December 25, 2026',
      terms_dev_pill: 'Developer: Ade Fathudin',

      terms_toc_1: 'Quick Summary',
      terms_toc_2: 'Acceptance &amp; Service',
      terms_toc_3: 'Acceptable Use',
      terms_toc_4: 'Content &amp; IP Rights',
      terms_toc_5: 'Third Parties &amp; Affiliation',
      terms_toc_6: 'Pricing &amp; Ads',
      terms_toc_7: 'Limitation of Liability',
      terms_toc_8: 'Law, Updates &amp; Contact',

      terms_sum_title: 'Quick Summary',
      terms_sum_lead: 'By downloading or using WAMiau, you agree to these clear, straightforward terms.',
      terms_sum_1_t: 'Free &amp; No Account',
      terms_sum_1_b: 'All core tools are free with no login or subscriptions, supported by banner ads.',
      terms_sum_2_t: 'Your Content Stays Yours',
      terms_sum_2_b: 'Stickers and media you create locally remain your property and responsibility.',
      terms_sum_3_t: 'Independent App',
      terms_sum_3_b: 'WAMiau is not affiliated with or endorsed by WhatsApp LLC or Telegram FZ-LLC.',
      terms_sum_4_t: 'Direct Support',
      terms_sum_4_b: 'Questions, feedback, or copyright notices go directly to the developer email.',

      terms_s1_title: '1. Acceptance of Terms &amp; Description of Service',
      terms_s1_p1: 'These Terms of Service form an agreement between you and independent developer <strong>Ade Fathudin</strong> regarding your use of the <strong>WAMiau</strong> Android app (<code>com.adefathudin.wamiau</code>) and its companion conversion service.',
      terms_s1_p2: 'WAMiau provides WhatsApp companion utilities including Sticker Studio, public Telegram sticker pack import, sticker catalog browsing, Status Saver using Android Storage Access Framework (SAF), video status splitter, photo/video compressor, Direct Chat QR generator/scanner, and text/quick-reply template tools.',
      terms_s1_p3: 'By installing, accessing, or using the app, you confirm that you have read and accepted these Terms of Service and the <a href="privacy-policy.html">WAMiau Privacy Policy</a>. If you do not agree, please stop using and uninstall the app. The app is intended for users aged 13 and older (or the minimum legal age in your jurisdiction).',

      terms_s2_title: '2. Acceptable Use &amp; Restrictions',
      terms_s2_p1: 'You agree to use WAMiau only for lawful purposes. You must not:',
      terms_s2_li1: 'Create, import, store, or share stickers, images, videos, or text that are illegal, hateful, harassing, explicit, violent, fraudulent, or infringe third-party rights.',
      terms_s2_li2: 'Use Direct Chat, QR codes, or message templates for spam, unauthorized bulk messaging, phishing, or harassing others.',
      terms_s2_li3: 'Reverse engineer the app, extract source code, abuse the Telegram conversion/catalog endpoints (scraping or excessive automated load), or bypass technical safeguards.',
      terms_s2_li4: 'Use WAMiau branding to mislead others into believing the app is published or endorsed by WhatsApp, Meta, or Telegram.',

      terms_s3_title: '3. User Content &amp; Intellectual Property',
      terms_s3_p1: '<strong>App Ownership:</strong> WAMiau’s source code, design, name, logo, Mochi mascot, icons, and original assets are protected by copyright and intellectual property laws owned by <strong>Ade Fathudin</strong>. You receive a limited, non-exclusive, non-transferable, revocable license to use the app on your personal Android device.',
      terms_s3_p2: '<strong>Your Content &amp; Imports:</strong> WAMiau does not claim ownership over photos, videos, text, or stickers you process locally. You are solely responsible for ensuring you hold the necessary rights or permission before importing public Telegram sticker packs, saving someone else’s status, or redistributing third-party artwork via WhatsApp.',
      terms_s3_p3: '<strong>Catalog Takedown Requests:</strong> If you are a rights holder and believe any item in the online WAMiau sticker catalog infringes your rights, email <a href="mailto:adefathudin76@gmail.com">adefathudin76@gmail.com</a> with proof of ownership and the pack identifier for prompt review.',

      terms_s4_title: '4. Third-Party Services &amp; Affiliation Disclaimer',
      terms_s4_p1: 'WAMiau is an independent utility app and is <strong>not affiliated with, endorsed by, sponsored by, or officially connected to</strong> WhatsApp LLC, Meta Platforms, Inc., or Telegram FZ-LLC. All third-party trademarks belong to their respective owners.',
      terms_s4_p2: 'Certain features interact with third-party services, including:',
      terms_s4_li1: '<strong>Google Play Services &amp; Google AdMob</strong> (in-app updates, reviews, and advertising) subject to Google’s terms.',
      terms_s4_li2: '<strong>WhatsApp / WhatsApp Business</strong> when you export sticker packs or launch <code>wa.me</code> chat links.',
      terms_s4_li3: '<strong>Telegram API / Bot</strong> to fetch and convert public sticker pack links you voluntarily submit.',
      terms_s4_p3: 'We do not control third-party policies, technical changes, or uptime. Your use of those services is governed by their respective terms and privacy policies.',

      terms_s5_title: '5. Pricing, Purchases &amp; Advertising',
      terms_s5_p1: 'WAMiau is currently provided <strong>free of charge</strong> with no subscriptions, memberships, or in-app purchases. The app is supported by banner ads served through <strong>Google AdMob</strong> to help cover hosting and development costs.',
      terms_s5_p2: 'If optional paid features or subscriptions are introduced in the future, pricing, cancellation, and refund terms will be clearly disclosed before purchase through Google Play Billing.',

      terms_s6_title: '6. Availability &amp; Limitation of Liability',
      terms_s6_p1: 'WAMiau is provided <strong>“as is”</strong> and <strong>“as available.”</strong> While we strive to keep the app reliable and accurate, we do not guarantee uninterrupted or error-free operation—especially for external features like Telegram pack imports, online catalogs, or future WhatsApp/Android changes.',
      terms_s6_p2: 'To the fullest extent permitted by applicable law, Ade Fathudin is not liable for indirect, incidental, or consequential damages, or loss of locally stored data resulting from your use or inability to use the app (including clearing app data or changing devices). Nothing in these Terms limits mandatory consumer protection rights available under the laws of your country of residence (including EU/EEA consumer rights where applicable).',

      terms_s7_title: '7. Updates, Governing Law &amp; Contact',
      terms_s7_p1: 'We may update these Terms of Service when features, Google Play policies, or legal requirements change. The latest version is always published at <code>https://app.adefathudin.my.id/wamiau/terms-of-service.html</code> with an updated effective date. Continued use after changes are posted constitutes acceptance of the revised Terms.',
      terms_s7_p2: 'These Terms are governed by the laws of the Republic of Indonesia, without overriding mandatory consumer protections in your jurisdiction of residence.',
      terms_s7_p3: '<strong>Developer / Trader Information:</strong><br />Developer Name: <strong>Ade Fathudin</strong><br />App: WAMiau (<code>com.adefathudin.wamiau</code>)<br />Support &amp; Legal Email: <a href="mailto:adefathudin76@gmail.com">adefathudin76@gmail.com</a><br />Privacy Policy: <a href="privacy-policy.html">https://app.adefathudin.my.id/wamiau/privacy-policy.html</a>'
    }
  };

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('lang');
    if (fromQuery === 'id' || fromQuery === 'en') {
      return fromQuery;
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'id' || saved === 'en') {
        return saved;
      }
    } catch (_) {
      // Ignore storage failures in restricted contexts
    }
    const navLang = (navigator.language || '').toLowerCase();
    return navLang.startsWith('id') ? 'id' : 'en';
  }

  let currentLang = getInitialLang();
  let bubbleIndex = 0;
  let activeToolKey = null;

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang;

    try {
      window.localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {
      // Ignore
    }

    // Update toggle buttons
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const pressed = btn.getAttribute('data-lang') === currentLang;
      btn.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    });

    // Update page title & meta description
    const pageType = document.body.getAttribute('data-page');
    if (pageType === 'privacy') {
      document.title = dict.meta_privacy_title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', dict.meta_privacy_desc);
    } else if (pageType === 'terms') {
      document.title = dict.meta_terms_title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', dict.meta_terms_desc);
    } else {
      document.title = dict.meta_home_title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', dict.meta_home_desc);
    }

    // Update text / html nodes
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // Refresh interactive phone preview caption & Mochi bubble if active
    updateBubbleText();
    if (activeToolKey) {
      showToolCaption(activeToolKey);
    } else {
      setDefaultCaption();
    }
  }

  function updateBubbleText() {
    const bubbleEl = document.getElementById('mochi-bubble');
    if (!bubbleEl) return;
    const dict = TRANSLATIONS[currentLang];
    const keys = ['phone_bubble_1', 'phone_bubble_2', 'phone_bubble_3', 'phone_bubble_4'];
    bubbleEl.textContent = dict[keys[bubbleIndex % keys.length]];
  }

  function setDefaultCaption() {
    const badgeEl = document.getElementById('preview-caption-badge');
    const textEl = document.getElementById('preview-caption-text');
    if (!badgeEl || !textEl) return;
    const dict = TRANSLATIONS[currentLang];
    badgeEl.textContent = dict.preview_badge_default;
    textEl.textContent = dict.preview_caption_default;
  }

  function showToolCaption(toolKey) {
    const badgeEl = document.getElementById('preview-caption-badge');
    const textEl = document.getElementById('preview-caption-text');
    if (!badgeEl || !textEl) return;
    const dict = TRANSLATIONS[currentLang];
    const titleMap = {
      studio: dict.tool_studio_title,
      telegram: dict.tool_telegram_title,
      status: dict.tool_status_title,
      text: dict.tool_text_title,
      split: dict.tool_split_title,
      compress: dict.tool_compress_title,
      qr: dict.tool_qr_title,
      catalog: dict.tool_catalog_title
    };
    const detailMap = {
      studio: dict.tool_detail_studio,
      telegram: dict.tool_detail_telegram,
      status: dict.tool_detail_status,
      text: dict.tool_detail_text,
      split: dict.tool_detail_split,
      compress: dict.tool_detail_compress,
      qr: dict.tool_detail_qr,
      catalog: dict.tool_detail_catalog
    };
    badgeEl.textContent = titleMap[toolKey] || dict.preview_badge_default;
    textEl.textContent = detailMap[toolKey] || dict.preview_caption_default;
  }

  function setupInteractions() {
    // Language switcher buttons
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetLang = btn.getAttribute('data-lang');
        if (targetLang) applyLanguage(targetLang);
      });
    });

    // Mobile nav drawer
    const menuToggle = document.getElementById('menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileDrawer.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Mochi tap interaction in phone screenshot
    const mascotBtn = document.getElementById('mascot-tap-btn');
    const bubbleEl = document.getElementById('mochi-bubble');
    const cycleMochi = () => {
      bubbleIndex = (bubbleIndex + 1) % 4;
      updateBubbleText();
      if (mascotBtn) {
        mascotBtn.classList.add('is-bouncing');
        window.setTimeout(() => mascotBtn.classList.remove('is-bouncing'), 170);
      }
    };
    if (mascotBtn) mascotBtn.addEventListener('click', cycleMochi);
    if (bubbleEl) bubbleEl.addEventListener('click', cycleMochi);

    // Interactive tool tiles inside the Home Screen preview
    const toolTiles = document.querySelectorAll('.app-tool-tile[data-tool]');
    toolTiles.forEach((tile) => {
      tile.addEventListener('click', () => {
        const key = tile.getAttribute('data-tool');
        if (!key) return;
        activeToolKey = key;
        toolTiles.forEach((t) => t.classList.toggle('is-active', t === tile));
        showToolCaption(key);
      });
    });

    // Direct Chat preview button inside phone mockup
    const chatBtn = document.getElementById('preview-chat-btn');
    const phoneInput = document.getElementById('preview-phone-input');
    if (chatBtn && phoneInput) {
      chatBtn.addEventListener('click', () => {
        const dict = TRANSLATIONS[currentLang];
        const badgeEl = document.getElementById('preview-caption-badge');
        const textEl = document.getElementById('preview-caption-text');
        if (!badgeEl || !textEl) return;

        let digits = phoneInput.value.replace(/\D/g, '');
        if (!digits) {
          badgeEl.textContent = dict.phone_direct_title;
          textEl.textContent = dict.preview_chat_empty;
          phoneInput.focus();
          return;
        }
        if (digits.startsWith('0')) {
          digits = '62' + digits.slice(1);
        }
        activeToolKey = null;
        toolTiles.forEach((t) => t.classList.remove('is-active'));
        badgeEl.textContent = 'wa.me';
        textEl.textContent = dict.preview_chat_ready + 'https://wa.me/' + digits;
      });
    }

    // Copy email button in footer
    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', async () => {
        const email = 'adefathudin76@gmail.com';
        try {
          await navigator.clipboard.writeText(email);
        } catch (_) {
          // Fallback ignored if clipboard unavailable
        }
        const label = copyEmailBtn.querySelector('.copy-label');
        if (label) {
          const dict = TRANSLATIONS[currentLang];
          label.textContent = dict.footer_copied;
          window.setTimeout(() => {
            label.textContent = TRANSLATIONS[currentLang].footer_copy_email;
          }, 1800);
        }
      });
    }

    // Scroll-spy for Privacy Policy TOC
    const tocLinks = document.querySelectorAll('.policy-toc a[href^="#"]');
    if (tocLinks.length > 0 && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              tocLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
              });
            }
          });
        },
        { rootMargin: '-20% 0px -65% 0px' }
      );
      document.querySelectorAll('.policy-section[id]').forEach((sec) => observer.observe(sec));
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupInteractions();
    applyLanguage(currentLang);
  });
})();
