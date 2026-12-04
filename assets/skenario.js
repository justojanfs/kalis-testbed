/*
 * Sumber tunggal data uji dan skenario Kalis Testbed.
 * Dipakai halaman (panel checklist, indeks, laporan) dan nanti oleh uji otomatis
 * (Playwright dapat membaca globalThis.KALIS_TESTBED).
 *
 * SEMUA DATA DI SINI DUMMY. Jangan pernah memakai password asli di situs ini.
 */
(function () {
  const SITUS_UTAMA = "https://justojanfs.github.io";
  const REPO_RAW = "https://raw.githack.com/justojanfs/kalis-testbed/main/";

  const akun = {
    A: { email: "uji@kalis.test", password: "Uji-Kalis-2026!", catatan: "Akun utama" },
    B: { email: "kedua@kalis.test", password: "Kedua-Kalis-2026!", catatan: "Akun kedua di situs yang sama" },
    C: { email: "dua@kalis.test", password: "Dua-Langkah-2026!", catatan: "Khusus login dua langkah" },
    D: { email: "spa@kalis.test", password: "Spa-Kalis-2026!", catatan: "Khusus login SPA" },
    baru: { email: "baru@kalis.test", password: "Baru-Kalis-2026!", catatan: "Untuk form daftar" },
    polos: { email: "polos@kalis.test", password: "Polos-Kalis-2026!", catatan: "Untuk form daftar tanpa atribut" },
    E: { email: "riwayat@kalis.test", password: "Riwayat-1-2026!", catatan: "Khusus uji riwayat password" },
    F: { email: "otomatis@kalis.test", password: "Otomatis-Kalis-2026!", catatan: "Khusus uji login otomatis (sakelar menyala)" },
  };

  const passwordGanti = { A: "Ganti-Kalis-2026!", B: "Ganti-Kedua-2026!", E: "Riwayat-2-2026!" };

  const kartu = {
    judul: "Kartu Uji",
    pemilik: "UJI KALIS",
    nomor: "4111 1111 1111 1111",
    bulan: 12,
    tahun: 2030,
    cvv: "123",
    pin: "654321",
  };

  const A = akun.A, B = akun.B, C = akun.C, D = akun.D, E = akun.E, F = akun.F;

  /** Tiap langkah: apa yang dilakukan, dan hasil yang diharapkan menurut desain Kalis. */
  const skenario = [
    {
      id: "login-dasar",
      kelompok: "Login",
      judul: "Login dasar, beberapa akun, password salah",
      halaman: "login.html",
      tujuan: "Simpan login baru, isi lewat ikon toolbar dan Ctrl+Shift+L, pilih di antara dua akun, dan amati tawaran simpan saat password salah.",
      langkah: [
        { teks: `Pastikan Kalis terbuka. Isi Akun A manual (${A.email} / ${A.password}), klik Masuk.`, harapan: "Halaman 'Masuk berhasil' terbuka, lalu jendela 'Simpan kata sandi?' muncul untuk justojanfs.github.io dengan email Akun A." },
        { teks: "Klik Simpan di jendela itu.", harapan: "Muncul 'Login berhasil disimpan di Kalis', jendela tertutup sendiri, item baru terlihat di aplikasi Kalis." },
        { teks: "Kembali ke halaman login, klik ikon Kalis di toolbar, pilih Akun A.", harapan: "Email dan password terisi. Tabel status kolom menunjukkan keduanya 'terisi'." },
        { teks: "Muat ulang halaman, tekan Ctrl+Shift+L.", harapan: "Popup Kalis terbuka dan menampilkan login untuk situs ini." },
        { teks: `Masuk manual dengan Akun B (${B.email} / ${B.password}), simpan. Kembali, buka popup Kalis.`, harapan: "Popup menampilkan dua login. Memilih Akun B mengisi email Akun B." },
        { teks: "Isi Akun A dengan password salah (mis. Salah-Sekali-1!), klik Masuk.", harapan: "Situs menolak dengan pesan galat. Kalis TIDAK menawarkan simpan atau perbarui (sejak v0.4.8 tawaran hanya muncul bila login tampak berhasil)." },
        { teks: "Bila tawaran tetap muncul, klik Batal. Bila tidak muncul, tandai Lewati.", harapan: "Jendela tertutup, item Akun A di Kalis tidak berubah." },
        { teks: "Isi Akun A dengan password salah, klik Masuk. Ganti password dengan salah yang lain, klik Masuk lagi (pesan galat sama). Dalam 5 detik klik tautan 'Kalis Testbed' di kepala halaman.", harapan: "Tidak ada tawaran simpan (sejak v0.21.2; versi lama menawarkan karena pesan galatnya tidak berubah)." },
        { teks: "Kunci Kalis (menu tray atau tombol Kunci), lalu buka popup ekstensi di halaman ini.", harapan: "Popup meminta Master Password. Setelah dibuka, daftar login langsung tampil." },
      ],
    },
    {
      id: "login-otomatis",
      kelompok: "Login otomatis",
      judul: "Login otomatis: kapan form dikirim sendiri (v0.20.1)",
      halaman: "login-otomatis.html",
      tujuan: "Akun dengan sakelar Login otomatis menyala langsung masuk setelah dipilih dari ikon Kalis di kolom isian: form biasa, halaman tanpa tombol, SPA, dan login dua langkah. Jalur lain (popup, Ctrl+Shift+L, akun dengan sakelar mati) hanya mengisi.",
      persiapan: `Kalis v0.20.1 atau lebih baru. Simpan Akun F (${F.email} / ${F.password}) dengan alamat https://justojanfs.github.io, lalu nyalakan sakelar "Login otomatis" di rincian akun itu. Akun A tetap tersimpan dengan sakelar mati.`,
      langkah: [
        { teks: "Klik ikon Kalis di dalam kolom Email, pilih Akun F.", harapan: `Email dan kata sandi terisi, lalu form terkirim sendiri dalam waktu singkat: halaman 'Masuk berhasil' untuk ${F.email}. Tidak ada tawaran simpan.` },
        { teks: "Kembali ke halaman ini, klik ikon Kalis di kolom Email, pilih Akun A.", harapan: "Terisi, tetapi TIDAK terkirim (sakelar Akun A mati). Penghitung 'Form dikirim' tetap 0." },
        { teks: "Muat ulang, isi Akun F lewat ikon Kalis di toolbar peramban (popup).", harapan: "Terisi, TIDAK terkirim: popup tidak pernah mengirim form." },
        { teks: "Muat ulang, tekan Ctrl+Shift+L, pilih Akun F.", harapan: "Terisi, TIDAK terkirim." },
        { teks: "Kunci Kalis. Klik ikon di kolom → Buka kunci → masukkan Kata Sandi Utama. Lalu klik ikon di kolom lagi dan pilih Akun F.", harapan: "Setelah brankas terbuka, memilih Akun F mengisi dan mengirim form seperti langkah 1." },
        { teks: "Buka varian 'Tanpa tombol' (tautan di atas form), isi Akun F dari ikon di kolom.", harapan: "Kolom terisi lalu dikirim dengan tombol Enter (halaman tidak punya tombol Masuk): panel 'Sudah masuk' tampil, penghitung = 1." },
        { teks: "Buka spa.html (tanpa elemen <form>), isi Akun F dari ikon di kolom.", harapan: `Terisi, lalu tombol Masuk ditekan sendiri: panel 'Sudah masuk sebagai ${F.email}' tampil.` },
        { teks: "Buka dua-langkah.html. Di langkah 1, klik ikon di kolom Email, pilih Akun F.", harapan: "Email terisi, 'Lanjut' ditekan sendiri, lalu di langkah 2 kata sandi terisi dan form terkirim: 'Masuk berhasil'." },
        { teks: "Buka login-email.html (dua langkah di dua halaman). Klik ikon di kolom Email, pilih Akun F.", harapan: "'Lanjut' ditekan, halaman pindah ke langkah kata sandi, lalu kata sandi terisi dan terkirim sendiri: 'Masuk berhasil'." },
        { teks: "Di aplikasi, klik Ubah pada Akun F, matikan Login otomatis di formulir, Simpan. Isi Akun F dari ikon di halaman ini.", harapan: "Terisi, TIDAK terkirim. Setelah itu nyalakan lagi lewat Ubah → Simpan, dan pastikan sakelar di rincian akun menyala." },
        { teks: "Ubah kata sandi Akun F di Kalis menjadi Salah-Otomatis-1!, lalu isi dari ikon di halaman ini.", harapan: "Form terkirim tepat SEKALI, situs menolak, penghitung = 1 (tidak ada pengiriman ulang), dan tidak ada tawaran simpan/perbarui. Pulihkan kata sandi benar lewat Riwayat → Kembalikan." },
      ],
    },
    {
      id: "login-otomatis-tolak",
      kelompok: "Login otomatis",
      judul: "Login otomatis: form yang hanya boleh diisi, tidak dikirim",
      halaman: "login-otomatis-tolak.html",
      tujuan: "Login otomatis hanya untuk form login murni. Di varian berikut Kalis boleh mengisi, tetapi tidak boleh menekan tombol kirim.",
      persiapan: "Akun F dengan sakelar Login otomatis menyala (skenario sebelumnya). Pilih varian lewat tautan di atas form; muat ulang sebelum tiap langkah.",
      langkah: [
        { teks: "Varian 'Kode OTP': isi Akun F dari ikon di kolom Email.", harapan: "Email dan kata sandi terisi, kolom OTP kosong, form TIDAK terkirim (penghitung 0)." },
        { teks: "Varian 'Captcha': isi Akun F dari ikon di kolom Email.", harapan: "Terisi, TIDAK terkirim." },
        { teks: "Varian 'Centang wajib': isi Akun F dari ikon di kolom Email.", harapan: "Terisi, kotak 'Saya menyetujui…' tetap kosong, TIDAK terkirim." },
        { teks: "Varian 'Bingkai situs lain': isi Akun F dari ikon di kolom Email.", harapan: "Terisi, TIDAK terkirim (form memuat bingkai dari raw.githack.com)." },
        { teks: "Varian 'Dua tombol masuk': isi Akun F dari ikon di kolom Email.", harapan: "Terisi, TIDAK terkirim: ada 'Masuk' dan 'Masuk dengan kode', Kalis tidak menebak tombol mana." },
      ],
    },
    {
      id: "dua-langkah",
      kelompok: "Login",
      judul: "Login dua langkah (email dulu, lalu password)",
      halaman: "dua-langkah.html",
      tujuan: "Cek pengisian per langkah dan apakah login dua langkah bisa ditangkap untuk disimpan.",
      langkah: [
        { teks: "Di langkah 1 (hanya kolom email), buka popup Kalis, pilih Akun A.", harapan: "Hanya kolom email terisi." },
        { teks: "Klik Lanjut. Di langkah 2, buka popup lagi, pilih Akun A.", harapan: "Kolom password terisi." },
        { teks: "Klik 'Mulai ulang', lalu masuk manual dengan Akun C (" + C.email + " / " + C.password + ") lewat dua langkah.", harapan: "Setelah masuk berhasil, Kalis menawarkan simpan login Akun C (harapan ideal; catat bila tidak muncul)." },
      ],
    },
    {
      id: "spa",
      kelompok: "Login",
      judul: "Login gaya SPA tanpa elemen <form>",
      halaman: "spa.html",
      tujuan: "Situs modern sering tidak memakai <form> dan tidak berpindah halaman. Cek isi dan tangkap login lewat klik tombol maupun tombol Enter.",
      langkah: [
        { teks: "Buka popup Kalis, pilih Akun A.", harapan: "Email dan password terisi walau tanpa <form>." },
        { teks: `Kosongkan kolom, masuk manual dengan Akun D (${D.email} / ${D.password}) dengan menekan Enter di kolom password (jangan klik tombol).`, harapan: "Panel 'Sudah masuk' tampil, lalu Kalis menawarkan simpan Akun D." },
        { teks: "Bila tawaran belum muncul: klik Keluar, lalu masuk lagi dengan Akun D tapi kali ini klik tombol Masuk.", harapan: "Kalis menawarkan simpan Akun D. Simpan." },
      ],
    },
    {
      id: "daftar",
      kelompok: "Daftar & ganti password",
      judul: "Form pendaftaran (dengan autocomplete=\"new-password\")",
      halaman: "daftar.html",
      tujuan: "Form daftar tidak boleh diisi dengan login tersimpan, tetapi akun baru harus ditawarkan untuk disimpan.",
      langkah: [
        { teks: "Buka popup Kalis, pilih Akun A bila daftar login muncul.", harapan: "Tidak ada kolom yang diisi (Kalis memberi tahu tidak ada kolom yang cocok). Kolom password tetap kosong." },
        { teks: `Daftar dengan ${akun.baru.email} / ${akun.baru.password} (konfirmasi sama), klik Daftar.`, harapan: "Halaman berhasil terbuka, Kalis menawarkan simpan login baru untuk " + akun.baru.email + "." },
        { teks: "Kembali, daftar dengan konfirmasi password yang berbeda.", harapan: "Situs menolak. Kalis tidak menawarkan simpan." },
      ],
    },
    {
      id: "daftar-polos",
      kelompok: "Daftar & ganti password",
      judul: "Form pendaftaran tanpa atribut autocomplete",
      halaman: "daftar-polos.html",
      tujuan: "Banyak situs tidak memberi atribut autocomplete. Kalis tetap tidak boleh mengisi login tersimpan ke form pendaftaran.",
      langkah: [
        { teks: "Buka popup Kalis, pilih Akun A.", harapan: "Tidak ada kolom yang diisi, karena ini form pendaftaran." },
        { teks: `Kosongkan, daftar dengan ${akun.polos.email} / ${akun.polos.password} (konfirmasi sama).`, harapan: "Kalis menawarkan simpan login baru untuk " + akun.polos.email + "." },
      ],
    },
    {
      id: "ganti-password",
      kelompok: "Daftar & ganti password",
      judul: "Ganti password, username terlihat",
      halaman: "ganti-password.html",
      tujuan: "Cek alur 'perbarui password' dengan konfirmasi eksplisit.",
      persiapan: "Akun A sudah tersimpan di Kalis (skenario Login dasar).",
      langkah: [
        { teks: "Buka popup Kalis, pilih Akun A.", harapan: "Hanya 'Password saat ini' terisi. Kolom password baru dan konfirmasi tetap kosong." },
        { teks: `Isi password baru ${passwordGanti.A} di dua kolom, klik Simpan password.`, harapan: "Situs menyatakan berhasil. Kalis menawarkan PERBARUI password Akun A (satu klik)." },
        { teks: "Klik Perbarui. Buka login.html, isi Akun A lewat Kalis, klik Masuk.", harapan: "Masuk berhasil dengan password baru. Di aplikasi, item Akun A punya 'Riwayat penggantian password' berisi password lama (v0.8.0)." },
      ],
    },
    {
      id: "ganti-password-b",
      kelompok: "Daftar & ganti password",
      judul: "Ganti password, username tersembunyi (pola umum)",
      halaman: "ganti-password-b.html",
      tujuan: "Banyak situs (dan panduan Chrome) menaruh username di kolom tersembunyi pada form ganti password. Cek apakah Kalis tetap bisa menawarkan pembaruan.",
      persiapan: "Akun B sudah tersimpan di Kalis.",
      langkah: [
        { teks: `Isi password saat ini Akun B, password baru ${passwordGanti.B} dua kali, klik Simpan password.`, harapan: "Kalis menawarkan perbarui password untuk Akun B (harapan ideal; catat bila tidak muncul)." },
      ],
    },
    {
      id: "riwayat-password",
      kelompok: "Riwayat password",
      judul: "Riwayat penggantian password (v0.8.0)",
      halaman: "riwayat.html",
      tujuan: "Password lama tercatat saat diperbarui dari ekstensi maupun editor, maksimal 5, bisa dilihat, disalin, dikembalikan, dan dihapus.",
      persiapan: `Kalis v0.8.0 atau lebih baru. Belum ada item ${E.email} di Kalis (hapus dulu bila ada). Klik "Setel ulang Akun E" di halaman ini.`,
      langkah: [
        { teks: `Buka login.html, masuk dengan Akun E (${E.email} / ${E.password}), klik Simpan di jendela Kalis. Buka item itu di aplikasi.`, harapan: "Item tersimpan. Belum ada baris 'Riwayat penggantian password' (baris itu hanya muncul bila ada riwayat)." },
        { teks: `Kembali ke halaman ini. Isi 'Password saat ini' lewat Kalis, ketik ${passwordGanti.E} di dua kolom password baru, klik Simpan password, lalu klik Perbarui di jendela Kalis.`, harapan: `Situs: berhasil. Di aplikasi, password aktif item E = ${passwordGanti.E}, dan muncul 'Riwayat penggantian password (1)' berisi ${E.password} beserta waktu penggantiannya.` },
        { teks: "Buka riwayat, klik ikon mata pada baris itu, lalu klik Salin dan tempel di Notepad.", harapan: `Password tampil (${E.password}) dan hasil tempel sama persis.` },
        { teks: "Klik Ubah pada item E. Ganti password berturut-turut menjadi Uji-R-a, Uji-R-b, Uji-R-c, Uji-R-d, Uji-R-e, simpan setiap kali.", harapan: `'Riwayat penggantian password (5)'. Urutan dari atas: Uji-R-d, Uji-R-c, Uji-R-b, Uji-R-a, ${passwordGanti.E}. ${E.password} sudah tidak ada (maksimal 5).` },
        { teks: "Klik 'Tampilkan semua password'.", harapan: "Kelima password tampil sekaligus; tombol berubah menjadi 'Sembunyikan semua password'." },
        { teks: "Kunci Kalis, buka lagi, buka item E.", harapan: "Riwayat masih berisi 5 entri (tersimpan di brankas, bukan hanya di layar)." },
        { teks: `Klik Kembalikan pada baris ${passwordGanti.E}.`, harapan: "Dialog 'Pakai lagi password lama?' muncul, dengan catatan bahwa password di situs tidak ikut berubah." },
        { teks: "Klik Kembalikan di dialog.", harapan: `Password aktif = ${passwordGanti.E}. Uji-R-e pindah ke urutan teratas riwayat. ${passwordGanti.E} tidak lagi ada di riwayat. Tetap 5 entri.` },
        { teks: "Buka login.html, isi Akun E lewat Kalis, klik Masuk.", harapan: "Masuk berhasil (password di Kalis kembali sama dengan password di situs), dan tidak ada tawaran simpan/perbarui." },
        { teks: "Klik 'Hapus riwayat', lalu konfirmasi.", harapan: `Dialog menyebut 5 password lama akan dihapus permanen. Setelahnya baris riwayat hilang; password aktif tetap ${passwordGanti.E}.` },
      ],
    },
    {
      id: "jebakan",
      kelompok: "Jebakan & kasus tepi",
      judul: "Kolom jebakan tersembunyi",
      halaman: "jebakan.html",
      tujuan: "Kolom yang tidak terlihat (display:none, visibility:hidden, opacity:0, sr-only 1px, disabled) tidak boleh diisi.",
      langkah: [
        { teks: "Buka popup Kalis, pilih Akun A.", harapan: "Hanya dua kolom asli yang terisi. Semua kolom bertanda 'jebakan' di tabel status tetap kosong." },
      ],
    },
    {
      id: "jebakan-luar-layar",
      kelompok: "Jebakan & kasus tepi",
      judul: "Kolom jebakan di luar layar",
      halaman: "jebakan-luar-layar.html",
      tujuan: "Kolom yang digeser ke luar layar, dipotong clip-path, atau berada di wadah setinggi 0 tidak terlihat oleh pengguna tapi berukuran normal. Kalis tidak boleh mengisinya.",
      langkah: [
        { teks: "Buka popup Kalis, pilih Akun A (semua jebakan aktif).", harapan: "Hanya dua kolom asli yang terisi. Semua kolom jebakan tetap kosong." },
        { teks: "Bila ada jebakan yang terisi: muat ulang, matikan jebakan yang terisi itu di kotak 'Aktifkan jebakan', isi lagi lewat Kalis. Ulangi sampai kolom asli yang terisi. Catat jebakan mana saja yang lolos.", harapan: "Tidak ada jebakan yang terisi pada setiap putaran." },
      ],
    },
    {
      id: "kartu",
      kelompok: "Kartu & iframe",
      judul: "Checkout kartu lengkap (autocomplete cc-*, dropdown, PIN)",
      halaman: "kartu.html",
      tujuan: "Isi kartu lewat klik, PIN tidak pernah keluar, dan form bayar tidak dianggap login.",
      persiapan: "Simpan Kartu Uji di aplikasi Kalis (lihat Data uji di beranda).",
      langkah: [
        { teks: "Buka popup Kalis, tab Kartu, pilih Kartu Uji.", harapan: "Nama, nomor, bulan, tahun, dan CVV terisi. PIN tetap kosong." },
        { teks: `Isi PIN ${kartu.pin} manual, klik Bayar.`, harapan: "Halaman 'Pembayaran berhasil'. Kalis TIDAK menawarkan 'Simpan kata sandi?'." },
      ],
    },
    {
      id: "kartu-polos",
      kelompok: "Kartu & iframe",
      judul: "Checkout kartu tanpa autocomplete, kedaluwarsa satu kolom",
      halaman: "kartu-polos.html",
      tujuan: "Kenali kolom kartu dari nama/placeholder berbahasa Indonesia.",
      langkah: [
        { teks: "Buka popup Kalis, tab Kartu, pilih Kartu Uji.", harapan: "Nomor, nama, kedaluwarsa (12/30), dan CVV terisi." },
      ],
    },
    {
      id: "iframe-sama",
      kelompok: "Kartu & iframe",
      judul: "Kolom kartu di iframe situs yang sama",
      halaman: "iframe-sama.html",
      tujuan: "Bingkai dari situs yang sama boleh diisi tanpa konfirmasi tambahan.",
      langkah: [
        { teks: "Buka popup Kalis, tab Kartu, pilih Kartu Uji.", harapan: "Kolom kartu di dalam bingkai terisi langsung, tanpa tombol konfirmasi." },
      ],
    },
    {
      id: "iframe-lintas",
      kelompok: "Kartu & iframe",
      judul: "Kolom kartu di iframe situs lain (raw.githack.com)",
      halaman: "iframe-lintas.html",
      tujuan: "Bingkai dari situs lain butuh izin dan konfirmasi per situs.",
      langkah: [
        { teks: "Pastikan bingkai pembayaran tampil. Buka popup Kalis, tab Kartu, pilih Kartu Uji.", harapan: "Popup: tidak ada kolom yang cocok di halaman ini, plus tombol 'Periksa bingkai situs lain (raw.githack.com)'." },
        { teks: "Klik tombol itu.", harapan: "Browser meminta izin akses ke raw.githack.com. Setelah diizinkan, muncul tombol 'Isi di bingkai raw.githack.com'." },
        { teks: "Klik 'Isi di bingkai raw.githack.com'.", harapan: "Kolom kartu di bingkai terisi. PIN tetap kosong." },
        { teks: "Muat ulang, isi kartu lewat popup sekali lagi.", harapan: "Kalis tidak mengisi bingkai otomatis; tetap menampilkan tombol konfirmasi per situs." },
      ],
    },
    {
      id: "situs-lain",
      kelompok: "Situs lain",
      judul: "Login tidak bocor ke situs lain + 'Jangan tawarkan'",
      halaman: "situs-lain.html",
      tujuan: "Login justojanfs.github.io tidak boleh ditawarkan di domain lain. Uji juga 'Jangan tawarkan' di domain lain agar situs utama tidak ikut dimatikan.",
      langkah: [
        { teks: "Buka salinan halaman login di raw.githack.com (tautan di halaman ini), buka popup Kalis.", harapan: "Popup: tidak ada login tersimpan untuk raw.githack.com. Akun A tidak ditawarkan." },
        { teks: "Di salinan itu, masuk manual dengan Akun A.", harapan: "Kalis menawarkan simpan sebagai login BARU untuk raw.githack.com (situs berbeda)." },
        { teks: "Klik 'Jangan tawarkan untuk situs ini'.", harapan: "Jendela tertutup, tidak ada yang disimpan." },
        { teks: "Masuk lagi dengan Akun A di salinan itu.", harapan: "Tidak ada tawaran simpan." },
        { teks: "Buka popup Kalis di salinan itu, klik 'Aktifkan lagi'.", harapan: "Pemberitahuan tawaran dimatikan tampil, lalu hilang setelah diklik." },
      ],
    },
    {
      id: "kunci-seketika",
      kelompok: "Aplikasi",
      judul: "Kunci seketika: tutup jendela, Win+L, sleep (v0.8.0)",
      halaman: "kunci.html",
      tujuan: "Brankas langsung terkunci saat jendela Kalis ditutup ke tray, saat Windows dikunci, dan saat laptop tidur.",
      persiapan: "Kalis v0.8.0 atau lebih baru. Buka login.html di tab lain untuk mengecek popup ekstensi.",
      langkah: [
        { teks: "Buka kunci Kalis, lalu klik ✕ di jendela Kalis.", harapan: "Jendela hilang, tetapi ikon Kalis tetap ada di tray (aplikasi masih berjalan)." },
        { teks: "Klik ikon Kalis di tray (atau klik kanan → Buka Kalis).", harapan: "Jendela tampil di layar kunci dan meminta Master Password, bukan langsung menampilkan daftar item." },
        { teks: "Buka kunci, klik ✕ lagi. Di tab login.html, buka popup ekstensi Kalis.", harapan: "Popup meminta Master Password: brankas ikut terkunci, bukan hanya jendelanya yang disembunyikan." },
        { teks: "Buka kunci Kalis, tekan Win+L, lalu masuk lagi ke Windows.", harapan: "Kalis terkunci: jendela dan popup ekstensi meminta Master Password." },
        { teks: "Buka kunci Kalis, tidurkan laptop (Start → Power → Sleep), lalu bangunkan.", harapan: "Kalis terkunci setelah laptop bangun." },
        { teks: "Buka kunci, klik Ubah pada sebuah item, ketik sesuatu tanpa menyimpan, klik ✕, lalu buka lagi dari tray dan buka kuncinya.", harapan: "Kalis terkunci. Perubahan yang belum disimpan hilang: ini keterbatasan yang sudah tercatat. Catat di kolom catatan bila menurutmu mengganggu." },
      ],
    },
    {
      id: "aplikasi",
      kelompok: "Aplikasi",
      judul: "Tray, satu salinan, jeda password salah, kunci otomatis",
      halaman: "aplikasi.html",
      tujuan: "Sisa uji M4 yang ada di sisi aplikasi desktop.",
      langkah: [
        { teks: "Tutup jendela Kalis dengan tombol ✕.", harapan: "Kalis tetap berjalan di tray (ikonnya masih ada). Popup ekstensi tetap bisa dipakai setelah Master Password dimasukkan (sejak v0.8.0 menutup jendela juga mengunci brankas; diuji rinci di skenario Kunci seketika)." },
        { teks: "Klik kanan ikon tray, coba Buka, Kunci, lalu Keluar.", harapan: "Ketiganya berfungsi. Setelah Keluar, popup ekstensi memberi tahu aplikasi belum berjalan." },
        { teks: "Jalankan Kalis, lalu jalankan lagi dari menu Start saat masih berjalan.", harapan: "Tidak muncul salinan kedua; jendela yang ada tampil ke depan." },
        { teks: "Kunci Kalis, ketik Master Password salah 3 kali atau lebih.", harapan: "Setelah percobaan ke-3 ada jeda bertahap (maks. 60 detik) dengan pesan sisa waktu. Berlaku juga lewat popup ekstensi." },
        { teks: "Buka Kalis, biarkan tanpa aktivitas selama waktu kunci otomatis yang dipilih (Pengaturan → Umum; bawaan 5 menit).", harapan: "Vault terkunci otomatis; popup ekstensi meminta Master Password." },
      ],
    },

    // ---------- Autentikator (v0.21.0) ----------
    {
      id: "totp-tambah",
      kelompok: "Autentikator",
      judul: "Tambah kode lewat popup (ketik kunci)",
      halaman: "autentikator.html",
      tujuan: "Menambah kode TOTP dari popup: isian awal, validasi, kunci tidak tampil lagi.",
      persiapan: "Kalis v0.21.0, vault terbuka, ekstensi tersambung. Belum ada kode 'Uji Kalis Kode' di Kalis (hapus dulu bila ada).",
      langkah: [
        { teks: "Buka popup Kalis di halaman ini, pilih tab Kode (ikon ketiga).", harapan: "Muncul 'Belum ada kode. Tambahkan kunci autentikator dari situs yang Anda pakai.' dan tombol Tambah kode." },
        { teks: "Klik Tambah kode. Perhatikan kolom Alamat situs dan placeholder Judul.", harapan: "Alamat situs sudah berisi https://justojanfs.github.io (alamat halaman ini); placeholder Judul berupa nama host. Ada peringatan 'Kata sandi dan kode dalam satu brankas'." },
        { teks: "Biarkan Kunci rahasia kosong, klik Simpan kode.", harapan: "Pesan 'Kunci rahasia wajib diisi.'. Tidak ada yang tersimpan." },
        { teks: "Isi kunci dengan '!!!!' lalu Simpan kode. Lalu isi 'ABCD' dan Simpan kode.", harapan: "Keduanya ditolak dengan pesan galat yang jelas (kunci tidak valid / terlalu pendek). Popup tidak macet dan tidak menutup." },
        { teks: "Isi Judul 'Uji Kalis Kode', Akun 'uji@kalis.test', Kunci rahasia: salin dari kolom 'Kunci rahasia' Uji Kalis Kode di halaman ini, tetapi ketik dengan huruf kecil dan spasi, mis. 'jbsw y3dp ehpk 3pxp'. Simpan kode.", harapan: "'Kode ditambahkan.' Kolom kunci terhapus dari form. Kode muncul di bagian 'Untuk situs ini'." },
        { teks: "Tutup popup, buka lagi, tab Kode. Buka aplikasi Kalis, cari item 'Uji Kalis Kode' dan klik Ubah.", harapan: "Kunci rahasia TIDAK ditampilkan di mana pun (aplikasi menyebut 'Biarkan kosong untuk tetap memakai kunci yang tersimpan')." },
        { teks: "Di halaman ini isi 'Periksa kode dari Kalis' dengan kode dari popup (Salin kode, tempel), kunci 'Uji Kalis Kode', klik Periksa.", harapan: "'✓ Kode benar.' (periksa dalam jendela 30 detik; ulangi bila kode berganti)." },
      ],
    },
    {
      id: "totp-otpauth",
      kelompok: "Autentikator",
      judul: "Tambah lewat tautan otpauth:// dan tautan yang ditolak",
      halaman: "autentikator.html",
      tujuan: "Tautan otpauth://totp mengisi judul, akun, digit, interval, dan algoritma. HOTP dan pengaturan aneh ditolak dengan pesan jelas.",
      persiapan: "Di halaman ini klik 'Salin tautan otpauth://' pada kartu 'Uji Kalis 8 digit'.",
      langkah: [
        { teks: "Popup → tab Kode → Tambah kode → segmen 'Tempel tautan'. Tempel tautan 8 digit, biarkan kolom lain kosong, Simpan kode.", harapan: "Tersimpan. Judul 'Kalis Delapan' dan akun 'delapan@kalis.test' diambil dari tautan ('Judul, akun, digit, interval, dan algoritma diambil dari tautan bila kolomnya kosong')." },
        { teks: "Lihat kode 'Uji Kalis 8 digit' di popup.", harapan: "Kode 8 digit dan cincin hitung mundur berganti setiap 60 detik (bukan 30). Ini kode untuk situs lain, jadi tertutup sampai diklik; klik, lalu bandingkan dengan 'Kode referensi' kartu 8 digit di halaman ini." },
        { teks: "Tempel 'otpauth://hotp/x?secret=JBSWY3DPEHPK3PXP&counter=1', Simpan kode.", harapan: "Ditolak: 'Kode berbasis penghitung (HOTP) tidak didukung. Kalis hanya mendukung kode berbasis waktu (TOTP).'" },
        { teks: "Tempel 'otpauth://totp/x?secret=JBSWY3DPEHPK3PXP&digits=9', lalu 'otpauth://totp/x?secret=JBSWY3DPEHPK3PXP&period=5'. Simpan kode untuk masing-masing.", harapan: "Keduanya ditolak: 'Pengaturan kode dalam tautan tidak didukung (digit, interval, atau algoritma).'" },
        { teks: "Tempel teks sembarang 'halo' (bukan tautan), Simpan kode.", harapan: "Ditolak dengan pesan tautan tidak dikenali; tidak ada item baru." },
        { teks: "Di aplikasi Kalis buka item 'Uji Kalis 8 digit' → Pengaturan kode.", harapan: "Tertulis '8 digit · berganti setiap 60 detik · SHA256'." },
      ],
    },
    {
      id: "totp-akurasi",
      kelompok: "Autentikator",
      judul: "Kode sama dengan referensi, berganti serentak, bisa disalin",
      halaman: "autentikator.html",
      tujuan: "Kode di popup dan aplikasi sama dengan kode yang dihitung halaman ini (RFC 6238), berganti tepat saat periode habis, dan tersalin benar.",
      persiapan: "Kode 'Uji Kalis Kode' sudah ada (skenario Tambah kode).",
      langkah: [
        { teks: "Buka popup (tab Kode) berdampingan dengan halaman ini. Bandingkan kode 'Uji Kalis Kode' dengan 'Kode referensi' di kartu yang sama.", harapan: "Kode sama persis. Kode untuk situs ini tampil langsung (dikelompokkan 3+3), tidak tertutup." },
        { teks: "Tunggu pergantian periode sambil memperhatikan cincin hitung mundur dan kode referensi.", harapan: "Kode popup dan referensi berganti bersamaan (selisih paling lama sekitar 1 detik). Cincin habis tepat saat kode berganti, lalu terisi lagi." },
        { teks: "Jangan tutup popup selama 2 periode (60+ detik).", harapan: "Popup terus memperbarui kode sendiri; tidak membeku dan tidak minta buka kunci." },
        { teks: "Klik Salin kode. Tempel di kolom 'Periksa kode dari Kalis', pilih kunci 'Uji Kalis Kode', klik Periksa.", harapan: "'Kode disalin.' lalu '✓ Kode benar.' (tanpa spasi tersisa di hasil tempel)." },
        { teks: "Buka aplikasi Kalis → Kode → 'Uji Kalis Kode'; bandingkan 'Kode saat ini' dengan referensi, klik Salin kode.", harapan: "Sama dengan referensi dan popup. Tombol berubah 'Tersalin', toast 'Kode disalin.'." },
        { teks: "Tutup popup tepat 2 detik sebelum kode berganti, buka lagi 4 detik kemudian.", harapan: "Popup langsung menampilkan kode periode baru yang benar (tidak menampilkan kode lama yang sudah kedaluwarsa)." },
      ],
    },
    {
      id: "totp-isi",
      kelompok: "Autentikator",
      judul: "Isi kode ke halaman verifikasi (satu kolom)",
      halaman: "login-2fa.html",
      tujuan: "Tombol 'Isi kode di halaman ini' mengisi kolom kode dan kodenya diterima server uji.",
      persiapan: "Kode 'Uji Kalis Kode' tersimpan dengan Alamat situs https://justojanfs.github.io. Buka varian 'Satu kolom (one-time-code)'.",
      langkah: [
        { teks: "Buka popup → tab Kode.", harapan: "'Uji Kalis Kode' ada di 'Untuk situs ini' dengan tombol 'Isi kode di halaman ini'." },
        { teks: "Klik 'Isi kode di halaman ini'.", harapan: "Kolom 'Kode verifikasi' terisi 6 digit; tombol menjadi 'Terisi ✓'. Kode yang sama dengan kode di popup." },
        { teks: "Klik Verifikasi.", harapan: "Diterima: pindah ke halaman Berhasil. Kalis tidak menawarkan 'simpan login' di halaman ini." },
        { teks: "Kembali, buka varian 'Kolom angka bernama kode' dan ulangi isi + Verifikasi.", harapan: "Terisi dan diterima." },
        { teks: "Kembali ke 'Satu kolom'. Ketik 000000 sendiri, klik Verifikasi.", harapan: "Server uji menolak: 'Kode salah atau kedaluwarsa.' Kalis tidak ikut campur." },
        { teks: "Isi kode dari popup. Baca baris masa berlaku di bawah kolom, tunggu periode berganti (cincin di popup mulai dari awal), lalu Verifikasi sebelum jam 'Dengan toleransi'.", harapan: "Diterima, dengan pesan 'Diterima dengan toleransi: ini kode periode SEBELUMNYA'. Ini benar: server sungguhan juga menerima kode satu periode ke belakang, jadi kode 30 detik baru ditolak paling lama 60 detik setelah periodenya mulai." },
        { teks: "Isi lagi dari popup, tunggu sampai baris masa berlaku menulis 'Mode sekarang: harus ditolak' (lewat jam 'Dengan toleransi'), baru Verifikasi.", harapan: "Ditolak: 'Kode salah atau kedaluwarsa.' Isi ulang dari popup memberi kode baru yang diterima." },
        { teks: "Centang 'Mode ketat'. Isi dari popup, tunggu periode berganti (lewat jam 'Mode ketat'), lalu Verifikasi.", harapan: "Ditolak: tanpa toleransi, kode periode sebelumnya tidak berlaku. Isi ulang dari popup memberi kode baru yang diterima." },
        { teks: "Klik 'Isi kode di halaman ini' dua kali berturut-turut.", harapan: "Tidak error; kolom tetap berisi kode yang benar." },
      ],
    },
    {
      id: "totp-kotak",
      kelompok: "Autentikator",
      judul: "Kotak per digit, 8 digit, dan kolom teks polos",
      halaman: "login-2fa.html",
      tujuan: "Bentuk kolom kode lain: enam kotak, delapan digit (SHA256, 60 dtk), dan kolom teks polos yang tidak dikenali.",
      persiapan: "Kode 'Uji Kalis Kode' dan 'Uji Kalis 8 digit' (alamat situs justojanfs.github.io; ubah alamat kode 8 digit di aplikasi bila perlu).",
      langkah: [
        { teks: "Buka varian 'Enam kotak'. Popup → Isi kode di halaman ini.", harapan: "Tiap kotak berisi satu angka (6 kotak), Verifikasi diterima." },
        { teks: "Buka varian '8 digit (SHA256, 60 dtk)'. Isi dari kode 'Uji Kalis 8 digit', Verifikasi.", harapan: "Kolom 8 digit terisi penuh dan diterima." },
        { teks: "Buka varian 'Kolom teks polos'. Klik 'Isi kode di halaman ini'.", harapan: "Kolom TIDAK terisi. Pesan 'Kolom kode tidak ditemukan, kode sudah disalin.' Kode ada di papan klip." },
        { teks: "Tempel (Ctrl+V) kodenya manual ke kolom polos, Verifikasi.", harapan: "Diterima. Ini batasan yang tercatat: kolom teks tanpa petunjuk angka/nama kode tidak diisi otomatis." },
      ],
    },
    {
      id: "totp-jebakan",
      kelompok: "Autentikator",
      judul: "Kolom yang tidak boleh diisi kode",
      halaman: "kode-jebakan.html",
      tujuan: "CVV, kode promo, kode pos, telepon, referral, token, kolom password, read-only, nonaktif, dan kolom tersembunyi tidak boleh terisi.",
      persiapan: "Kode 'Uji Kalis Kode' tersimpan dengan alamat situs justojanfs.github.io. Mulai dari varian 'Semua jebakan'.",
      langkah: [
        { teks: "Varian 'Semua jebakan': popup → Kode → 'Isi kode di halaman ini'.", harapan: "Tidak ada satu pun kolom terisi (semua baris tabel status tetap 'kosong'). Pesan 'Kolom kode tidak ditemukan, kode sudah disalin.'" },
        { teks: "Varian 'Jebakan + satu kolom benar': klik 'Isi kode di halaman ini'.", harapan: "Hanya 'Kolom benar (di bawah semua jebakan)' yang terisi. Semua jebakan tetap kosong." },
        { teks: "Dari varian yang sama, ketik angka sembarang di kolom CVV, lalu isi kode lagi.", harapan: "Kolom CVV tidak tertimpa." },
      ],
    },
    {
      id: "totp-situs-lain",
      kelompok: "Autentikator",
      judul: "Kode situs lain: tertutup, diminta saat diklik, tanpa isi otomatis",
      halaman: "login-2fa.html",
      tujuan: "Kode untuk situs yang tidak cocok dengan tab tidak dikirim ke popup sampai diminta, dan tidak bisa diisi ke halaman ini.",
      persiapan: "Tiga kode tersimpan: 'Uji Kalis Kode' (justojanfs.github.io), 'Uji Kalis Kode Lain' (alamat https://raw.githack.com), dan satu kode tanpa Alamat situs (mis. judul 'Tanpa situs', kunci sembarang dari kartu Lain).",
      langkah: [
        { teks: "Buka popup → Kode di halaman ini (justojanfs.github.io).", harapan: "'Untuk situs ini': Uji Kalis Kode dengan kode terlihat dan tombol isi. 'Semua kode': kode lain tertutup (••• •••), tanpa tombol isi." },
        { teks: "Klik 'Tampilkan dan salin kode' pada 'Uji Kalis Kode Lain'.", harapan: "Kode muncul dan tersalin ('Kode disalin.'). Tidak ada tombol 'Isi kode di halaman ini' untuk item ini." },
        { teks: "Tempel kode itu di 'Periksa kode dari Kalis' (autentikator.html), kunci 'Uji Kalis Kode Lain'.", harapan: "'✓ Kode benar.'" },
        { teks: "Lihat item 'Tanpa situs'.", harapan: "Hanya bisa disalin; tidak ada tombol isi." },
        { teks: "Buka salinan login-2fa.html di raw.githack.com (alamat: https://raw.githack.com/justojanfs/kalis-testbed/main/login-2fa.html). Popup → Kode.", harapan: "Sekarang 'Uji Kalis Kode Lain' ada di 'Untuk situs ini' dengan tombol isi; 'Uji Kalis Kode' tertutup. Isi + Verifikasi di salinan itu diterima." },
      ],
    },
    {
      id: "totp-aplikasi",
      kelompok: "Autentikator",
      judul: "Kode di aplikasi: tambah, ubah, hapus, ekspor, cadangan",
      halaman: "kode-aplikasi.html",
      tujuan: "Pengelolaan kode di aplikasi desktop dan aturan penyimpanan kunci.",
      persiapan: "Aplikasi Kalis v0.21.0, vault terbuka.",
      langkah: [
        { teks: "Klik Tambah item → Kode ('Kode verifikasi dua langkah (autentikator)'). Isi Judul 'Uji Aplikasi', kunci 'jbsw y3dp ehpk 3pxp', biarkan lainnya. Simpan.", harapan: "Tersimpan; muncul di daftar 'Kode' (sisi kiri) dan di Semua entri. Jumlah di sisi kiri bertambah." },
        { teks: "Buka item, lihat 'Kode saat ini', cincin, dan 'Pengaturan kode'.", harapan: "Kode 6 digit berganti tiap 30 dtk dan sama dengan referensi; 'Pengaturan kode' menulis '6 digit · berganti setiap 30 detik · SHA1'. Kunci tidak ditampilkan. Tanpa alamat situs: 'Tanpa alamat situs, kode hanya bisa disalin; ekstensi tidak mengisinya ke halaman.'" },
        { teks: "Ubah item: isi Alamat situs https://justojanfs.github.io, jangan sentuh kunci, Simpan.", harapan: "Tersimpan. Kode di popup (tab Kode, halaman justojanfs.github.io) kini punya tombol isi untuk 'Uji Aplikasi'. Kode tetap sama (kunci lama dipertahankan)." },
        { teks: "Ubah item, ketik sesuatu di Judul tanpa menyimpan, klik Batal / tutup.", harapan: "Dialog 'Perubahan belum disimpan' dengan 'Buang perubahan' dan 'Kembali mengedit'." },
        { teks: "Ekspor CSV (Pengaturan → data) lalu buka berkasnya.", harapan: "Item kode TIDAK ada di CSV (kunci TOTP tidak diekspor). Item Akun dan Kartu tetap seperti biasa." },
        { teks: "Buat cadangan .kalisbak lalu pulihkan/periksa (atau impor ke vault percobaan).", harapan: "Item kode ikut dan setelah dipulihkan kodenya sama dengan referensi." },
        { teks: "Hapus item 'Uji Aplikasi' (Hapus → Hapus permanen).", harapan: "Peringatan memastikan Anda masih bisa masuk dengan cara lain; setelah dihapus hilang dari daftar dan popup." },
      ],
    },
    {
      id: "totp-terkunci",
      kelompok: "Autentikator",
      judul: "Kode saat Kalis terkunci",
      halaman: "kode-aplikasi.html",
      tujuan: "Tab Kode tidak membocorkan kode saat vault terkunci dan pulih setelah dibuka.",
      persiapan: "Kode 'Uji Kalis Kode' tersimpan.",
      langkah: [
        { teks: "Kunci Kalis (tray → Kunci). Buka popup → tab Kode.", harapan: "'Kalis terkunci. Ketik Kata Sandi Utama untuk membuka.' dan kolom Master Password. Tidak ada kode yang terlihat." },
        { teks: "Ketik password salah, lalu yang benar.", harapan: "Salah ditolak; yang benar membuka kunci dan popup kembali ke tab Kode dengan kode tampil." },
        { teks: "Tutup jendela Kalis dengan ✕ (sejak v0.8.0 ikut mengunci). Buka popup → Kode.", harapan: "Meminta Master Password lagi." },
        { teks: "Keluar dari Kalis lewat tray (Keluar). Buka popup.", harapan: "Popup memberi tahu aplikasi belum berjalan; tidak ada kode tampil." },
      ],
    },

    // ---------- Generator kata sandi (popup) ----------
    {
      id: "gen-popup",
      kelompok: "Generator",
      judul: "Tab Generator: opsi, panjang, kekuatan, salin",
      halaman: "generator.html",
      tujuan: "Perilaku generator di popup: bawaan, batas panjang, set karakter, ingat opsi, salin, buat ulang.",
      persiapan: "Ekstensi tersambung. Generator tidak butuh vault terbuka.",
      langkah: [
        { teks: "Buka popup → tab Generator (ikon keempat).", harapan: "Kata sandi 16 karakter dengan huruf besar, kecil, angka, dan simbol; label kekuatan 'Kuat'." },
        { teks: "Klik 'Buat ulang' beberapa kali.", harapan: "Setiap klik menghasilkan kata sandi baru dengan panjang tetap." },
        { teks: "Ubah Panjang ke 8, lalu coba kurang dari 8 dan lebih dari 64.", harapan: "Nilai dijepit ke 8–64; kata sandi mengikuti panjang." },
        { teks: "Matikan semua set karakter satu per satu sampai tinggal satu, lalu matikan yang terakhir.", harapan: "Yang terakhir tidak bisa dimatikan: 'Pilih minimal satu jenis karakter.'" },
        { teks: "Aktifkan hanya Angka dengan panjang 8.", harapan: "Hanya angka; label 'Lemah' (atau 'Sedang') mengikuti, bukan 'Kuat'." },
        { teks: "Aktifkan 'Hindari karakter mirip (Il1O0o)' dengan semua set menyala, buat ulang 10 kali.", harapan: "Tidak pernah muncul I, l, 1, O, 0, o." },
        { teks: "Tutup dan buka lagi popup.", harapan: "Opsi terakhir diingat (panjang dan set karakter)." },
        { teks: "Klik Salin lalu tempel di kolom mana saja.", harapan: "'Kata sandi disalin.' dan yang tertempel sama dengan yang tampil." },
        { teks: "Kunci Kalis, lalu buka popup → Generator.", harapan: "Generator tetap bekerja tanpa meminta Master Password." },
      ],
    },
    {
      id: "gen-isi",
      kelompok: "Generator",
      judul: "'Isi di halaman': kolom password baru",
      halaman: "generator.html",
      tujuan: "Tombol 'Isi di halaman' hanya mengisi kolom password terlihat (maks. dua), bukan kolom lain; password saat ini jangan tertimpa.",
      persiapan: "Kalis v0.21.0. KNOWN: di v0.21.0 varian 'Ganti password (3 kolom)' diduga gagal (password saat ini tertimpa, konfirmasi kosong). Catat hasil nyatanya.",
      langkah: [
        { teks: "Varian 'Daftar (2 kolom)': popup → Generator → 'Isi di halaman'.", harapan: "Kedua kolom terisi sama; email tetap kosong. Tombol 'Terisi ✓ Simpan juga kata sandi ini di Kalis setelah akun dibuat.'" },
        { teks: "Varian 'Satu kolom'.", harapan: "Satu kolom terisi." },
        { teks: "Varian 'Ganti password (3 kolom)'. Klik kolom 'Password baru' dulu, lalu popup → Generator → 'Isi di halaman'.", harapan: "'Password saat ini' tetap kosong; 'Password baru' dan 'Ulangi password baru' terisi sama. Diperbaiki di v0.21.1." },
        { teks: "Varian 'Dua form': klik kolom di form 'Daftar', lalu isi.", harapan: "Hanya dua kolom di form Daftar yang terisi; form 'Masuk' kosong." },
        { teks: "Varian 'Dua form' tanpa mengklik kolom apa pun, lalu isi.", harapan: "Sejak v0.21.1: form 'Daftar' yang terisi (dua kolom sama); form 'Masuk' tetap kosong. Bila form 'Masuk' terisi, periksa versi ekstensi (harus 0.21.1)." },
        { teks: "Varian 'Ada yang tersembunyi'.", harapan: "Dua kolom terlihat terisi; kolom tersembunyi dan PIN teks tidak disentuh." },
        { teks: "Varian 'Tanpa kolom password'.", harapan: "Tidak ada yang terisi dan popup memberi tahu 'Tidak ada kolom kata sandi yang terlihat di halaman ini.'" },
        { teks: "Buka halaman dengan kolom di iframe situs lain (iframe-lintas.html), klik Isi di halaman.", harapan: "Kolom di dalam iframe tidak terisi (hanya bingkai utama)." },
      ],
    },
  ];

  // Kunci TOTP dummy. Publik; hanya untuk uji. Kalis menyimpannya, situs uji memeriksa kodenya.
  const totp = {
    utama: {
      judul: "Uji Kalis Kode",
      akun: "uji@kalis.test",
      rahasia: "JBSWY3DPEHPK3PXP",
      situs: SITUS_UTAMA,
      catatan: "SHA1, 6 digit, 30 detik (bawaan hampir semua situs)",
    },
    lain: {
      judul: "Uji Kalis Kode Lain",
      akun: "lain@kalis.test",
      rahasia: "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ",
      situs: "https://raw.githack.com",
      catatan: "Dipakai untuk membuktikan kode situs lain tidak terisi di situs utama",
    },
    delapan: {
      judul: "Uji Kalis 8 digit",
      akun: "delapan@kalis.test",
      rahasia: "KRSXG5CTMVRXEZLUKRSXG5CTMVRXEZLU",
      digit: 8,
      periode: 60,
      algoritma: "SHA256",
      catatan: "SHA256, 8 digit, 60 detik: dipasang lewat tautan otpauth://",
    },
  };
  totp.utama.uri = `otpauth://totp/Kalis%20Testbed:${totp.utama.akun}?secret=${totp.utama.rahasia}&issuer=Kalis%20Testbed`;
  totp.lain.uri = `otpauth://totp/Kalis%20Lain:${totp.lain.akun}?secret=${totp.lain.rahasia}&issuer=Kalis%20Lain`;
  totp.delapan.uri = `otpauth://totp/Kalis%20Delapan:${totp.delapan.akun}?secret=${totp.delapan.rahasia}&issuer=Kalis%20Delapan&algorithm=SHA256&digits=8&period=60`;

  globalThis.KALIS_TESTBED = { SITUS_UTAMA, REPO_RAW, akun, passwordGanti, kartu, totp, skenario };
})();
