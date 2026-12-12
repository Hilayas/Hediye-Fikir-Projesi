export const STORAGE_KEY = "hediye_fikir_defteri_v1";

export const GIFT_STATUSES = ["Fikir", "Hazırlanıyor", "Alındı"];

export const GIFT_CATEGORIES = [
  "Doğum Günü",
  "Özel Gün",
  "El Yapımı",
  "Sürpriz",
  "Diğer"
];

export const INITIAL_GIFTS = [
  {
    id: 1,
    recipient: "Deniz",
    title: "El yapımı çiçek buketi",
    category: "El Yapımı",
    budget: 450,
    specialDate: "2026-12-24",
    status: "Hazırlanıyor",
    note: "Beyaz ve mavi tonlarda olsun, küçük bir kart ekleyelim."
  },
  {
    id: 2,
    recipient: "Kaan",
    title: "Masaüstü kablosuz lamba",
    category: "Sürpriz",
    budget: 900,
    specialDate: "2027-01-10",
    status: "Fikir",
    note: "Sıcak ışık ayarı olan sade bir model bakılacak."
  }
];

export function loadGiftsFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_GIFTS));
      return INITIAL_GIFTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_GIFTS;
  } catch {
    return INITIAL_GIFTS;
  }
}

export function saveGiftsToStorage(gifts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gifts));
  } catch {
    // Depolama hatası durumunda sessizce geç
  }
}
export const PRESET_GIFT_IDEAS = [
  {
    id: "preset-1",
    recipient: "Sevdiceğim",
    title: "El yapımı çiçek buketi",
    category: "El Yapımı",
    budget: 450,
    specialDate: "",
    status: "Fikir",
    note: "Özenle hazırlanmış, renk uyumlu özel bir buket."
  },
  {
    id: "preset-2",
    recipient: "Yakın Arkadaş",
    title: "Kişiye özel ajanda & kalem seti",
    category: "Doğum Günü",
    budget: 550,
    specialDate: "",
    status: "Fikir",
    note: "Yeni yıl veya doğum günü için sade ve şık bir not defteri."
  },
  {
    id: "preset-3",
    recipient: "Aile / Özel Gün",
    title: "Sıcak ışıklı masa lambası",
    category: "Özel Gün",
    budget: 850,
    specialDate: "",
    status: "Fikir",
    note: "Çalışma veya okuma köşesi için huzurlu bir ambiyans."
  },
  {
    id: "preset-4",
    recipient: "Sürpriz Kişi",
    title: "Atölye veya kahve tadım bileti",
    category: "Sürpriz",
    budget: 1200,
    specialDate: "",
    status: "Fikir",
    note: "Birlikte keyifli anı biriktirebilecek deneyim hediyesi."
  },
  {
    id: "preset-5",
    recipient: "Herkes İçin",
    title: "Özel tasarım kupa & bitki çayı kutusu",
    category: "Diğer",
    budget: 350,
    specialDate: "",
    status: "Fikir",
    note: "Soğuk günlerde iç ısıtan pratik ve zarif bir alternatif."
  }
];