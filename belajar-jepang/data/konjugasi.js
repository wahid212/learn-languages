// Data dihasilkan dari gudang belajar - boleh diedit manual
const KONJUGASI_DATA = [
 {
  "bentuk": "ます形",
  "fungsi": "bentuk sopan",
  "g1": "書きます",
  "g2": "食べます",
  "g3": "します・来ます(きます)",
  "aturan": "akhiran u → i + ます",
  "r1": "kakimasu",
  "r2": "tabemasu",
  "r3": "shimasu / kimasu"
 },
 {
  "bentuk": "て形",
  "fungsi": "penghubung; permintaan; sedang",
  "g1": "書いて",
  "g2": "食べて",
  "g3": "して・来て(きて)",
  "aturan": "う/つ/る→って; ぶ/む/ぬ→んで; く→いて; ぐ→いで; す→して; pengecualian: 行く→行って",
  "r1": "kaite",
  "r2": "tabete",
  "r3": "shite / kite"
 },
 {
  "bentuk": "た形",
  "fungsi": "lampau biasa",
  "g1": "書いた",
  "g2": "食べた",
  "g3": "した・来た(きた)",
  "aturan": "sama seperti て形 (ganti て→た)",
  "r1": "kaita",
  "r2": "tabeta",
  "r3": "shita / kita"
 },
 {
  "bentuk": "ない形",
  "fungsi": "negatif biasa",
  "g1": "書かない",
  "g2": "食べない",
  "g3": "しない・来ない(こない)",
  "aturan": "akhiran u → a + ない (う→わない)",
  "r1": "kakanai",
  "r2": "tabenai",
  "r3": "shinai / konai"
 },
 {
  "bentuk": "辞書形",
  "fungsi": "bentuk kamus/dasar",
  "g1": "書く",
  "g2": "食べる",
  "g3": "する・来る(くる)",
  "aturan": "bentuk asli di kamus",
  "r1": "kaku",
  "r2": "taberu",
  "r3": "suru / kuru"
 },
 {
  "bentuk": "可能形",
  "fungsi": "bisa (potensial)",
  "g1": "書ける",
  "g2": "食べられる",
  "g3": "できる・来られる(こられる)",
  "aturan": "akhiran u → e + る",
  "r1": "kakeru",
  "r2": "taberareru",
  "r3": "dekiru / korareru"
 },
 {
  "bentuk": "受身形",
  "fungsi": "pasif (di-)",
  "g1": "書かれる",
  "g2": "食べられる",
  "g3": "される・来られる(こられる)",
  "aturan": "akhiran u → a + れる",
  "r1": "kakareru",
  "r2": "taberareru",
  "r3": "sareru / korareru"
 },
 {
  "bentuk": "使役形",
  "fungsi": "kausatif (menyuruh)",
  "g1": "書かせる",
  "g2": "食べさせる",
  "g3": "させる・来させる(こさせる)",
  "aturan": "akhiran u → a + せる",
  "r1": "kakaseru",
  "r2": "tabesaseru",
  "r3": "saseru / kosaseru"
 },
 {
  "bentuk": "使役受身",
  "fungsi": "disuruh (terpaksa)",
  "g1": "書かされる(書かせられる)",
  "g2": "食べさせられる",
  "g3": "させられる・来させられる(こさせられる)",
  "aturan": "bentuk kausatif diubah jadi pasif",
  "r1": "kakasareru (kakaserareru)",
  "r2": "tabesaserareru",
  "r3": "saserareru / kosaserareru"
 },
 {
  "bentuk": "命令形",
  "fungsi": "perintah kasar",
  "g1": "書け",
  "g2": "食べろ",
  "g3": "しろ・来い(こい)",
  "aturan": "akhiran u → e",
  "r1": "kake",
  "r2": "tabero",
  "r3": "shiro / koi"
 },
 {
  "bentuk": "禁止形",
  "fungsi": "larangan kasar",
  "g1": "書くな",
  "g2": "食べるな",
  "g3": "するな・来るな(くるな)",
  "aturan": "辞書形 + な",
  "r1": "kakuna",
  "r2": "taberuna",
  "r3": "suruna / kuruna"
 },
 {
  "bentuk": "意向形",
  "fungsi": "ayo (kasual)",
  "g1": "書こう",
  "g2": "食べよう",
  "g3": "しよう・来よう(こよう)",
  "aturan": "akhiran u → o + う",
  "r1": "kakou",
  "r2": "tabeyou",
  "r3": "shiyou / koyou"
 },
 {
  "bentuk": "条件形(ば)",
  "fungsi": "kalau",
  "g1": "書けば",
  "g2": "食べれば",
  "g3": "すれば・来れば(くれば)",
  "aturan": "akhiran u → e + ば",
  "r1": "kakeba",
  "r2": "tabereba",
  "r3": "sureba / kureba"
 },
 {
  "bentuk": "たら形",
  "fungsi": "kalau; setelah",
  "g1": "書いたら",
  "g2": "食べたら",
  "g3": "したら・来たら(きたら)",
  "aturan": "た形 + ら",
  "r1": "kaitara",
  "r2": "tabetara",
  "r3": "shitara / kitara"
 }
];
