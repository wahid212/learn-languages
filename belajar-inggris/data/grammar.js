// Data gudang bahasa Inggris - boleh diedit manual
const GRAMMAR_DATA = [
 {
  "id": 1,
  "pola": "Simple Present",
  "rumus": "S + V1(s/es)",
  "kapan": "kebiasaan; fakta; jadwal",
  "contoh": "She works at a hospital.",
  "arti": "Dia bekerja di rumah sakit."
 },
 {
  "id": 2,
  "pola": "Present Continuous",
  "rumus": "S + am/is/are + V-ing",
  "kapan": "sedang berlangsung sekarang",
  "contoh": "I am studying English now.",
  "arti": "Saya sedang belajar bahasa Inggris."
 },
 {
  "id": 3,
  "pola": "Simple Past",
  "rumus": "S + V2",
  "kapan": "kejadian selesai di masa lalu",
  "contoh": "I visited Bali last year.",
  "arti": "Saya mengunjungi Bali tahun lalu."
 },
 {
  "id": 4,
  "pola": "Past Continuous",
  "rumus": "S + was/were + V-ing",
  "kapan": "sedang berlangsung di masa lalu",
  "contoh": "I was sleeping when you called.",
  "arti": "Saya sedang tidur saat kamu menelepon."
 },
 {
  "id": 5,
  "pola": "Present Perfect",
  "rumus": "S + have/has + V3",
  "kapan": "sudah terjadi & masih relevan; pengalaman",
  "contoh": "I have finished the report.",
  "arti": "Saya sudah menyelesaikan laporan."
 },
 {
  "id": 6,
  "pola": "Present Perfect Continuous",
  "rumus": "S + have/has been + V-ing",
  "kapan": "berlangsung sejak dulu sampai sekarang",
  "contoh": "I have been working here for two years.",
  "arti": "Saya sudah bekerja di sini selama dua tahun."
 },
 {
  "id": 7,
  "pola": "Past Perfect",
  "rumus": "S + had + V3",
  "kapan": "terjadi sebelum kejadian lampau lain",
  "contoh": "The train had left when I arrived.",
  "arti": "Kereta sudah berangkat saat saya tiba."
 },
 {
  "id": 8,
  "pola": "Simple Future (will)",
  "rumus": "S + will + V1",
  "kapan": "keputusan spontan; prediksi",
  "contoh": "I will call you tonight.",
  "arti": "Saya akan meneleponmu nanti malam."
 },
 {
  "id": 9,
  "pola": "Future (going to)",
  "rumus": "S + am/is/are going to + V1",
  "kapan": "rencana yang sudah diniatkan",
  "contoh": "I am going to take the TOEIC test.",
  "arti": "Saya berencana ikut tes TOEIC."
 },
 {
  "id": 10,
  "pola": "Future Continuous",
  "rumus": "S + will be + V-ing",
  "kapan": "sedang berlangsung di masa depan",
  "contoh": "I will be working at nine tomorrow.",
  "arti": "Besok jam 9 saya sedang bekerja."
 },
 {
  "id": 11,
  "pola": "Past Future (would)",
  "rumus": "S + would + V1",
  "kapan": "rencana/dugaan dari sudut masa lalu",
  "contoh": "He said he would come.",
  "arti": "Dia bilang dia akan datang."
 },
 {
  "id": 12,
  "pola": "can / could",
  "rumus": "S + can/could + V1",
  "kapan": "bisa; izin; permintaan sopan (could)",
  "contoh": "Could you help me?",
  "arti": "Bisakah Anda membantu saya?"
 },
 {
  "id": 13,
  "pola": "may / might",
  "rumus": "S + may/might + V1",
  "kapan": "mungkin; izin formal",
  "contoh": "It might rain tonight.",
  "arti": "Mungkin malam ini hujan."
 },
 {
  "id": 14,
  "pola": "must / have to",
  "rumus": "S + must/have to + V1",
  "kapan": "harus (kewajiban)",
  "contoh": "You must wear a helmet.",
  "arti": "Kamu harus memakai helm."
 },
 {
  "id": 15,
  "pola": "should",
  "rumus": "S + should + V1",
  "kapan": "sebaiknya (saran)",
  "contoh": "You should see a doctor.",
  "arti": "Sebaiknya kamu periksa ke dokter."
 },
 {
  "id": 16,
  "pola": "would like",
  "rumus": "S + would like + N/to V1",
  "kapan": "ingin (sopan)",
  "contoh": "I would like to make a reservation.",
  "arti": "Saya ingin membuat reservasi."
 },
 {
  "id": 17,
  "pola": "Passive Voice",
  "rumus": "S + be + V3",
  "kapan": "kalimat pasif (di-)",
  "contoh": "The report was written by Tom.",
  "arti": "Laporan itu ditulis oleh Tom."
 },
 {
  "id": 18,
  "pola": "Comparative",
  "rumus": "adj-er / more + adj + than",
  "kapan": "lebih ... daripada",
  "contoh": "The train is faster than the bus.",
  "arti": "Kereta lebih cepat daripada bus."
 },
 {
  "id": 19,
  "pola": "Superlative",
  "rumus": "the + adj-est / most + adj",
  "kapan": "paling ...",
  "contoh": "This is the cheapest hotel here.",
  "arti": "Ini hotel termurah di sini."
 },
 {
  "id": 20,
  "pola": "as ... as",
  "rumus": "as + adj + as",
  "kapan": "sama ... dengan",
  "contoh": "This bag is as heavy as mine.",
  "arti": "Tas ini sama beratnya dengan punyaku."
 },
 {
  "id": 21,
  "pola": "too + adj",
  "rumus": "too + adj (+ to V1)",
  "kapan": "terlalu ... (sehingga tidak)",
  "contoh": "The box is too heavy to carry.",
  "arti": "Kotak itu terlalu berat untuk dibawa."
 },
 {
  "id": 22,
  "pola": "adj + enough",
  "rumus": "adj + enough (+ to V1)",
  "kapan": "cukup ... (untuk)",
  "contoh": "She is old enough to drive.",
  "arti": "Dia cukup umur untuk menyetir."
 },
 {
  "id": 23,
  "pola": "Conditional Type 0",
  "rumus": "If + present + present",
  "kapan": "kebenaran umum",
  "contoh": "If you heat ice it melts.",
  "arti": "Kalau es dipanaskan ia mencair."
 },
 {
  "id": 24,
  "pola": "Conditional Type 1",
  "rumus": "If + present + will V1",
  "kapan": "kemungkinan nyata di masa depan",
  "contoh": "If it rains I will stay home.",
  "arti": "Kalau hujan saya akan di rumah."
 },
 {
  "id": 25,
  "pola": "Conditional Type 2",
  "rumus": "If + past + would V1",
  "kapan": "pengandaian tidak nyata (sekarang)",
  "contoh": "If I had money I would travel.",
  "arti": "Seandainya punya uang saya akan jalan-jalan."
 },
 {
  "id": 26,
  "pola": "Conditional Type 3",
  "rumus": "If + had V3 + would have V3",
  "kapan": "pengandaian masa lalu (sudah lewat)",
  "contoh": "If I had studied I would have passed.",
  "arti": "Seandainya dulu belajar saya pasti lulus."
 },
 {
  "id": 27,
  "pola": "Gerund",
  "rumus": "V-ing sebagai kata benda",
  "kapan": "setelah enjoy/finish/mind dll.",
  "contoh": "I enjoy learning languages.",
  "arti": "Saya suka belajar bahasa."
 },
 {
  "id": 28,
  "pola": "Infinitive",
  "rumus": "to + V1",
  "kapan": "setelah want/need/plan dll.",
  "contoh": "I want to improve my English.",
  "arti": "Saya ingin meningkatkan bahasa Inggris saya."
 },
 {
  "id": 29,
  "pola": "used to",
  "rumus": "S + used to + V1",
  "kapan": "kebiasaan masa lalu (sekarang tidak)",
  "contoh": "I used to live in Bandung.",
  "arti": "Dulu saya tinggal di Bandung."
 },
 {
  "id": 30,
  "pola": "be used to",
  "rumus": "S + be used to + V-ing",
  "kapan": "sudah terbiasa",
  "contoh": "I am used to waking up early.",
  "arti": "Saya terbiasa bangun pagi."
 },
 {
  "id": 31,
  "pola": "There is / are",
  "rumus": "There is + tunggal; There are + jamak",
  "kapan": "menyatakan keberadaan",
  "contoh": "There are two meetings today.",
  "arti": "Ada dua rapat hari ini."
 },
 {
  "id": 32,
  "pola": "Article a / an",
  "rumus": "a + konsonan; an + vokal",
  "kapan": "benda tunggal belum spesifik",
  "contoh": "She is an engineer.",
  "arti": "Dia seorang insinyur."
 },
 {
  "id": 33,
  "pola": "Article the",
  "rumus": "the + benda spesifik/sudah disebut",
  "kapan": "benda yang sudah jelas",
  "contoh": "The meeting was canceled.",
  "arti": "Rapat itu dibatalkan."
 },
 {
  "id": 34,
  "pola": "Preposition of time",
  "rumus": "in + bulan/tahun; on + hari/tanggal; at + jam",
  "kapan": "keterangan waktu",
  "contoh": "The meeting is on Monday at 9 in January.",
  "arti": "Rapatnya hari Senin jam 9 bulan Januari."
 },
 {
  "id": 35,
  "pola": "Preposition of place",
  "rumus": "in + ruang/kota; on + permukaan; at + titik",
  "kapan": "keterangan tempat",
  "contoh": "I'm at the station in the city.",
  "arti": "Saya di stasiun di kota itu."
 },
 {
  "id": 36,
  "pola": "Question words",
  "rumus": "What/Who/When/Where/Why/How",
  "kapan": "kata tanya",
  "contoh": "How do I get to the station?",
  "arti": "Bagaimana cara ke stasiun?"
 },
 {
  "id": 37,
  "pola": "Question tags",
  "rumus": "..., isn't it? / ..., don't you?",
  "kapan": "konfirmasi di akhir kalimat",
  "contoh": "It's hot today isn't it?",
  "arti": "Hari ini panas ya kan?"
 },
 {
  "id": 38,
  "pola": "Relative clause",
  "rumus": "N + who/which/that + klausa",
  "kapan": "menerangkan kata benda",
  "contoh": "The man who called you is my boss.",
  "arti": "Pria yang meneleponmu adalah bos saya."
 },
 {
  "id": 39,
  "pola": "Reported speech",
  "rumus": "S + said (that) + klausa lampau",
  "kapan": "menyampaikan ucapan orang",
  "contoh": "She said that she was busy.",
  "arti": "Dia bilang bahwa dia sibuk."
 },
 {
  "id": 40,
  "pola": "Imperative",
  "rumus": "V1 ... / Don't + V1",
  "kapan": "perintah; instruksi",
  "contoh": "Please fill out this form.",
  "arti": "Silakan isi formulir ini."
 },
 {
  "id": 41,
  "pola": "Let's / How about",
  "rumus": "Let's + V1; How about + V-ing",
  "kapan": "ajakan",
  "contoh": "How about taking a break?",
  "arti": "Bagaimana kalau istirahat?"
 },
 {
  "id": 42,
  "pola": "would rather",
  "rumus": "S + would rather + V1",
  "kapan": "lebih memilih",
  "contoh": "I would rather stay home.",
  "arti": "Saya lebih memilih di rumah."
 },
 {
  "id": 43,
  "pola": "had better",
  "rumus": "S + had better + V1",
  "kapan": "sebaiknya (lebih tegas)",
  "contoh": "You had better leave now.",
  "arti": "Sebaiknya kamu berangkat sekarang."
 },
 {
  "id": 44,
  "pola": "both / either / neither",
  "rumus": "both A and B; either A or B",
  "kapan": "keduanya; salah satu; tidak keduanya",
  "contoh": "Both the price and the quality are good.",
  "arti": "Harga maupun kualitasnya bagus."
 },
 {
  "id": 45,
  "pola": "so / such",
  "rumus": "so + adj; such + (a) N",
  "kapan": "begitu ...",
  "contoh": "The test was so difficult.",
  "arti": "Tesnya begitu sulit."
 },
 {
  "id": 46,
  "pola": "one / ones",
  "rumus": "pengganti kata benda",
  "kapan": "menghindari pengulangan",
  "contoh": "I'll take the blue one.",
  "arti": "Saya ambil yang biru."
 }
];
