export const WHATSAPP_NUMBER = "6289675594343";

export const COPYRIGHT_TEXT = "© 2026 Nurvvanto";

export const OPENING_DATA = {
  badge: "PLAYER 01 · CACA",
  title: "A Little Light for Caca",
  revealLabel: "BUKA CATATAN",
  subtitle: "Cuma beberapa catatan kecil biar kepala kamu nggak terlalu penuh hari ini. Pelan-pelan aja ya bukanya.",
  startLabel: "PRESS START",
  hint: "4 stages · no rush · safe space"
};

export const SCENES = [
  {
    id: 1,
    stageCode: "STAGE 01",
    location: "IN-PROGRESS ROOM",
    title: "Nggak Harus Rapi Hari Ini",
    actionType: "light",
    actionLabel: "NYALAKAN CAHAYA",
    actionDoneLabel: "WARM LIGHT ON",
    dialogue: "Bagian yang belum tertata di dalam diri itu wajar. Nggak perlu sempurna buat tetap berharga.",
    toast: "Pelan-pelan aja, nggak ada deadline buat nyembuhin diri."
  },
  {
    id: 2,
    stageCode: "STAGE 02",
    location: "QUIET BENCH · PAUSE ZONE",
    title: "Istirahat dari Radar Itu Sah",
    actionType: "pause",
    actionLabel: "AMBIL JEDA",
    actionDoneLabel: "MODE ISTIRAHAT AKTIF",
    dialogue: "Kalau lagi capek atau butuh waktu sebentar buat bernapas, itu bukan lari—cuma lagi isi ulang tenaga.",
    toast: "Tarik napas pelan. Nggak ada yang perlu dijelasin ke siapa-siapa."
  },
  {
    id: 3,
    stageCode: "STAGE 03",
    location: "DAWN HORIZON",
    title: "Nggak Perlu Takut Sendirian",
    actionType: "dawn",
    actionLabel: "LEPASKAN BEBAN",
    actionDoneLabel: "HATI LEBIH RINGAN",
    dialogue: "Hal-hal yang belum terjadi nggak perlu dipikul sekarang. Nggak ada paksaan buat ke mana-mana.",
    toast: "Sini peluk dulu. Kamu udah bertahan sejauh ini dengan hebat."
  },
  {
    id: 4,
    stageCode: "STAGE 04",
    location: "NEXT DEPARTURE · GATE",
    title: "Langkah Besar ke Depan",
    actionType: "meetup",
    actionLabel: "BUKA PESAN TERAKHIR",
    actionDoneLabel: "PESAN TERBUKA",
    dialogue: "Semangat buat semua rencana besarmu nanti. Sebelum berangkat ke China, mau peluk aku dulu ga? :)",
    options: [
      { label: "Ya", message: "Peluk aku dulu pliss sebelum berangkat :(" },
      { label: "Tidak", message: "Tidak dulu ya, makasih banyak buat semua catatannya!" }
    ]
  }
];
