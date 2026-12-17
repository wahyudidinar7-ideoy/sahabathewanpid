export type AnimalId =
  | 'ayam'
  | 'bebek'
  | 'kucing'
  | 'sapi'
  | 'kambing'
  | 'kelinci'
  | 'gajah'
  | 'domba';

export type FoodId = 'rumput' | 'wortel' | 'jagung' | 'ikan';

export type DietType = 'Herbivora' | 'Karnivora' | 'Omnivora';

export interface AnimalInfo {
  id: AnimalId;
  name: string;
  legs: 2 | 4;
  diet: DietType;
  dietDesc: string;
  favoriteFood: FoodId;
  soundText: string;
  movement: string;
  skinDesc: string;
  narratorIntro: string;
  habitatSize: 'Kandang Kecil' | 'Kandang Sedang' | 'Kandang Besar';
  stickerRequirement: number;
}

export const ANIMALS: AnimalInfo[] = [
  {
    id: 'ayam',
    name: 'Ayam',
    legs: 2,
    diet: 'Omnivora',
    dietDesc: 'Pemakan biji-bijian & serangga',
    favoriteFood: 'jagung',
    soundText: 'Kukuruyuk!',
    movement: 'Berjalan & mematuk',
    skinDesc: 'Berbulu lembut dan bersayap',
    narratorIntro:
      'Ini adalah Ayam! Ayam berkaki dua, bersuara kukuruyuk, dan suka makan biji jagung.',
    habitatSize: 'Kandang Kecil',
    stickerRequirement: 1,
  },
  {
    id: 'bebek',
    name: 'Bebek',
    legs: 2,
    diet: 'Omnivora',
    dietDesc: 'Pemakan biji & tumbuhan air',
    favoriteFood: 'jagung',
    soundText: 'Kwek-kwek!',
    movement: 'Berjalan berlenggak',
    skinDesc: 'Kaki berselaput & bulu tahan air',
    narratorIntro:
      'Ini adalah Bebek! Bebek berkaki dua yang berselaput, dan bersuara kwek-kwek.',
    habitatSize: 'Kandang Kecil',
    stickerRequirement: 2,
  },
  {
    id: 'kucing',
    name: 'Kucing',
    legs: 4,
    diet: 'Karnivora',
    dietDesc: 'Pemakan ikan & daging',
    favoriteFood: 'ikan',
    soundText: 'Meong!',
    movement: 'Melompat lincah & merangkak',
    skinDesc: 'Berbulu halus dan berkumis',
    narratorIntro:
      'Ini adalah Kucing! Kucing berkaki empat, bersuara meong, dan suka sekali makan ikan.',
    habitatSize: 'Kandang Kecil',
    stickerRequirement: 3,
  },
  {
    id: 'kelinci',
    name: 'Kelinci',
    legs: 4,
    diet: 'Herbivora',
    dietDesc: 'Pemakan tumbuhan & sayuran',
    favoriteFood: 'wortel',
    soundText: 'Cit-cit!',
    movement: 'Melompat tinggi',
    skinDesc: 'Telinga panjang & bulu lembut',
    narratorIntro:
      'Ini adalah Kelinci! Kelinci berkaki empat, suka melompat tinggi dan makan wortel.',
    habitatSize: 'Kandang Kecil',
    stickerRequirement: 5,
  },
  {
    id: 'sapi',
    name: 'Sapi',
    legs: 4,
    diet: 'Herbivora',
    dietDesc: 'Pemakan rumput hijau',
    favoriteFood: 'rumput',
    soundText: 'Mooo!',
    movement: 'Melangkah tenang',
    skinDesc: 'Tubuh besar bertotol hitam putih',
    narratorIntro:
      'Ini adalah Sapi! Sapi berkaki empat, bersuara mooo, dan suka makan rumput hijau.',
    habitatSize: 'Kandang Besar',
    stickerRequirement: 7,
  },
  {
    id: 'kambing',
    name: 'Kambing',
    legs: 4,
    diet: 'Herbivora',
    dietDesc: 'Pemakan rumput & daun',
    favoriteFood: 'rumput',
    soundText: 'Mbek!',
    movement: 'Melompat riang',
    skinDesc: 'Bertanduk kecil & berbulu hangat',
    narratorIntro:
      'Ini adalah Kambing! Kambing berkaki empat, bersuara mbek, dan suka makan dedaunan.',
    habitatSize: 'Kandang Sedang',
    stickerRequirement: 9,
  },
  {
    id: 'domba',
    name: 'Domba',
    legs: 4,
    diet: 'Herbivora',
    dietDesc: 'Pemakan rumput segar',
    favoriteFood: 'rumput',
    soundText: 'Mbeee!',
    movement: 'Berjalan berkelompok',
    skinDesc: 'Bulu keriting seputih kapas',
    narratorIntro:
      'Ini adalah Domba! Domba berkaki empat, bulunya lembut seperti kapas, dan suka rumput.',
    habitatSize: 'Kandang Sedang',
    stickerRequirement: 12,
  },
  {
    id: 'gajah',
    name: 'Gajah',
    legs: 4,
    diet: 'Herbivora',
    dietDesc: 'Pemakan daun, rumput & buah',
    favoriteFood: 'rumput',
    soundText: 'Preeet!',
    movement: 'Melangkah berat & mantap',
    skinDesc: 'Belalai panjang & telinga lebar',
    narratorIntro:
      'Ini adalah Gajah! Gajah berkaki empat yang besar, berbelalai panjang, dan bersuara preeet.',
    habitatSize: 'Kandang Besar',
    stickerRequirement: 15,
  },
];

