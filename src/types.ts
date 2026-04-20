export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean;
}

export interface Hadith {
  number: number;
  arab: string;
  id: string;
}

export interface Zekr {
  category: string;
  count: string;
  description: string;
  content: string;
  reference: string;
}
