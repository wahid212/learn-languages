/* Aplikasi Belajar Jepang N5-N4 - statis, tanpa server.
   Progres tersimpan di localStorage browser; gunakan menu Data untuk backup. */
"use strict";

// ---------- Penyimpanan ----------
const LS_KEY = "bj_progres_v1";
const P_KOSONG = { kanjiHafal: {}, kotobaHafal: {}, bunpouHafal: {}, salahK: {}, salahV: {}, salahB: {}, riwayat: [] };
let P = muat();
function muat() {
  try {
    const d = JSON.parse(localStorage.getItem(LS_KEY));
    if (d && typeof d === "object") return Object.assign(JSON.parse(JSON.stringify(P_KOSONG)), d);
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
function pillLevel(lv) {
  const cls = lv === "N5" ? "n5" : lv === "N3" ? "n3" : "n4";
  return '<span class="pill ' + cls + '">' + esc(lv === "KAIGO" ? "Kaigo" : lv) + "</span>";
}

// ---------- Audio (text-to-speech bahasa Jepang) ----------
let suaraJP = null;
function pilihSuaraJP() {
  if (!("speechSynthesis" in window)) return;
  const v = speechSynthesis.getVoices().filter(x => x.lang && x.lang.toLowerCase().startsWith("ja"));
  suaraJP = v.find(x => /kyoko|google/i.test(x.name)) || v[0] || null;
}
if ("speechSynthesis" in window) {
  pilihSuaraJP();
  speechSynthesis.onvoiceschanged = pilihSuaraJP;
}
function bunyiTeks(t) {
  if (!("speechSynthesis" in window)) { alert("Browser ini tidak mendukung audio. Coba Safari atau Chrome."); return; }
  const u = new SpeechSynthesisUtterance(t);
  u.lang = "ja-JP";
  if (suaraJP) u.voice = suaraJP;
  u.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
function bunyiK(id) { const k = KANJI_DATA.find(x => x.id === id); if (k) bunyiTeks(k.contoh); }
function bunyiV(id) { const v = KOTOBA_DATA.find(x => x.id === id); if (v) bunyiTeks(v.kata + (v.contoh ? "。" + v.contoh : "")); }
function bunyiB(id) { const b = BUNPOU_DATA.find(x => x.id === id); if (b) bunyiTeks(b.contoh); }
function fcBunyi() {
  const item = fcAntrian[fcIndex];
  if (!item) return;
  if (fcDeckNama === "kanji") bunyiTeks(item.contoh);
  else if (fcDeckNama === "bunpou") bunyiTeks(item.contoh);
  else bunyiTeks(item.kata + (item.contoh ? "。" + item.contoh : ""));
}

// Kotoba utama (untuk soal ujian): tanpa kaigo
const KOTOBA_UTAMA = KOTOBA_DATA.filter(v => v.level === "N5" || v.level === "N4");
const KOTOBA_BELAJAR = KOTOBA_DATA.filter(v => v.level === "N5" || v.level === "N4" || v.level === "N3");
const KANJI_UJIAN = KANJI_DATA.filter(k => k.level !== "N3");
const BUNPOU_UJIAN = BUNPOU_DATA.filter(b => b.level !== "N3");
const KOTOBA_KAIGO = KOTOBA_DATA.filter(v => v.level === "KAIGO");

// ---------- Navigasi ----------
const HALAMAN = ["beranda", "kanji", "kotoba", "bunpou", "konjugasi", "flashcard", "ujian", "dataku"];
function buka(nama) {
  HALAMAN.forEach(h => {
    $("sec-" + h).classList.toggle("tampil", h === nama);
    $("nav-" + h).classList.toggle("aktif", h === nama);
  });
  if (nama === "beranda") renderBeranda();
  if (nama === "kanji") renderKanji();
  if (nama === "kotoba") renderKotoba();
  if (nama === "bunpou") renderBunpou();
  if (nama === "konjugasi") renderKonjugasi();
}

// ---------- Beranda ----------
function renderBeranda() {
  $("st-kanji").textContent = Object.keys(P.kanjiHafal).length + " / " + KANJI_DATA.length;
  $("st-kotoba").textContent = Object.keys(P.kotobaHafal).length + " / " + KOTOBA_DATA.length;
  $("st-bunpou").textContent = Object.keys(P.bunpouHafal).length + " / " + BUNPOU_DATA.length;
  const sk = Object.keys(P.salahK).length + Object.keys(P.salahV).length + Object.keys(P.salahB).length;
  $("st-salah").textContent = sk;
  const r = P.riwayat.slice(-5).reverse();
  $("st-riwayat").innerHTML = r.length
    ? r.map(x => "<div><b>" + esc(x.mode) + "</b> · " + esc(x.tanggal) + " · " + esc(x.skor) + "</div>").join("")
    : '<span class="sub">Belum ada. Coba menu Simulasi Ujian!</span>';
}

// ---------- Daftar Kanji ----------
function renderKanji() {
  const cari = $("k-cari").value.trim().toLowerCase();
  const lv = $("k-level").value;
  const fh = $("k-hafal").value;
  const rows = KANJI_DATA.filter(k => {
    if (lv !== "semua" && k.level !== lv) return false;
    const hafal = !!P.kanjiHafal[k.id];
    if (fh === "hafal" && !hafal) return false;
    if (fh === "belum" && hafal) return false;
    if (cari && !(k.kanji + k.on + k.kun + k.arti + k.contoh + k.baca + k.artiContoh).toLowerCase().includes(cari)) return false;
    return true;
  });
  $("k-info").textContent = rows.length + " kanji";
  $("k-tbody").innerHTML = rows.map(k =>
    "<tr><td>" + k.id + "</td><td class='jp-besar'>" + esc(k.kanji) + "</td><td>" + pillLevel(k.level) +
    "</td><td>" + esc(k.on) + "<div class='sub'>" + esc(k.kun) + "</div></td><td>" + esc(k.arti) +
    "</td><td>" + esc(k.contoh) + " <button class='suara' onclick='bunyiK(" + k.id + ")'>🔊</button><div class='sub'>" + esc(k.baca) + " — " + esc(k.artiContoh) + "</div><div><span class='rom' onclick='toggleRomajiK(this," + k.id + ")'>🔤 romaji</span></div></td>" +
    "<td><input type='checkbox' " + (P.kanjiHafal[k.id] ? "checked" : "") + " onchange='ubahHafal(\"k\"," + k.id + ",this.checked)'></td></tr>"
  ).join("");
}

// ---------- Daftar Kotoba ----------
let temaTerisi = false;
function isiTema() {
  if (temaTerisi) return;
  temaTerisi = true;
  const temas = [];
  KOTOBA_DATA.forEach(v => { if (!temas.includes(v.tema)) temas.push(v.tema); });
  $("v-tema").innerHTML = '<option value="semua">Semua tema</option>' +
    temas.map(t => '<option value="' + esc(t) + '">' + esc(t) + "</option>").join("");
}
function romFlip(el, teks) {
  if (!teks) return;
  if (el.dataset.on === "1") {
    el.dataset.on = "";
    el.textContent = "🔤 romaji";
  } else {
    el.dataset.on = "1";
    el.textContent = teks;
  }
}
function toggleRomaji(el, id) { const v = KOTOBA_DATA.find(x => x.id === id); romFlip(el, v && v.romaji); }
function toggleRomajiK(el, id) { const v = KANJI_DATA.find(x => x.id === id); romFlip(el, v && v.romaji); }
function toggleRomajiB(el, id) { const v = BUNPOU_DATA.find(x => x.id === id); romFlip(el, v && v.romaji); }
function toggleRomajiJ(el, i) {
  const on = el.dataset.on === "1";
  el.dataset.on = on ? "" : "1";
  el.textContent = on ? "🔤 romaji" : "✕ tutup";
  document.querySelectorAll(".rj" + i).forEach(s => { s.style.display = on ? "none" : "block"; });
}
function renderKotoba() {
  isiTema();
  const cari = $("v-cari").value.trim().toLowerCase();
  const lv = $("v-level").value;
  const tema = $("v-tema").value;
  const fh = $("v-hafal").value;
  const rows = KOTOBA_DATA.filter(v => {
    if (lv !== "semua" && v.level !== lv) return false;
    if (tema !== "semua" && v.tema !== tema) return false;
    const hafal = !!P.kotobaHafal[v.id];
    if (fh === "hafal" && !hafal) return false;
    if (fh === "belum" && hafal) return false;
    if (cari && !(v.kata + v.baca + v.arti + v.tema + v.contoh).toLowerCase().includes(cari)) return false;
    return true;
  });
  $("v-info").textContent = rows.length + " kata";
  $("v-tbody").innerHTML = rows.slice(0, 200).map(v =>
    "<tr><td>" + v.id + "</td><td><b style='font-size:1.1rem'>" + esc(v.kata) + "</b> <button class='suara' onclick='bunyiV(" + v.id + ")'>🔊</button>" +
    (v.contoh ? "<div class='sub'>" + esc(v.contoh) + "</div>" : "") +
    "</td><td>" + esc(v.baca) + (v.romaji ? "<div><span class='rom' onclick='toggleRomaji(this," + v.id + ")'>🔤 romaji</span></div>" : "") + "</td><td>" + esc(v.arti) + "</td><td class='sub'>" + esc(v.tema) + "</td><td>" + pillLevel(v.level) +
    "</td><td><input type='checkbox' " + (P.kotobaHafal[v.id] ? "checked" : "") + " onchange='ubahHafal(\"v\"," + v.id + ",this.checked)'></td></tr>"
  ).join("");
}

// ---------- Daftar Bunpou ----------
function renderBunpou() {
  const cari = $("b-cari").value.trim().toLowerCase();
  const lv = $("b-level").value;
  const fh = $("b-hafal").value;
  const rows = BUNPOU_DATA.filter(b => {
    if (lv !== "semua" && b.level !== lv) return false;
    const hafal = !!P.bunpouHafal[b.id];
    if (fh === "hafal" && !hafal) return false;
    if (fh === "belum" && hafal) return false;
    if (cari && !(b.pola + b.bentuk + b.arti + b.contoh + b.baca + b.artiContoh).toLowerCase().includes(cari)) return false;
    return true;
  });
  $("b-info").textContent = rows.length + " pola";
  $("b-tbody").innerHTML = rows.map(b =>
    "<tr><td>" + b.id + "</td><td><b>" + esc(b.pola) + "</b><div class='sub'>" + esc(b.bentuk) + "</div></td><td>" + pillLevel(b.level) +
    "</td><td>" + esc(b.arti) + "</td><td>" + esc(b.contoh) + " <button class='suara' onclick='bunyiB(" + b.id + ")'>🔊</button><div class='sub'>" + esc(b.baca) + "<br>" + esc(b.artiContoh) + "</div><div><span class='rom' onclick='toggleRomajiB(this," + b.id + ")'>🔤 romaji</span></div></td>" +
    "<td><input type='checkbox' " + (P.bunpouHafal[b.id] ? "checked" : "") + " onchange='ubahHafal(\"b\"," + b.id + ",this.checked)'></td></tr>"
  ).join("");
}

function ubahHafal(jenis, id, nilai) {
  const peta = jenis === "k" ? P.kanjiHafal : jenis === "v" ? P.kotobaHafal : P.bunpouHafal;
  if (nilai) peta[id] = true; else delete peta[id];
  simpan();
}

// ---------- Konjugasi ----------
function renderKonjugasi() {
  $("j-tbody").innerHTML = KONJUGASI_DATA.map((j, i) =>
    "<tr><td><b>" + esc(j.bentuk) + "</b><div><span class='rom' onclick='toggleRomajiJ(this," + i + ")'>🔤 romaji</span></div></td><td>" + esc(j.fungsi) + "</td><td>" + esc(j.g1) +
    "<div class='sub rj" + i + "' style='display:none'>" + esc(j.r1) + "</div></td><td>" + esc(j.g2) + "<div class='sub rj" + i + "' style='display:none'>" + esc(j.r2) + "</div></td><td>" + esc(j.g3) + "<div class='sub rj" + i + "' style='display:none'>" + esc(j.r3) + "</div></td><td class='sub'>" + esc(j.aturan) + "</td></tr>"
  ).join("");
}

// ---------- Flashcard ----------
function deckInfo(nama) {
  if (nama === "kanji") return { data: KANJI_DATA, hafal: P.kanjiHafal, salah: P.salahK };
  if (nama === "kotoba") return { data: KOTOBA_BELAJAR, hafal: P.kotobaHafal, salah: P.salahV };
  if (nama === "kaigo") return { data: KOTOBA_KAIGO, hafal: P.kotobaHafal, salah: P.salahV };
  return { data: BUNPOU_DATA, hafal: P.bunpouHafal, salah: P.salahB };
}
let fcAntrian = [], fcIndex = 0, fcBalik = false, fcBenar = 0, fcTotal = 0, fcDeckNama = "kanji";
function fcMulai() {
  fcDeckNama = $("fc-deck").value;
  const cakupan = $("fc-cakupan").value;
  const d = deckInfo(fcDeckNama);
  let pool = d.data;
  if (cakupan === "belum") pool = d.data.filter(x => !d.hafal[x.id]);
  if (cakupan === "salah") pool = d.data.filter(x => d.salah[x.id]);
  if (!pool.length) { alert("Tidak ada kartu pada cakupan ini. Pilih cakupan lain."); return; }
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
  if (fcDeckNama === "kanji") {
    depan = '<div class="fc-depan">' + esc(item.kanji) + "</div><div class='sub'>ketuk untuk membalik</div>";
    belakang = '<div class="fc-belakang">' +
      "<div class='jp-besar'>" + esc(item.kanji) + "</div>" +
      "<div><b>On:</b> " + esc(item.on) + " · <b>Kun:</b> " + esc(item.kun) + "</div>" +
      "<div><b>Arti:</b> " + esc(item.arti) + "</div>" +
      "<div class='sub'>" + esc(item.contoh) + " (" + esc(item.baca) + (item.romaji ? " · " + esc(item.romaji) : "") + ") — " + esc(item.artiContoh) + "</div></div>";
  } else if (fcDeckNama === "kotoba" || fcDeckNama === "kaigo") {
    depan = '<div class="fc-depan" style="font-size:2.2rem">' + esc(item.kata) + "</div><div class='sub'>ketuk untuk membalik</div>";
    belakang = '<div class="fc-belakang">' +
      "<div class='jp-besar' style='font-size:1.4rem'>" + esc(item.kata) + "</div>" +
      "<div><b>Baca:</b> " + esc(item.baca) + (item.romaji ? " <span class='sub'>(" + esc(item.romaji) + ")</span>" : "") + "</div>" +
      "<div><b>Arti:</b> " + esc(item.arti) + "</div>" +
      (item.contoh ? "<div class='sub'>" + esc(item.contoh) + "</div>" : "") +
      "<div class='sub'>" + esc(item.tema) + "</div></div>";
  } else {
    depan = '<div class="fc-depan" style="font-size:1.8rem">' + esc(item.pola) + "</div><div class='sub'>ketuk untuk membalik</div>";
    belakang = '<div class="fc-belakang">' +
      "<div><b>" + esc(item.pola) + "</b></div>" +
      "<div><b>Arti:</b> " + esc(item.arti) + "</div>" +
      "<div><b>Bentuk:</b> " + esc(item.bentuk) + "</div>" +
      "<div class='sub'>" + esc(item.contoh) + "<br>" + esc(item.baca) + (item.romaji ? " · " + esc(item.romaji) : "") + "<br>" + esc(item.artiContoh) + "</div></div>";
  }
  if (fcBalik) belakang = belakang.replace("</div></div>", "</div><div style='margin-top:8px'><button class='suara' onclick='event.stopPropagation();fcBunyi()'>🔊 dengar</button></div></div>");
  $("fc-kartu").innerHTML = fcBalik ? belakang : depan;
  $("fc-aksi").style.visibility = fcBalik ? "visible" : "hidden";
}
function fcFlip() { fcBalik = !fcBalik; fcRender(); }
function fcJawab(benar) {
  const item = fcAntrian[fcIndex];
  const salah = deckInfo(fcDeckNama).salah;
  if (benar) {
    fcBenar++;
    if (salah[item.id]) { salah[item.id]--; if (salah[item.id] <= 0) delete salah[item.id]; }
  } else {
    salah[item.id] = (salah[item.id] || 0) + 1;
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
function polaInti(p) {
  let s = p.split("/")[0].split("・")[0].trim();
  s = s.replace(/（[^）]*）|\([^)]*\)/g, "").trim();
  if (!s.startsWith("〜")) return null;
  s = s.slice(1).trim();
  if (!s || s.includes("〜") || /[A-Za-z]/.test(s) || s.length < 2) return null;
  return s;
}
function buatSoalKanji(k, pool) {
  const jenis = Math.floor(Math.random() * 3);
  if (jenis === 0) {
    return { t: "Bagaimana cara baca kata 「" + k.contoh + "」?", jp: true,
      opsi: opsiAcak(k.baca, pool.map(x => x.baca), 4), benar: k.baca,
      info: k.contoh + " (" + k.baca + ") = " + k.artiContoh, ref: { j: "k", id: k.id }, seksi: "Kanji" };
  }
  if (jenis === 1) {
    return { t: "Apa arti kanji 「" + k.kanji + "」?", jp: true,
      opsi: opsiAcak(k.arti, pool.map(x => x.arti), 4), benar: k.arti,
      info: k.kanji + " = " + k.arti + " (on: " + k.on + ")", ref: { j: "k", id: k.id }, seksi: "Kanji" };
  }
  return { t: "Mana tulisan yang benar untuk 「" + k.baca + "」 (" + k.artiContoh + ")?", jp: true,
    opsi: opsiAcak(k.contoh, pool.map(x => x.contoh), 4), benar: k.contoh,
    info: k.baca + " = " + k.contoh, ref: { j: "k", id: k.id }, seksi: "Kanji" };
}
function buatSoalKotoba(v, pool) {
  const bisaBaca = v.baca !== v.kata;
  const jenis = Math.floor(Math.random() * (bisaBaca ? 3 : 2));
  if (jenis === 0) {
    return { t: "Apa arti kata 「" + v.kata + "」?", jp: true,
      opsi: opsiAcak(v.arti, pool.map(x => x.arti), 4), benar: v.arti,
      info: v.kata + " (" + v.baca + ") = " + v.arti, ref: { j: "v", id: v.id }, seksi: "Goi" };
  }
  if (jenis === 1) {
    return { t: "Kata bahasa Jepang untuk \u201C" + v.arti + "\u201D adalah?", jp: false,
      opsi: opsiAcak(v.kata, pool.map(x => x.kata), 4), benar: v.kata,
      info: v.arti + " = " + v.kata + " (" + v.baca + ")", ref: { j: "v", id: v.id }, seksi: "Goi" };
  }
  const kandidat = pool.filter(x => x.baca !== x.kata).map(x => x.baca);
  return { t: "Bagaimana cara baca 「" + v.kata + "」?", jp: true,
    opsi: opsiAcak(v.baca, kandidat, 4), benar: v.baca,
    info: v.kata + " = " + v.baca + " (" + v.arti + ")", ref: { j: "v", id: v.id }, seksi: "Goi" };
}
function buatSoalBunpou(b, pool) {
  const inti = polaInti(b.pola);
  if (inti && b.contoh.includes(inti)) {
    const kandidat = pool.map(x => polaInti(x.pola)).filter(x => x && x !== inti && !b.contoh.includes(x));
    if (kandidat.length >= 3) {
      return { t: "Lengkapi: " + esc(b.contoh.replace(inti, "（　＿＿＿　）")) + "<div class='sub'>" + esc(b.artiContoh) + "</div>", jp: true,
        opsi: opsiAcak(inti, kandidat, 4), benar: inti,
        info: b.contoh + " (" + b.baca + ")", ref: { j: "b", id: b.id }, seksi: "Bunpou" };
    }
  }
  return { t: "Pola tata bahasa untuk \u201C" + esc(b.arti) + "\u201D adalah?", jp: false,
    opsi: opsiAcak(b.pola, pool.map(x => x.pola), 4), benar: b.pola,
    info: b.pola + " — contoh: " + b.contoh, ref: { j: "b", id: b.id }, seksi: "Bunpou" };
}

// ---------- Simulasi ujian ----------
let U = null;
function ujianMulai(mode) {
  let nK, nV, nB, menit;
  if (mode === "JFT") { nK = 12; nV = 16; nB = 12; menit = 40; }
  else { nK = 10; nV = 10; nB = 10; menit = 30; }
  const soal = [];
  ambilN(KANJI_UJIAN, nK).forEach(k => soal.push(buatSoalKanji(k, KANJI_UJIAN)));
  ambilN(KOTOBA_UTAMA, nV).forEach(v => soal.push(buatSoalKotoba(v, KOTOBA_UTAMA)));
  ambilN(BUNPOU_UJIAN, nB).forEach(b => soal.push(buatSoalBunpou(b, BUNPOU_UJIAN)));
  U = { soal: soal, jawab: new Array(soal.length).fill(null), i: 0, sisaDetik: menit * 60, mode: mode };
  $("u-setup").style.display = "none";
  $("u-hasil").style.display = "none";
  $("u-main").style.display = "block";
  U.timer = setInterval(ujianDetik, 1000);
  ujianDetik(true);
  ujianRender();
}
function ujianDetik(tanpaKurang) {
  if (!tanpaKurang) U.sisaDetik--;
  const m = Math.floor(U.sisaDetik / 60), s = U.sisaDetik % 60;
  $("u-timer").textContent = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  $("u-timer").classList.toggle("hampir", U.sisaDetik <= 120);
  if (U.sisaDetik <= 0) { ujianSelesai(true); }
}
function ujianRender() {
  const q = U.soal[U.i];
  $("u-no").textContent = "Soal " + (U.i + 1) + " / " + U.soal.length + " · " + q.seksi;
  $("u-pertanyaan").innerHTML = (q.jp ? "<span class='jp'>" : "<span>") + q.t + "</span>";
  $("u-opsi").innerHTML = q.opsi.map((o, idx) =>
    "<button class='" + (U.jawab[U.i] === o ? "dipilih" : "") + "' onclick='ujianPilih(" + idx + ")'>" +
    "ABCD"[idx] + ". " + esc(o) + "</button>").join("");
  $("u-grid").innerHTML = U.soal.map((_, idx) =>
    "<button class='" + (U.jawab[idx] !== null ? "terjawab " : "") + (idx === U.i ? "kini" : "") + "' onclick='ujianKe(" + idx + ")'>" + (idx + 1) + "</button>").join("");
}
function ujianPilih(idx) { U.jawab[U.i] = U.soal[U.i].opsi[idx]; if (U.i < U.soal.length - 1) U.i++; ujianRender(); }
function ujianKe(idx) { U.i = idx; ujianRender(); }
function ujianMundur() { if (U.i > 0) { U.i--; ujianRender(); } }
function ujianMaju() { if (U.i < U.soal.length - 1) { U.i++; ujianRender(); } }
function ujianSelesai(otomatis) {
  const kosong = U.jawab.filter(j => j === null).length;
  if (!otomatis && kosong > 0 && !confirm("Masih ada " + kosong + " soal belum dijawab. Kumpulkan sekarang?")) return;
  clearInterval(U.timer);
  let benar = 0; const salahList = [];
  U.soal.forEach((q, idx) => {
    if (U.jawab[idx] === q.benar) benar++;
    else {
      salahList.push({ q: q, dijawab: U.jawab[idx] });
      const peta = q.ref.j === "k" ? P.salahK : q.ref.j === "v" ? P.salahV : P.salahB;
      peta[q.ref.id] = (peta[q.ref.id] || 0) + 1;
    }
  });
  const total = U.soal.length;
  let skorTeks, lulus;
  if (U.mode === "JFT") {
    const skor = Math.round(benar / total * 250);
    lulus = skor >= 200;
    skorTeks = skor + " / 250";
  } else {
    const persen = Math.round(benar / total * 100);
    lulus = persen >= 60;
    skorTeks = benar + " / " + total + " (" + persen + "%)";
  }
  P.riwayat.push({ tanggal: new Date().toLocaleDateString("id-ID"), mode: U.mode === "JFT" ? "JFT-Basic" : "JLPT N4", skor: skorTeks });
  if (P.riwayat.length > 50) P.riwayat = P.riwayat.slice(-50);
  simpan();
  $("u-main").style.display = "none";
  $("u-hasil").style.display = "block";
  $("u-skor").textContent = skorTeks;
  $("u-status").innerHTML = lulus
    ? "<span class='lulus'>LULUS (perkiraan) 🎉</span>"
    : "<span class='gagal'>BELUM LULUS (perkiraan)</span>";
  $("u-catatan").textContent = U.mode === "JFT"
    ? "Perkiraan kasar: JFT-Basic asli memakai 4 seksi (termasuk mendengarkan) dengan skor 0-250 dan ambang lulus 200."
    : "Perkiraan kasar: JLPT asli memakai skor berskala dengan ambang per seksi; 60% dipakai sebagai patokan latihan.";
  $("u-salah").innerHTML = salahList.length
    ? "<h3>Perlu diulang (" + salahList.length + ")</h3>" + salahList.map(s =>
        "<div class='salah-item'>" + s.q.t + "<br>Jawabanmu: " + esc(s.dijawab === null ? "(kosong)" : s.dijawab) +
        " · <span class='benar-teks'>Benar: " + esc(s.q.benar) + "</span><div class='sub'>" + esc(s.q.info) + "</div></div>").join("")
    : "<p class='benar-teks'>Sempurna! Semua jawaban benar. 🎉</p>";
}
function ujianBatal() {
  if (!confirm("Keluar dari simulasi? Jawaban tidak disimpan.")) return;
  clearInterval(U.timer);
  $("u-main").style.display = "none";
  $("u-setup").style.display = "block";
}
function ujianUlang() {
  $("u-hasil").style.display = "none";
  $("u-setup").style.display = "block";
}

// ---------- Data / backup ----------
function ekspor() {
  const blob = new Blob([JSON.stringify(P, null, 1)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "progres-belajar-jepang-" + new Date().toISOString().slice(0, 10) + ".json";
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
      if (!d || typeof d !== "object" || !("kanjiHafal" in d)) throw 0;
      P = Object.assign(JSON.parse(JSON.stringify(P_KOSONG)), d);
      simpan();
      alert("Progres berhasil diimpor!");
      buka("beranda");
    } catch (e) { alert("File tidak valid."); }
  };
  r.readAsText(f);
  input.value = "";
}
function resetProgres() {
  if (!confirm("Hapus SEMUA progres (hafalan, riwayat ujian)? Tidak bisa dibatalkan.")) return;
  P = JSON.parse(JSON.stringify(P_KOSONG));
  simpan();
  buka("beranda");
}

// ---------- Mulai ----------
document.addEventListener("DOMContentLoaded", () => buka("beranda"));
