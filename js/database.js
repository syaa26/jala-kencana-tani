/* database.js – Sinkron produk dari Firebase Firestore (realtime) */

function firebaseSiap() {
  return typeof firebase !== "undefined" && !FIREBASE_CONFIG.apiKey.startsWith("ISI");
}

function mulaiDatabase() {
  if (!firebaseSiap()) {
    console.info("Firebase belum diisi: memakai data contoh dari config.js");
    return;
  }
  firebase.initializeApp(FIREBASE_CONFIG);
  firebase.firestore().collection("produk").orderBy("nama").onSnapshot(
    (snapshot) => {
      PRODUK = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      perbaruiSemua(); // stok & promo langsung berubah tanpa refresh
    },
    (error) => console.error("Gagal membaca database:", error)
  );
}
