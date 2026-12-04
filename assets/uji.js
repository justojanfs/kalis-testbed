/*
 * Pembantu bersama: "server" tiruan, panel checklist, tabel status kolom, laporan.
 *
 * Aturan penting supaya situs uji tidak mengganggu ekstensi Kalis:
 * - Panel checklist memakai radio + textarea, BUKAN <button>. Content script Kalis menangkap
 *   login saat tombol diklik; tombol di panel akan memicu tawaran simpan palsu.
 * - Tabel status tidak berisi <input>, jadi tidak ikut terbaca sebagai kolom form.
 */
(function () {
  const T = globalThis.KALIS_TESTBED;
  const KUNCI_HASIL = "kalis-testbed:hasil";
  const KUNCI_AKUN = "kalis-testbed:akun";

  const host = location.hostname;
  const diUtama = host === "justojanfs.github.io" || host === "localhost" || host === "127.0.0.1";

  function baca(kunci, awal) {
    try {
      const v = JSON.parse(localStorage.getItem(kunci) || "null");
      return v ?? awal;
    } catch {
      return awal;
    }
  }
  function tulis(kunci, v) {
    try {
      localStorage.setItem(kunci, JSON.stringify(v));
    } catch {
      /* mode privat: abaikan */
    }
  }

  // ---------- "Server" tiruan (hanya di browser ini) ----------
  function akunAwal() {
    const out = {};
    for (const k of ["A", "B", "C", "D", "E", "F"]) out[T.akun[k].email] = T.akun[k].password;
    return out;
  }
  const server = {
    daftarAkun() {
      // Akun bawaan selalu ada; yang tersimpan (password diganti, akun didaftarkan) menimpanya.
      return { ...akunAwal(), ...baca(KUNCI_AKUN, {}) };
    },
    password(email) {
      return server.daftarAkun()[(email || "").trim().toLowerCase()];
    },
    setel(email, password) {
      const db = baca(KUNCI_AKUN, {});
      db[email.trim().toLowerCase()] = password;
      tulis(KUNCI_AKUN, db);
    },
    masuk(email, password) {
      const db = server.daftarAkun();
      return db[(email || "").trim().toLowerCase()] === password;
    },
    ada(email) {
      return (email || "").trim().toLowerCase() in server.daftarAkun();
    },
    daftar(email, password) {
      const db = server.daftarAkun();
      db[email.trim().toLowerCase()] = password;
      tulis(KUNCI_AKUN, db);
    },
    ganti(email, lama, baru) {
      const db = server.daftarAkun();
      const e = email.trim().toLowerCase();
      if (db[e] !== lama) return false;
      db[e] = baru;
      tulis(KUNCI_AKUN, db);
      return true;
    },
    reset() {
      localStorage.removeItem(KUNCI_AKUN);
    },
  };

  /** Pindah ke halaman sukses (navigasi sungguhan, seperti situs asli setelah login). */
  function berhasil(jenis, email) {
    const q = new URLSearchParams({ dari: jenis, kembali: location.pathname.split("/").pop() || "index.html" });
    if (email) q.set("email", email);
    location.href = "berhasil.html?" + q.toString();
  }

  // ---------- Kerangka halaman ----------
  function el(tag, attrs, ...anak) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else e.setAttribute(k, v);
    }
    for (const a of anak) if (a != null) e.append(a);
    return e;
  }

  function kepala() {
    const bar = el(
      "header",
      { class: "bar" },
      el("a", { href: "index.html", class: "merek" }, el("span", { class: "titik" }), "Kalis Testbed"),
      el("span", { class: "host", text: location.host }),
    );
    document.body.prepend(bar);
    if (!diUtama && window.top === window) {
      bar.after(
        el(
          "div",
          { class: "situs-lain" },
          `Anda berada di ${location.host}, salinan di situs LAIN. Catat hasil uji di halaman "Situs lain" pada situs utama.`,
        ),
      );
    }
  }

  // ---------- Panel checklist ----------
  function hasilSemua() {
    return baca(KUNCI_HASIL, {});
  }
  function simpanHasil(id, fn) {
    const all = hasilSemua();
    const h = all[id] || { langkah: {}, catatan: {} };
    fn(h);
    h.diubah = new Date().toISOString();
    all[id] = h;
    tulis(KUNCI_HASIL, all);
  }

  function panel(id, wadah) {
    const s = T.skenario.find((x) => x.id === id);
    if (!s || !wadah) return;
    if (!diUtama) {
      wadah.remove();
      return;
    }
    const h = hasilSemua()[id] || { langkah: {}, catatan: {} };
    const kotak = el("section", { class: "panel", "aria-label": "Checklist uji" });
    kotak.append(el("p", { class: "kelompok", text: s.kelompok }), el("h2", { text: "Checklist uji" }), el("p", { class: "tujuan", text: s.tujuan }));
    if (s.persiapan) kotak.append(el("p", { class: "persiapan" }, el("strong", { text: "Persiapan: " }), s.persiapan));
    const ol = el("ol", { class: "langkah" });
    s.langkah.forEach((l, i) => {
      const nama = `${id}-${i}`;
      const pilih = el("div", { class: "pilih", role: "radiogroup", "aria-label": "Hasil langkah " + (i + 1) });
      for (const [nilai, label] of [
        ["lulus", "Lulus"],
        ["gagal", "Gagal"],
        ["lewati", "Lewati"],
      ]) {
        const r = el("input", { type: "radio", name: nama, value: nilai, id: `${nama}-${nilai}`, "data-testid": `hasil-${nama}-${nilai}` });
        if (h.langkah[i] === nilai) r.checked = true;
        r.addEventListener("change", () => {
          simpanHasil(id, (x) => (x.langkah[i] = nilai));
          li.dataset.hasil = nilai;
        });
        pilih.append(r, el("label", { for: `${nama}-${nilai}`, class: nilai, text: label }));
      }
      const cat = el("textarea", { rows: "1", placeholder: "Catatan (opsional)", "aria-label": "Catatan langkah " + (i + 1) });
      cat.value = h.catatan[i] || "";
      cat.addEventListener("change", () => simpanHasil(id, (x) => (x.catatan[i] = cat.value.trim())));
      const li = el(
        "li",
        {},
        el("p", { class: "teks", text: l.teks }),
        el("p", { class: "harapan" }, el("strong", { text: "Harapan: " }), l.harapan),
        pilih,
        cat,
      );
      if (h.langkah[i]) li.dataset.hasil = h.langkah[i];
      ol.append(li);
    });
    kotak.append(ol);
    wadah.replaceWith(kotak);
  }

  // ---------- Tabel status kolom ----------
  function samar(v, jenis) {
    if (!v) return "";
    if (jenis === "password") return "•".repeat(Math.min(v.length, 12)) + ` (${v.length})`;
    if (jenis === "kartu") return "•••• " + v.replace(/\D/g, "").slice(-4);
    return v;
  }
  function statusKolom(wadah, akar) {
    if (!wadah) return;
    akar = akar || document;
    const kolom = Array.from(akar.querySelectorAll("[data-cek]"));
    const tabel = el("table", { class: "status" });
    tabel.append(el("thead", {}, el("tr", {}, el("th", { text: "Kolom" }), el("th", { text: "Harapan setelah isi Kalis" }), el("th", { text: "Isi sekarang" }))));
    const tb = el("tbody");
    const baris = kolom.map((k) => {
      const isi = el("td", { class: "isi" });
      const harapan = k.dataset.harapan || "isi";
      const tr = el(
        "tr",
        { class: k.dataset.jebakan != null ? "jebakan" : "" },
        el("td", {}, k.dataset.cek, k.dataset.jebakan != null ? el("span", { class: "label-jebakan", text: "jebakan" }) : null),
        el("td", { text: { kosong: "tetap kosong", manual: "diisi manual", "bukan-kalis": "tidak diisi Kalis (isi manual)" }[harapan] || "terisi" }),
        isi,
      );
      tb.append(tr);
      return { k, tr, isi, harapan };
    });
    tabel.append(tb);
    wadah.replaceChildren(el("h3", { text: "Status kolom" }), tabel);

    function segarkan() {
      for (const b of baris) {
        const v = b.k.value || "";
        b.isi.textContent = v ? samar(v, b.k.dataset.jenis) : "kosong";
        b.tr.dataset.terisi = v ? "ya" : "tidak";
        let nilai = "";
        if (b.harapan === "kosong") nilai = v ? "salah" : "";
        b.tr.dataset.nilai = nilai;
      }
    }
    akar.addEventListener("input", segarkan, true);
    akar.addEventListener("change", segarkan, true);
    setInterval(segarkan, 400);
    segarkan();
  }

  // ---------- Laporan ----------
  function laporan() {
    const all = hasilSemua();
    const baris = [`# Laporan uji Kalis Testbed`, ``, `Dibuat: ${new Date().toLocaleString("id-ID")}`, `Browser: ${navigator.userAgent}`, ``];
    for (const s of T.skenario) {
      const h = all[s.id];
      baris.push(`## ${s.judul} (${s.halaman})`);
      s.langkah.forEach((l, i) => {
        const r = h?.langkah?.[i] || "belum";
        const c = h?.catatan?.[i];
        baris.push(`- [${r.toUpperCase()}] ${i + 1}. ${l.teks}${c ? `\n  - Catatan: ${c}` : ""}`);
      });
      baris.push("");
    }
    return baris.join("\n");
  }

  function ringkas(id) {
    const s = T.skenario.find((x) => x.id === id);
    const h = hasilSemua()[id];
    const n = s.langkah.length;
    let lulus = 0,
      gagal = 0,
      lewati = 0;
    for (let i = 0; i < n; i++) {
      const r = h?.langkah?.[i];
      if (r === "lulus") lulus++;
      else if (r === "gagal") gagal++;
      else if (r === "lewati") lewati++;
    }
    return { n, lulus, gagal, lewati, selesai: lulus + gagal + lewati };
  }

  function hapusHasil() {
    localStorage.removeItem(KUNCI_HASIL);
  }

  /** Penghitung pengiriman form di halaman ini (hanya di memori; muat ulang = 0). */
  let kirim = 0;
  function catatKirim() {
    kirim++;
    for (const e of document.querySelectorAll("[data-kirim]")) e.textContent = String(kirim);
    return kirim;
  }

  /** Varian halaman lewat ?v=: buang blok [data-varian] lain dari DOM (bukan disembunyikan) dan tandai tautannya. */
  function varian(bawaan) {
    const v = new URLSearchParams(location.search).get("v") || bawaan;
    const blok = Array.from(document.querySelectorAll("[data-varian]"));
    const ada = blok.some((b) => b.dataset.varian === v) ? v : bawaan;
    for (const b of blok) if (b.dataset.varian !== ada) b.remove();
    for (const a of document.querySelectorAll("[data-pilih-varian]")) {
      if (a.dataset.pilihVarian === ada) a.setAttribute("aria-current", "page");
    }
    return ada;
  }

  // ---------- TOTP (RFC 6238) untuk memeriksa kode dari Kalis ----------
  const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  function base32(teks) {
    const bersih = teks.toUpperCase().replace(/[\s-]/g, "").replace(/=+$/, "");
    let bit = 0, nilai = 0;
    const out = [];
    for (const c of bersih) {
      const i = B32.indexOf(c);
      if (i < 0) throw new Error("base32 tidak valid");
      nilai = (nilai << 5) | i;
      bit += 5;
      if (bit >= 8) {
        out.push((nilai >>> (bit - 8)) & 255);
        bit -= 8;
      }
    }
    return new Uint8Array(out);
  }
  /** Kode TOTP (SHA1, 6 digit, 30 detik bawaan) pada waktu tertentu. Butuh https atau localhost. */
  async function kodeTotp(rahasia, waktuMs, opsi) {
    const { digit = 6, periode = 30, algoritma = "SHA1" } = opsi || {};
    const kunci = await crypto.subtle.importKey("raw", base32(rahasia), { name: "HMAC", hash: algoritma.replace("SHA", "SHA-") }, false, ["sign"]);
    const ctr = Math.floor((waktuMs ?? Date.now()) / 1000 / periode);
    const buf = new ArrayBuffer(8);
    new DataView(buf).setUint32(4, ctr >>> 0);
    new DataView(buf).setUint32(0, Math.floor(ctr / 2 ** 32));
    const h = new Uint8Array(await crypto.subtle.sign("HMAC", kunci, buf));
    const o = h[h.length - 1] & 15;
    const bin = ((h[o] & 127) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3];
    return String(bin % 10 ** digit).padStart(digit, "0");
  }
  /**
   * Selisih periode tempat kode cocok (−jendela … +jendela; 0 = periode sekarang, −1 = periode
   * sebelumnya), atau null bila tidak cocok. Server sungguhan umumnya memakai jendela 1.
   */
  async function cocokTotp(rahasia, kode, jendela, opsi) {
    const j = jendela ?? 1;
    const digit = (opsi && opsi.digit) || 6;
    const periode = (opsi && opsi.periode) || 30;
    const bersih = String(kode || "").replace(/\s/g, "");
    if (!new RegExp("^\\d{" + digit + "}$").test(bersih)) return null;
    const kini = Date.now();
    // Periode sekarang dulu, lalu yang terdekat.
    const urut = [0];
    for (let d = 1; d <= j; d++) urut.push(-d, d);
    for (const d of urut) {
      if ((await kodeTotp(rahasia, kini + d * periode * 1000, opsi)) === bersih) return d;
    }
    return null;
  }
  /** Benar bila kode cocok pada jendela waktu sekarang ± jendela langkah (bawaan 1 = toleransi satu periode seperti server asli). */
  async function periksaTotp(rahasia, kode, jendela, opsi) {
    return (await cocokTotp(rahasia, kode, jendela, opsi)) !== null;
  }
  function sisaDetik(periode) {
    const p = periode || 30;
    return p - (Math.floor(Date.now() / 1000) % p);
  }
  const totp = { kode: kodeTotp, periksa: periksaTotp, cocok: cocokTotp, sisaDetik };

  globalThis.Uji = { server, berhasil, kepala, panel, statusKolom, laporan, ringkas, hapusHasil, diUtama, el, catatKirim, varian, totp };

  document.addEventListener("DOMContentLoaded", () => {
    if (window.top === window) kepala();
    for (const p of document.querySelectorAll("[data-panel]")) panel(p.getAttribute("data-panel"), p);
    const s = document.querySelector("[data-status]");
    if (s) statusKolom(s);
  });
})();
