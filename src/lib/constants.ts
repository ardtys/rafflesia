export const APP_NAME = "Rafflesia Holistics"
export const APP_SHORT_NAME = "Rafflesia"
export const APP_DESCRIPTION = "Sistem Manajemen Klinik Holistik Terintegrasi"
export const APP_TAGLINE = "Solusi Digital untuk Klinik Holistik Modern"

export const LABELS = {
  ROLES: {
    admin: "Admin",
    pemilik_klinik: "Pemilik Klinik",
    praktisi: "Praktisi/Terapis",
  },
  PAYMENT_STATUS: {
    belum_bayar: "Belum Bayar",
    lunas: "Lunas",
    sebagian: "Sebagian Dibayar",
  },
  PAYMENT_METHOD: {
    tunai: "Tunai",
    transfer: "Transfer Bank",
    qris: "QRIS",
    kartu: "Kartu Debit/Kredit",
  },
  APPOINTMENT_STATUS: {
    terjadwal: "Terjadwal",
    selesai: "Selesai",
    dibatalkan: "Dibatalkan",
    tidak_hadir: "Tidak Hadir",
  },
  SERVICE_TYPES: {
    klinik_umum: "Klinik Umum",
    pijat_bekam: "Pijat & Bekam",
    brc_terapi: "BRC/Terapi",
    konsultasi_gizi: "Konsultasi Gizi",
  },
  PRODUCT_CATEGORIES: {
    obat: "Obat",
    herbal: "Herbal",
    alat_kesehatan: "Alat Kesehatan",
    lainnya: "Lainnya",
  },
  DAYS: {
    senin: "Senin",
    selasa: "Selasa",
    rabu: "Rabu",
    kamis: "Kamis",
    jumat: "Jumat",
    sabtu: "Sabtu",
    minggu: "Minggu",
  },
  GENDER: {
    L: "Laki-laki",
    P: "Perempuan",
  },
  BLOOD_TYPE: {
    A: "A",
    B: "B",
    AB: "AB",
    O: "O",
  },
  SEVERITY: {
    ringan: "Ringan",
    sedang: "Sedang",
    berat: "Berat",
  },
} as const

export const COMMON_SYMPTOMS = [
  { id: "demam", name: "Demam" },
  { id: "batuk", name: "Batuk" },
  { id: "pilek", name: "Pilek" },
  { id: "sakit_kepala", name: "Sakit Kepala" },
  { id: "mual", name: "Mual" },
  { id: "muntah", name: "Muntah" },
  { id: "diare", name: "Diare" },
  { id: "nyeri_perut", name: "Nyeri Perut" },
  { id: "nyeri_otot", name: "Nyeri Otot" },
  { id: "nyeri_sendi", name: "Nyeri Sendi" },
  { id: "pusing", name: "Pusing" },
  { id: "lemas", name: "Lemas" },
  { id: "sesak_napas", name: "Sesak Napas" },
  { id: "nyeri_dada", name: "Nyeri Dada" },
  { id: "gatal", name: "Gatal-gatal" },
]

export const COMMON_PROCEDURES = [
  { id: "bekam_basah", name: "Bekam Basah" },
  { id: "bekam_kering", name: "Bekam Kering" },
  { id: "pijat_refleksi", name: "Pijat Refleksi" },
  { id: "pijat_tradisional", name: "Pijat Tradisional" },
  { id: "akupunktur", name: "Akupunktur" },
  { id: "gurah", name: "Gurah" },
  { id: "ruqyah", name: "Ruqyah" },
  { id: "konsultasi", name: "Konsultasi" },
  { id: "pemeriksaan_umum", name: "Pemeriksaan Umum" },
  { id: "cek_tekanan_darah", name: "Cek Tekanan Darah" },
  { id: "cek_gula_darah", name: "Cek Gula Darah" },
]

export const VALIDATION_PATTERNS = {
  PHONE: /^(\+62|62|0)[0-9]{9,12}$/,
  NIK: /^\d{16}$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  TIME: /^\d{2}:\d{2}$/,
  SKU: /^[A-Z0-9]{3,10}$/,
} as const

export const LIMITS = {
  MIN_STOCK: 0,
  MAX_STOCK: 99999,
  MIN_PRICE: 0,
  MAX_PRICE: 999999999,
  MIN_DURATION: 15,
  MAX_DURATION: 480,
  MAX_PATIENTS_PER_DAY: 100,
  MIN_PASSWORD_LENGTH: 8,
  MAX_PASSWORD_LENGTH: 100,
  MIN_NAME_LENGTH: 3,
  MAX_NAME_LENGTH: 100,
  NIK_LENGTH: 16,
  PHONE_MIN_LENGTH: 10,
  PHONE_MAX_LENGTH: 15,
} as const

export const DEFAULT_CLINIC_HOURS = {
  weekday: { open: "08:00", close: "20:00" },
  weekend: { open: "09:00", close: "15:00" },
} as const

export const SPECIALIZATIONS = [
  "Bekam",
  "Pijat Tradisional",
  "Pijat Refleksi",
  "Akupunktur",
  "Herbal",
  "Ruqyah",
  "Terapi BRC",
  "Konsultasi Gizi",
  "Pengobatan Umum",
] as const

export const RELATIONS = [
  "Suami",
  "Istri",
  "Anak",
  "Orang Tua",
  "Saudara",
  "Kerabat",
  "Teman",
  "Lainnya",
] as const
