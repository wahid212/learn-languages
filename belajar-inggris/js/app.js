/* Aplikasi Belajar Bahasa Inggris - statis, tanpa server.
   Progres tersimpan di localStorage browser; gunakan menu Data untuk backup. */
"use strict";

// ---------- Penyimpanan ----------
const LS_KEY = "bi_progres_v1";
const P_KOSONG = { hafal: { v: {}, kk: {}, g: {}, f: {} }, salah: { v: {}, kk: {}, g: {}, f: {} }, riwayat: [] };
let P = muat();
function muat() {
  try {
    const d = JSON.parse(localStorage.getItem(LS_KEY));
    if (d && typeof d === "object" && d.hafal && d.salah) {
      const dasar = JSON.parse(JSON.stringify(P_KOSONG));
      ["v","kk","g","f"].forEach(k => {
        Object.assign(dasar.hafal[k], d.hafal[k] || {});
        Object.assign(dasar.salah[k], d.salah[k] || {});
      });
      dasar.riwayat = d.riwayat || [];
      return dasar;
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(P_KOSONG));
}
function simpan() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(P)); } catch (e) {}
}

// ---------- Util ----------
function $(id) { return document.getElementById(id); }
function acak(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function ambilN(arr, n) { return acak(arr).slice(0, n); }
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// ---------- Audio (text-to-speech bahasa Inggris) ----------
let suaraEN = null;
function pilihSuaraEN() {
  if (!("speechSynthesis" in window)) return;
  const v = speechSynthesis.getVoices().filter(x => x.lang && x.lang.toLowerCase().startsWith("en"));
  suaraEN = v.find(x => /samantha|google us|en-us/i.test(x.name + x.lang)) || v[0] || null;
}
if ("speechSynthesis" in window) {
  pilihSuaraEN();
  speechSynthesis.onvoiceschanged = pilihSuaraEN;
}
function bunyiTeks(t) {
  if (!("speechSynthesis" in window)) { alert("Browser ini tidak mendukung audio."); return; }
  const u = new SpeechSynthesisUtterance(t);
  u.lang = "en-US";
  if (suaraEN) u.voice = suaraEN;
  u.rate = 0.9;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
function bunyiV(id) { const x = VOCAB_DATA.find(a => a.id === id); if (x) bunyiTeks(x.word + ". " + x.contoh); }
function bunyiKK(id) { const x = VERBS_DATA.find(a => a.id === id); if (x) bunyiTeks(x.base + ". " + x.past + ". " + x.part + ". " + x.contoh); }
function bunyiG(id) { const x = GRAMMAR_DATA.find(a => a.id === id); if (x) bunyiTeks(x.contoh); }
function bunyiF(id) { const x = PHRASES_DATA.find(a => a.id === id); if (x) bunyiTeks(x.frasa); }

// ---------- Navigasi ----------
const HALAMAN = ["beranda", "vocab", "verbs", "grammar", "frasa", "flashcard", "kuis", "dataku"];
function buka(nama) {
  HALAMAN.forEach(h => {
    $("sec-" + h).classList.toggle("tampil", h === nama);
    $("nav-" + h).classList.toggle("aktif", h === nama);
  });
  if (nama === "beranda") renderBeranda();
  if (nama === "vocab") renderVocab();
  if (nama === "verbs") renderVerbs();
  if (nama === "grammar") renderGrammar();
  if (nama === "frasa") renderFrasa();
}

// ---------- Beranda ----------
function renderBeranda() {
  $("st-vocab").textContent = Object.keys(P.hafal.v).length + " / " + VOCAB_DATA.length;
  $("st-verbs").textContent = Object.keys(P.hafal.kk).length + " / " + VERBS_DATA.length;
  $("st-grammar").textContent = Object.keys(P.hafal.g).length + " / " + GRAMMAR_DATA.length;
  $("st-frasa").textContent = Object.keys(P.hafal.f).length + " / " + PHRASES_DATA.length;
  const r = P.riwayat.slice(-5).reverse();
  $("st-riwayat").innerHTML = r.length
    ? r.map(x => "<div><b>" + esc(x.mode) + "</b> · " + esc(x.tanggal) + " · " + esc(x.skor) + "</div>").join("")
    : '<span class="sub">Belum ada. Coba menu Kuis!</span>';
}

// ---------- Daftar Vocab ----------
let temaTerisi = false;
function isiTema() {
  if (temaTerisi) return;
  temaTerisi = true;
  const t = [];
  VOCAB_DATA.forEach(v => { if (!t.includes(v.tema)) t.push(v.tema); });
  $("w-tema").innerHTML = '<option value="semua">Semua tema</option>' +
    t.map(x => '<option value="' + esc(x) + '">' + esc(x) + "</option>").join("");
}
function renderVocab() {
  isiTema();
  const cari = $("w-cari").value.trim().toLowerCase();
  const tema = $("w-tema").value;
  const fh = $("w-hafal").value;
  const rows = VOCAB_DATA.filter(v => {
    if (tema !== "semua" && v.tema !== tema) return false;
    const h = !!P.hafal.v[v.id];
    if (fh === "hafal" && !h) return false;
    if (fh === "belum" && h) return false;
    if (cari && !(v.word + v.arti + v.contoh + v.tema).toLowerCase().includes(cari)) return false;
    return true;
  });
  $("w-info").textContent = rows.length + " kata";
  $("w-tbody").innerHTML = rows.slice(0, 200).map(v =>
    "<tr><td>" + v.id + "</td><td><b>" + esc(v.word) + "</b> <button class='suara' onclick='bunyiV(" + v.id + ")'>🔊</button><div class='sub'>" + esc(v.jenis) + "</div></td>" +
    "<td>" + esc(v.arti) + "</td><td class='sub'>" + esc(v.contoh) + "</td><td class='sub'>" + esc(v.tema) + "</td>" +
    "<td><input type='checkbox' " + (P.hafal.v[v.id] ? "checked" : "") + " onchange='ubahHafal(\"v\"," + v.id + ",this.checked)'></td></tr>"
  ).join("");
}

// ---------- Daftar Verbs ----------
function renderVerbs() {
  const cari = $("x-cari").value.trim().toLowerCase();
  const fh = $("x-hafal").value;
  const rows = VERBS_DATA.filter(v => {
    const h = !!P.hafal.kk[v.id];
    if (fh === "hafal" && !h) return false;
    if (fh === "belum" && h) return false;
    if (cari && !(v.base + v.past + v.part + v.arti).toLowerCase().includes(cari)) return false;
    return true;
  });
  $("x-info").textContent = rows.length + " kata kerja";
  $("x-tbody").innerHTML = rows.map(v =>
    "<tr><td>" + v.id + "</td><td><b>" + esc(v.base) + "</b> <button class='suara' onclick='bunyiKK(" + v.id + ")'>🔊</button></td>" +
    "<td>" + esc(v.past) + "</td><td>" + esc(v.part) + "</td><td>" + esc(v.arti) + "</td><td class='sub'>" + esc(v.contoh) + "</td>" +
    "<td><input type='checkbox' " + (P.hafal.kk[v.id] ? "checked" : "") + " onchange='ubahHafal(\"kk\"," + v.id + ",this.checked)'></td></tr>"
  ).join("");
}

// ---------- Daftar Grammar ----------
function renderGrammar() {
  const cari = $("g-cari").value.trim().toLowerCase();
  const fh = $("g-hafal").value;
  const rows = GRAMMAR_DATA.filter(v => {
    const h = !!P.hafal.g[v.id];
    if (fh === "hafal" && !h) return false;
    if (fh === "belum" && h) return false;
    if (cari && !(v.pola + v.rumus + v.kapan + v.contoh + v.arti).toLowerCase().includes(cari)) return false;
    return true;
  });
  $("g-info").textContent = rows.length + " pola";
  $("g-tbody").innerHTML = rows.map(v =>
    "<tr><td>" + v.id + "</td><td><b>" + esc(v.pola) + "</b><div class='sub'>" + esc(v.rumus) + "</div></td>" +
    "<td>" + esc(v.kapan) + "</td><td>" + esc(v.contoh) + " <button class='suara' onclick='bunyiG(" + v.id + ")'>🔊</button><div class='sub'>" + esc(v.arti) + "</div></td>" +
    "<td><input type='checkbox' " + (P.hafal.g[v.id] ? "checked" : "") + " onchange='ubahHafal(\"g\"," + v.id + ",this.checked)'></td></tr>"
  ).join("");
}

// ---------- Daftar Frasa ----------
let situasiTerisi = false;
function isiSituasi() {
  if (situasiTerisi) return;
  situasiTerisi = true;
  const t = [];
  PHRASES_DATA.forEach(v => { if (!t.includes(v.situasi)) t.push(v.situasi); });
  $("f-situasi").innerHTML = '<option value="semua">Semua situasi</option>' +
    t.map(x => '<option value="' + esc(x) + '">' + esc(x) + "</option>").join("");
}
function renderFrasa() {
  isiSituasi();
  const cari = $("f-cari").value.trim().toLowerCase();
  const sit = $("f-situasi").value;
  const fh = $("f-hafal").value;
  const rows = PHRASES_DATA.filter(v => {
    if (sit !== "semua" && v.situasi !== sit) return false;
    const h = !!P.hafal.f[v.id];
    if (fh === "hafal" && !h) return false;
    if (fh === "belum" && h) return false;
    if (cari && !(v.frasa + v.arti + v.situasi).toLowerCase().includes(cari)) return false;
    return true;
  });
  $("f-info").textContent = rows.length + " frasa";
  $("f-tbody").innerHTML = rows.map(v =>
    "<tr><td>" + v.id + "</td><td><b>" + esc(v.frasa) + "</b> <button class='suara' onclick='bunyiF(" + v.id + ")'>🔊</button></td>" +
    "<td>" + esc(v.arti) + "</td><td class='sub'>" + esc(v.situasi) + "</td>" +
    "<td><input type='checkbox' " + (P.hafal.f[v.id] ? "checked" : "") + " onchange='ubahHafal(\"f\"," + v.id + ",this.checked)'></td></tr>"
  ).join("");
}

function ubahHafal(jenis, id, nilai) {
  if (nilai) P.hafal[jenis][id] = true; else delete P.hafal[jenis][id];
  simpan();
}

// ---------- Flashcard ----------
function deckInfo(nama) {
  if (nama === "vocab") return { data: VOCAB_DATA, k: "v" };
  if (nama === "verbs") return { data: VERBS_DATA, k: "kk" };
  if (nama === "grammar") return { data: GRAMMAR_DATA, k: "g" };
  return { data: PHRASES_DATA, k: "f" };
}
let fcAntrian = [], fcIndex = 0, fcBalik = false, fcBenar = 0, fcTotal = 0, fcDeckNama = "vocab";
function fcMulai() {
  fcDeckNama = $("fc-deck").value;
  const cakupan = $("fc-cakupan").value;
  const d = deckInfo(fcDeckNama);
  let pool = d.data;
  if (cakupan === "belum") pool = d.data.filter(x => !P.hafal[d.k][x.id]);
  if (cakupan === "salah") pool = d.data.filter(x => P.salah[d.k][x.id]);
  if (!pool.length) { alert("Tidak ada kartu pada cakupan ini."); return; }
  fcAntrian = acak(pool).slice(0, Math.min(pool.length, parseInt($("fc-jumlah").value, 10) || 20));
  fcIndex = 0; fcBalik = false; fcBenar = 0; fcTotal = fcAntrian.length;
  $("fc-setup").style.display = "none";
  $("fc-main").style.display = "block";
  fcRender();
}
function fcRender() {
  const item = fcAntrian[fcIndex];
  $("fc-prog").textContent = (fcIndex + 1) + " / " + fcTotal;
  let depan, belakang;
  if (fcDeckNama === "vocab") {
    depan = '<div class="fc-depan" style="font-size:2.2rem">' + esc(item.word) + "</div><div class='sub'>ketuk untuk membalik</div>";
    belakang = '<div class="fc-belakang"><div><b>' + esc(item.word) + "</b> (" + esc(item.jenis) + ")</div>" +
      "<div><b>Arti:</b> " + esc(item.arti) + "</div><div class='sub'>" + esc(item.contoh) + "</div></div>";
  } else if (fcDeckNama === "verbs") {
    depan = '<div class="fc-depan" style="font-size:2.2rem">' + esc(item.base) + "</div><div class='sub'>sebutkan past & participle lalu balik</div>";
    belakang = '<div class="fc-belakang"><div><b>' + esc(item.base) + " → " + esc(item.past) + " → " + esc(item.part) + "</b></div>" +
      "<div><b>Arti:</b> " + esc(item.arti) + "</div><div class='sub'>" + esc(item.contoh) + "</div></div>";
  } else if (fcDeckNama === "grammar") {
    depan = '<div class="fc-depan" style="font-size:1.6rem">' + esc(item.pola) + "</div><div class='sub'>sebutkan rumus & contoh lalu balik</div>";
    belakang = '<div class="fc-belakang"><div><b>' + esc(item.pola) + "</b></div><div><b>Rumus:</b> " + esc(item.rumus) + "</div>" +
      "<div><b>Dipakai:</b> " + esc(item.kapan) + "</div><div class='sub'>" + esc(item.contoh) + "<br>" + esc(item.arti) + "</div></div>";
  } else {
    depan = '<div class="fc-depan" style="font-size:1.5rem">' + esc(item.arti) + "</div><div class='sub'>ucapkan bahasa Inggrisnya lalu balik</div>";
    belakang = '<div class="fc-belakang"><div><b>' + esc(item.frasa) + "</b></div>" +
      "<div>" + esc(item.arti) + "</div><div class='sub'>" + esc(item.situasi) + " — tirukan 3x dengan suara keras!</div></div>";
  }
  if (fcBalik) belakang = belakang.replace("</div></div>", "</div><div style='margin-top:8px'><button class='suara' onclick='event.stopPropagation();fcBunyi()'>🔊 dengar & tirukan</button></div></div>");
  $("fc-kartu").innerHTML = fcBalik ? belakang : depan;
  $("fc-aksi").style.visibility = fcBalik ? "visible" : "hidden";
}
function fcBunyi() {
  const item = fcAntrian[fcIndex];
  if (!item) return;
  if (fcDeckNama === "vocab") bunyiTeks(item.word + ". " + item.contoh);
  else if (fcDeckNama === "verbs") bunyiTeks(item.base + ". " + item.past + ". " + item.part + ". " + item.contoh);
  else if (fcDeckNama === "grammar") bunyiTeks(item.contoh);
  else bunyiTeks(item.frasa);
}
function fcFlip() { fcBalik = !fcBalik; fcRender(); }
function fcJawab(benar) {
  const item = fcAntrian[fcIndex];
  const k = deckInfo(fcDeckNama).k;
  if (benar) {
    fcBenar++;
    if (P.salah[k][item.id]) { P.salah[k][item.id]--; if (P.salah[k][item.id] <= 0) delete P.salah[k][item.id]; }
  } else {
    P.salah[k][item.id] = (P.salah[k][item.id] || 0) + 1;
  }
  simpan();
  fcIndex++;
  fcBalik = false;
  if (fcIndex >= fcAntrian.length) {
    $("fc-kartu").innerHTML = "<div><div class='hasil-skor'>" + fcBenar + " / " + fcTotal + "</div><div>kartu dijawab benar</div></div>";
    $("fc-aksi").style.visibility = "hidden";
    $("fc-selesai").style.display = "inline-block";
    return;
  }
  fcRender();
}
function fcSelesai() {
  $("fc-setup").style.display = "block";
  $("fc-main").style.display = "none";
  $("fc-selesai").style.display = "none";
}

// ---------- Generator soal ----------
function opsiAcak(benar, kandidat, n) {
  const unik = [];
  for (const c of acak(kandidat)) {
    if (c !== benar && !unik.includes(c)) unik.push(c);
    if (unik.length >= n - 1) break;
  }
  return acak(unik.concat([benar]));
}
function soalVocab(v) {
  if (Math.random() < 0.5) {
    return { t: "Apa arti kata \u201C" + esc(v.word) + "\u201D?", opsi: opsiAcak(v.arti, VOCAB_DATA.map(x => x.arti), 4), benar: v.arti,
      info: v.word + " = " + v.arti + " | " + v.contoh, ref: ["v", v.id], seksi: "Vocabulary" };
  }
  return { t: "Kata Inggris untuk \u201C" + esc(v.arti) + "\u201D?", opsi: opsiAcak(v.word, VOCAB_DATA.filter(x => x.jenis === v.jenis).map(x => x.word), 4), benar: v.word,
    info: v.arti + " = " + v.word + " | " + v.contoh, ref: ["v", v.id], seksi: "Vocabulary" };
}
function soalVerb(v) {
  if (Math.random() < 0.5) {
    return { t: "Bentuk lampau (V2) dari \u201C" + esc(v.base) + "\u201D?", opsi: opsiAcak(v.past, VERBS_DATA.map(x => x.past), 4), benar: v.past,
      info: v.base + " → " + v.past + " → " + v.part, ref: ["kk", v.id], seksi: "Verbs" };
  }
  return { t: "Bentuk participle (V3) dari \u201C" + esc(v.base) + "\u201D?", opsi: opsiAcak(v.part, VERBS_DATA.map(x => x.part), 4), benar: v.part,
    info: v.base + " → " + v.past + " → " + v.part, ref: ["kk", v.id], seksi: "Verbs" };
}
function soalGrammar(v) {
  return { t: "Pola yang dipakai untuk \u201C" + esc(v.kapan) + "\u201D?", opsi: opsiAcak(v.pola, GRAMMAR_DATA.map(x => x.pola), 4), benar: v.pola,
    info: v.pola + " (" + v.rumus + ") — " + v.contoh, ref: ["g", v.id], seksi: "Grammar" };
}
function soalFrasa(v) {
  return { t: "Ungkapan Inggris untuk \u201C" + esc(v.arti) + "\u201D?", opsi: opsiAcak(v.frasa, PHRASES_DATA.map(x => x.frasa), 4), benar: v.frasa,
    info: v.frasa + " — " + v.situasi, ref: ["f", v.id], seksi: "Phrases" };
}

// ---------- Kuis ----------
let U = null;
function kuisMulai() {
  const soal = [];
  ambilN(VOCAB_DATA, 12).forEach(x => soal.push(soalVocab(x)));
  ambilN(VERBS_DATA, 6).forEach(x => soal.push(soalVerb(x)));
  ambilN(GRAMMAR_DATA, 6).forEach(x => soal.push(soalGrammar(x)));
  ambilN(PHRASES_DATA, 6).forEach(x => soal.push(soalFrasa(x)));
  U = { soal: soal, jawab: new Array(soal.length).fill(null), i: 0, sisaDetik: 20 * 60 };
  $("u-setup").style.display = "none";
  $("u-hasil").style.display = "none";
  $("u-main").style.display = "block";
  U.timer = setInterval(kuisDetik, 1000);
  kuisDetik(true);
  kuisRender();
}
function kuisDetik(tanpaKurang) {
  if (!tanpaKurang) U.sisaDetik--;
  const m = Math.floor(U.sisaDetik / 60), s = U.sisaDetik % 60;
  $("u-timer").textContent = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  $("u-timer").classList.toggle("hampir", U.sisaDetik <= 120);
  if (U.sisaDetik <= 0) kuisSelesai(true);
}
function kuisRender() {
  const q = U.soal[U.i];
  $("u-no").textContent = "Soal " + (U.i + 1) + " / " + U.soal.length + " · " + q.seksi;
  $("u-pertanyaan").innerHTML = "<span>" + q.t + "</span>";
  $("u-opsi").innerHTML = q.opsi.map((o, idx) =>
    "<button class='" + (U.jawab[U.i] === o ? "dipilih" : "") + "' onclick='kuisPilih(" + idx + ")'>" +
    "ABCD"[idx] + ". " + esc(o) + "</button>").join("");
  $("u-grid").innerHTML = U.soal.map((_, idx) =>
    "<button class='" + (U.jawab[idx] !== null ? "terjawab " : "") + (idx === U.i ? "kini" : "") + "' onclick='kuisKe(" + idx + ")'>" + (idx + 1) + "</button>").join("");
}
function kuisPilih(idx) { U.jawab[U.i] = U.soal[U.i].opsi[idx]; if (U.i < U.soal.length - 1) U.i++; kuisRender(); }
function kuisKe(idx) { U.i = idx; kuisRender(); }
function kuisMundur() { if (U.i > 0) { U.i--; kuisRender(); } }
function kuisMaju() { if (U.i < U.soal.length - 1) { U.i++; kuisRender(); } }
function kuisSelesai(otomatis) {
  const kosong = U.jawab.filter(j => j === null).length;
  if (!otomatis && kosong > 0 && !confirm("Masih ada " + kosong + " soal belum dijawab. Kumpulkan sekarang?")) return;
  clearInterval(U.timer);
  let benar = 0; const salahList = [];
  U.soal.forEach((q, idx) => {
    if (U.jawab[idx] === q.benar) benar++;
    else {
      salahList.push({ q: q, dijawab: U.jawab[idx] });
      P.salah[q.ref[0]][q.ref[1]] = (P.salah[q.ref[0]][q.ref[1]] || 0) + 1;
    }
  });
  const persen = Math.round(benar / U.soal.length * 100);
  const skorTeks = benar + " / " + U.soal.length + " (" + persen + "%)";
  P.riwayat.push({ tanggal: new Date().toLocaleDateString("id-ID"), mode: "Kuis Campuran", skor: skorTeks });
  if (P.riwayat.length > 50) P.riwayat = P.riwayat.slice(-50);
  simpan();
  $("u-main").style.display = "none";
  $("u-hasil").style.display = "block";
  $("u-skor").textContent = skorTeks;
  $("u-status").innerHTML = persen >= 80 ? "<span class='lulus'>Bagus! Pertahankan 💪</span>" : "<span class='gagal'>Ulangi yang salah lewat Flashcard</span>";
  $("u-salah").innerHTML = salahList.length
    ? "<h3>Perlu diulang (" + salahList.length + ")</h3>" + salahList.map(s =>
        "<div class='salah-item'>" + s.q.t + "<br>Jawabanmu: " + esc(s.dijawab === null ? "(kosong)" : s.dijawab) +
        " · <span class='benar-teks'>Benar: " + esc(s.q.benar) + "</span><div class='sub'>" + esc(s.q.info) + "</div></div>").join("")
    : "<p class='benar-teks'>Sempurna! 🎉</p>";
}
function kuisBatal() {
  if (!confirm("Keluar dari kuis? Jawaban tidak disimpan.")) return;
  clearInterval(U.timer);
  $("u-main").style.display = "none";
  $("u-setup").style.display = "block";
}
function kuisUlang() {
  $("u-hasil").style.display = "none";
  $("u-setup").style.display = "block";
}

// ---------- Data / backup ----------
function ekspor() {
  const blob = new Blob([JSON.stringify(P, null, 1)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "progres-belajar-inggris-" + new Date().toISOString().slice(0, 10) + ".json";
  a.click();
  URL.revokeObjectURL(a.href);
}
function impor(input) {
  const f = input.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!d || typeof d !== "object" || !d.hafal) throw 0;
      localStorage.setItem(LS_KEY, JSON.stringify(d));
      P = muat();
      simpan();
      alert("Progres berhasil diimpor!");
      buka("beranda");
    } catch (e) { alert("File tidak valid."); }
  };
  r.readAsText(f);
  input.value = "";
}
function resetProgres() {
  if (!confirm("Hapus SEMUA progres? Tidak bisa dibatalkan.")) return;
  P = JSON.parse(JSON.stringify(P_KOSONG));
  simpan();
  buka("beranda");
}

// ---------- Mulai ----------
document.addEventListener("DOMContentLoaded", () => buka("beranda"));
