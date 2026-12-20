/* ==========================================================
   config.js – Data toko & daftar produk
   Hanya file ini yang perlu diedit untuk mengganti isi toko.
   ========================================================== */

const TOKO = {
  nama: "Toko Jala Kencana Tani",
  // Nomor WhatsApp: awali dengan 62 (tanpa 0 dan tanpa tanda +)
  // Contoh: 0812-3456-7890 ditulis "6281234567890"
  whatsapp: "6281332270513",
  alamat: "Jl. Utara Ps. Desa Sokosari No.RT.02/02, Soko, Sokosari, Kec. Soko, Kabupaten Tuban, Jawa Timur 62372",
  peta: "https://maps.app.goo.gl/hfJu8Qw6c3DhJmAG8",
  jamBuka: "Buka setiap hari, 06.30 – 16.32 WIB",
};

/* Isi `hargaPromo` jika produk sedang diskon; hapus barisnya jika tidak. */
let PRODUK = [ // data contoh; jika Firebase aktif, diganti otomatis oleh data database
  { id: 1, nama: "Pupuk Urea 50 kg", kategori: "Pupuk", ikon: "🌾", harga: 260000, hargaPromo: 240000, deskripsi: "Sumber nitrogen untuk pertumbuhan daun dan anakan padi." },
  { id: 2, nama: "Pupuk NPK Phonska 50 kg", kategori: "Pupuk", ikon: "🌱", harga: 285000, deskripsi: "Pupuk majemuk lengkap untuk padi, jagung, dan sayuran." },
  { id: 3, nama: "Pupuk ZA 50 kg", kategori: "Pupuk", ikon: "🧪", harga: 215000, deskripsi: "Mengandung nitrogen dan sulfur, cocok untuk tebu dan padi." },
  { id: 4, nama: "Herbisida Gulma Sawah 1 L", kategori: "Obat Sawah", ikon: "🌿", harga: 95000, hargaPromo: 85000, deskripsi: "Membasmi gulma daun lebar dan rumput di lahan padi." },
  { id: 5, nama: "Insektisida Wereng 500 ml", kategori: "Obat Sawah", ikon: "🐛", harga: 78000, deskripsi: "Mengendalikan wereng coklat dan penggerek batang." },
  { id: 6, nama: "Fungisida Blast 250 g", kategori: "Obat Sawah", ikon: "🍄", harga: 65000, deskripsi: "Melindungi padi dari penyakit blas dan bercak daun." },
  { id: 7, nama: "Benih Padi Unggul 5 kg", kategori: "Benih", ikon: "🌾", harga: 90000, deskripsi: "Benih berlabel, daya tumbuh tinggi, tahan hama." },
  { id: 8, nama: "Benih Jagung Hibrida 1 kg", kategori: "Benih", ikon: "🌽", harga: 110000, hargaPromo: 99000, deskripsi: "Hasil tongkol besar, cocok untuk musim kemarau." },
  { id: 9, nama: "Sprayer Elektrik 16 L", kategori: "Alat Tani", ikon: "🧴", harga: 420000, deskripsi: "Sprayer punggung bertenaga baterai, hemat tenaga dan cairan." },
  { id: 10, nama: "Sabit Baja", kategori: "Alat Tani", ikon: "🔪", harga: 35000, deskripsi: "Sabit tajam tahan karat untuk panen padi." },
];

/* ----------------------------------------------------------
   Firebase – isi dari Firebase Console (lihat PANDUAN-FIREBASE.md)
   Kunci ini memang publik; keamanan diatur lewat firestore.rules.
   ---------------------------------------------------------- */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD5D9oWM0bPyHEIrPZxYKYX0vDgHPu74nQ",
  authDomain: "jala-kencana-tani.firebaseapp.com",
  projectId: "jala-kencana-tani",
  storageBucket: "jala-kencana-tani.firebasestorage.app",
  messagingSenderId: "261581234793",
  appId: "1:261581234793:web:80dc018e03f174dc65b8f8",
  measurementId: "G-V2L9QGZPFY"
};