export interface FoodInfo {
  id: FoodId;
  name: string;
  category: string;
  description: string;
}

export const FOODS: FoodInfo[] = [
  {
    id: 'rumput',
    name: 'Rumput Segar',
    category: 'Tumbuhan',
    description: 'Makanan sehat untuk Sapi, Kambing, Domba, dan Gajah.',
  },
  {
    id: 'wortel',
    name: 'Wortel Oranye',
    category: 'Sayuran',
    description: 'Sayuran renyah kesukaan Kelinci.',
  },
  {
    id: 'jagung',
    name: 'Biji Jagung',
    category: 'Biji-bijian',
    description: 'Biji kuning manis untuk Ayam dan Bebek.',
  },
  {
    id: 'ikan',
    name: 'Ikan Segar',
    category: 'Daging / Ikan',
    description: 'Makanan lezat untuk Kucing kesayangan.',
  },
];

export interface ColorItem {
  id: string;
  name: string;
  hex: string;
  lightBg: string;
  borderHex: string;
  textDark: boolean;
  exampleText: string;
}

export const EDU_COLORS: ColorItem[] = [
  {
    id: 'merah',
    name: 'Merah',
    hex: '#EF4444',
    lightBg: '#FEF2F2',
    borderHex: '#DC2626',
    textDark: false,
    exampleText: 'Seperti buah apel dan jengger ayam.',
  },
  {
    id: 'biru',
    name: 'Biru',
    hex: '#3B82F6',
    lightBg: '#EFF6FF',
    borderHex: '#2563EB',
    textDark: false,
    exampleText: 'Seperti langit cerah di siang hari.',
  },
  {
    id: 'kuning',
    name: 'Kuning',
    hex: '#FACC15',
    lightBg: '#FEFCE8',
    borderHex: '#CA8A04',
    textDark: true,
    exampleText: 'Seperti biji jagung dan sinar matahari.',
  },
  {
    id: 'hijau',
    name: 'Hijau',
    hex: '#22C55E',
    lightBg: '#F0FDF4',
    borderHex: '#16A34A',
    textDark: false,
    exampleText: 'Seperti rumput segar di padang.',
  },
  {
    id: 'oranye',
    name: 'Oranye',
    hex: '#F97316',
    lightBg: '#FFF7ED',
    borderHex: '#EA580C',
    textDark: false,
    exampleText: 'Seperti wortel kesukaan kelinci.',
  },
  {
    id: 'ungu',
    name: 'Ungu',
    hex: '#A855F7',
    lightBg: '#FAF5FF',
    borderHex: '#9333EA',
    textDark: false,
    exampleText: 'Seperti buah anggur dan terong.',
  },
  {
    id: 'merah-muda',
    name: 'Merah Muda',
    hex: '#EC4899',
    lightBg: '#FDF2F8',
    borderHex: '#DB2777',
    textDark: false,
    exampleText: 'Seperti bunga mawar yang cantik.',
  },
  {
    id: 'cokelat',
    name: 'Cokelat',
    hex: '#A16207',
    lightBg: '#FEF3C7',
    borderHex: '#854D0E',
    textDark: false,
    exampleText: 'Seperti pagar kayu kandang hewan.',
  },
];

export const NUMBER_WORDS_ID: Record<number, string> = {
  1: 'Satu',
  2: 'Dua',
  3: 'Tiga',
  4: 'Empat',
  5: 'Lima',
  6: 'Enam',
  7: 'Tujuh',
  8: 'Delapan',
  9: 'Sembilan',
  10: 'Sepuluh',
};

export interface EmotionChoice {
  id: 'senang' | 'bangga' | 'ingin-tahu';
  label: string;
  message: string;
}

export const CHECKOUT_EMOTIONS: EmotionChoice[] = [
  {
    id: 'senang',
    label: 'Aku Senang',
    message: 'Wah, ibu guru ikut senang mendengarnya! Bermain bersama sahabat hewan memang seru.',
  },
  {
    id: 'bangga',
    label: 'Aku Bangga',
    message: 'Kamu hebat! Sudah berani mencoba, menghitung, dan menyayangi hewan ciptaan Tuhan.',
  },
  {
    id: 'ingin-tahu',
    label: 'Ingin Tahu Lagi',
    message: 'Semangat belajar yang luar biasa! Besok kita jelajahi lebih banyak hal baru lagi ya.',
  },
];

export const PRAISE_MESSAGES = [
  'Hebat sekali! Kamu dapat satu bintang!',
  'Pintar! Jawabanmu benar sekali!',
  'Luar biasa! Sahabat hewan sangat senang!',
  'Bagus sekali! Terus semangat bermain sambil belajar!',
  'Hore! Bintang baru untukmu!',
];
