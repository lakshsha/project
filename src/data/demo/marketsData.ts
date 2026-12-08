import { DEMO_DATE_ISO } from './clock';
import type {
  BuyerQuoteRecord,
  CropId,
  LocalizedText,
  MandiPriceRecord,
  UnitId,
} from './types';

/**
 * 7-day calendar window ending on the fixed IST demo date (4 December 2026).
 * Missing reporting days (e.g., Sunday 29 Nov APMC holiday, 2 Dec Chintamani/Maddur gap,
 * and 4 Dec Mandya/Maddur not yet posted) are deliberately absent from MANDI_PRICE_RECORDS
 * so the UI handles missing days transparently without inventing prices.
 */
export const MANDI_WEEK_DATES: readonly string[] = [
  '2026-11-28',
  '2026-11-29',
  '2026-11-30',
  '2026-12-01',
  '2026-12-02',
  '2026-12-03',
  '2026-12-04',
];

export const CROP_FILTER_OPTIONS: readonly { id: CropId; label: LocalizedText }[] = [
  {
    id: 'crop-tomato',
    label: { kn: 'ಟೊಮೇಟೊ', hi: 'टमाटर', en: 'Tomato' },
  },
  {
    id: 'crop-ragi',
    label: { kn: 'ರಾಗಿ', hi: 'रागी (मड़ुआ)', en: 'Ragi (Finger Millet)' },
  },
];

export const MARKET_FILTER_OPTIONS: readonly {
  id: string;
  cropIds: readonly CropId[];
  label: LocalizedText;
  district: LocalizedText;
}[] = [
  {
    id: 'market-kolar-apmc',
    cropIds: ['crop-tomato'],
    label: { kn: 'ಕೋಲಾರ ಎಪಿಎಂಸಿ', hi: 'कोलार एपीएमसी', en: 'Kolar APMC' },
    district: { kn: 'ಕೋಲಾರ', hi: 'कोलार', en: 'Kolar' },
  },
  {
    id: 'market-chintamani-apmc',
    cropIds: ['crop-tomato'],
    label: { kn: 'ಚಿಂತಾಮಣಿ ಎಪಿಎಂಸಿ', hi: 'चिंतामणि एपीएमसी', en: 'Chintamani APMC' },
    district: { kn: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ', hi: 'चिक्कबल्लापुर', en: 'Chikkaballapur' },
  },
  {
    id: 'market-bengaluru-kr',
    cropIds: ['crop-tomato'],
    label: {
      kn: 'ಬೆಂಗಳೂರು ಕೆ.ಆರ್. ಮಾರುಕಟ್ಟೆ',
      hi: 'बेंगलुरु के.आर. मार्केट',
      en: 'Bengaluru KR Market',
    },
    district: { kn: 'ಬೆಂಗಳೂರು ನಗರ', hi: 'बेंगलुरु शहरी', en: 'Bengaluru Urban' },
  },
  {
    id: 'market-mandya-apmc',
    cropIds: ['crop-ragi'],
    label: { kn: 'ಮಂಡ್ಯ ಎಪಿಎಂಸಿ', hi: 'मांड्या एपीएमसी', en: 'Mandya APMC' },
    district: { kn: 'ಮಂಡ್ಯ', hi: 'मांड्या', en: 'Mandya' },
  },
  {
    id: 'market-maddur-apmc',
    cropIds: ['crop-ragi'],
    label: { kn: 'ಮದ್ದೂರು ಎಪಿಎಂಸಿ', hi: 'मद्दूर एपीएमसी', en: 'Maddur APMC' },
    district: { kn: 'ಮಂಡ್ಯ', hi: 'मांड्या', en: 'Mandya' },
  },
  {
    id: 'market-mysuru-apmc',
    cropIds: ['crop-ragi'],
    label: {
      kn: 'ಮೈಸೂರು ಬಂಡಿಪಾಳ್ಯ ಎಪಿಎಂಸಿ',
      hi: 'मैसूरु बंडीपाल्या एपीएमसी',
      en: 'Mysuru Bandipalya APMC',
    },
    district: { kn: 'ಮೈಸೂರು', hi: 'मैसूरु', en: 'Mysuru' },
  },
];

const UNIT_QUINTAL = {
  unitId: 'unit-quintal' as UnitId,
  unit: {
    kn: 'ಪ್ರತಿ ಕ್ವಿಂಟಲ್ (100 ಕೆಜಿ)',
    hi: 'प्रति क्विंटल (100 किग्रा)',
    en: 'per quintal (100 kg)',
  },
  unitShort: { kn: '/ ಕ್ವಿಂಟಲ್', hi: '/ क्विंटल', en: '/ quintal' },
};

const UNIT_CRATE_15KG = {
  unitId: 'unit-crate-15kg' as UnitId,
  unit: {
    kn: 'ಪ್ರತಿ 15 ಕೆಜಿ ಕ್ರೇಟ್',
    hi: 'प्रति 15 किग्रा क्रेट',
    en: 'per 15 kg crate',
  },
  unitShort: { kn: '/ 15 ಕೆಜಿ ಕ್ರೇಟ್', hi: '/ 15 किग्रा क्रेट', en: '/ 15 kg crate' },
};

const UNIT_BAG_50KG = {
  unitId: 'unit-bag-50kg' as UnitId,
  unit: {
    kn: 'ಪ್ರತಿ 50 ಕೆಜಿ ಚೀಲ',
    hi: 'प्रति 50 किग्रा बोरी',
    en: 'per 50 kg bag',
  },
  unitShort: { kn: '/ 50 ಕೆಜಿ ಚೀಲ', hi: '/ 50 किग्रा बोरी', en: '/ 50 kg bag' },
};

const CROP_TOMATO: LocalizedText = { kn: 'ಟೊಮೇಟೊ', hi: 'टमाटर', en: 'Tomato' };
const CROP_RAGI: LocalizedText = { kn: 'ರಾಗಿ', hi: 'रागी (मड़ुआ)', en: 'Ragi (Finger Millet)' };

const VAR_ARKA: LocalizedText = {
  kn: 'ಅರ್ಕಾ ರಕ್ಷಕ್ F1 ಹೈಬ್ರಿಡ್',
  hi: 'अर्का रक्षक F1 हाइब्रिड',
  en: 'Arka Rakshak F1 Hybrid',
};
const VAR_SAHOO: LocalizedText = {
  kn: 'ಸಾಹೂ / ಸ್ಥಳೀಯ ಹೈಬ್ರಿಡ್',
  hi: 'साहू / स्थानीय हाइब्रिड',
  en: 'Sahoo / Local Hybrid',
};
const VAR_GPU28: LocalizedText = {
  kn: 'GPU-28 (ಬೆಂಕಿ ರೋಗ ನಿರೋಧಕ)',
  hi: 'GPU-28 (झुलसा सहिष्णु)',
  en: 'GPU-28 (Blast-Tolerant)',
};
const VAR_INDAF5: LocalizedText = {
  kn: 'ಇಂಡಾಫ್-5 (ಸ್ಥಳೀಯ ತಳಿ)',
  hi: 'इंडाफ-5 (स्थानीय किस्म)',
  en: 'Indaf-5 (Local Selection)',
};

const MKT_KOLAR = {
  marketId: 'market-kolar-apmc',
  market: { kn: 'ಕೋಲಾರ ಎಪಿಎಂಸಿ', hi: 'कोलार एपीएमसी', en: 'Kolar APMC' },
  district: { kn: 'ಕೋಲಾರ', hi: 'कोलार', en: 'Kolar' },
};
const MKT_CHINTAMANI = {
  marketId: 'market-chintamani-apmc',
  market: { kn: 'ಚಿಂತಾಮಣಿ ಎಪಿಎಂಸಿ', hi: 'चिंतामणि एपीएमसी', en: 'Chintamani APMC' },
  district: { kn: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ', hi: 'चिक्कबल्लापुर', en: 'Chikkaballapur' },
};
const MKT_BENGALURU = {
  marketId: 'market-bengaluru-kr',
  market: {
    kn: 'ಬೆಂಗಳೂರು ಕೆ.ಆರ್. ಮಾರುಕಟ್ಟೆ',
    hi: 'बेंगलुरु के.आर. मार्केट',
    en: 'Bengaluru KR Market',
  },
  district: { kn: 'ಬೆಂಗಳೂರು ನಗರ', hi: 'बेंगलुरु शहरी', en: 'Bengaluru Urban' },
};
const MKT_MANDYA = {
  marketId: 'market-mandya-apmc',
  market: { kn: 'ಮಂಡ್ಯ ಎಪಿಎಂಸಿ', hi: 'मांड्या एपीएमसी', en: 'Mandya APMC' },
  district: { kn: 'ಮಂಡ್ಯ', hi: 'मांड्या', en: 'Mandya' },
};
const MKT_MADDUR = {
  marketId: 'market-maddur-apmc',
  market: { kn: 'ಮದ್ದೂರು ಎಪಿಎಂಸಿ', hi: 'मद्दूर एपीएमसी', en: 'Maddur APMC' },
  district: { kn: 'ಮಂಡ್ಯ', hi: 'मांड्या', en: 'Mandya' },
};
const MKT_MYSURU = {
  marketId: 'market-mysuru-apmc',
  market: {
    kn: 'ಮೈಸೂರು ಬಂಡಿಪಾಳ್ಯ ಎಪಿಎಂಸಿ',
    hi: 'मैसूरु बंडीपाल्या एपीएमसी',
    en: 'Mysuru Bandipalya APMC',
  },
  district: { kn: 'ಮೈಸೂರು', hi: 'मैसूरु', en: 'Mysuru' },
};

/**
 * Hard-coded week of APMC mandi price records (28 Nov – 4 Dec 2026 IST).
 * Note:
 * - Sunday 29 Nov 2026 is a missing reporting day across all APMC yards.
 * - 2 Dec 2026 is also missing in Chintamani & Maddur.
 * - 4 Dec 2026 is missing in Mandya APMC, Maddur APMC, and Bengaluru KR Market,
 *   so Mandya's latest available modal price on or before 4 Dec 2026 is 3 Dec 2026 (₹4,290).
 * - Bengaluru KR Market reports in 15 kg crates and Kolar/Mandya also include a second variety
 *   so comparisons strictly require matching crop, variety, market, and unit.
 */
export const MANDI_PRICE_RECORDS: readonly MandiPriceRecord[] = [
  // Kolar APMC — Tomato (Arka Rakshak F1 Hybrid, per quintal) — 29 Nov missing
  {
    id: 'mp-kolar-tom-arka-qtl-2026-11-28',
    ...MKT_KOLAR,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-11-28',
    ...UNIT_QUINTAL,
    minPrice: 1800,
    maxPrice: 2300,
    modalPrice: 2050,
    arrivalsTonnes: 465,
  },
  {
    id: 'mp-kolar-tom-arka-qtl-2026-11-30',
    ...MKT_KOLAR,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-11-30',
    ...UNIT_QUINTAL,
    minPrice: 1920,
    maxPrice: 2480,
    modalPrice: 2200,
    arrivalsTonnes: 438,
  },
  {
    id: 'mp-kolar-tom-arka-qtl-2026-12-01',
    ...MKT_KOLAR,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-12-01',
    ...UNIT_QUINTAL,
    minPrice: 1900,
    maxPrice: 2450,
    modalPrice: 2180,
    arrivalsTonnes: 444,
  },
  {
    id: 'mp-kolar-tom-arka-qtl-2026-12-02',
    ...MKT_KOLAR,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-12-02',
    ...UNIT_QUINTAL,
    minPrice: 1980,
    maxPrice: 2560,
    modalPrice: 2260,
    arrivalsTonnes: 430,
  },
  {
    id: 'mp-kolar-tom-arka-qtl-2026-12-03',
    ...MKT_KOLAR,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-12-03',
    ...UNIT_QUINTAL,
    minPrice: 2000,
    maxPrice: 2640,
    modalPrice: 2300,
    arrivalsTonnes: 425,
  },
  {
    id: 'mp-kolar-tom-arka-qtl-2026-12-04',
    ...MKT_KOLAR,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-12-04',
    ...UNIT_QUINTAL,
    minPrice: 2100,
    maxPrice: 2800,
    modalPrice: 2450,
    arrivalsTonnes: 412,
  },

  // Kolar APMC — Tomato (Sahoo / Local Hybrid, per quintal) — separate variety, never compared against Arka Rakshak
  {
    id: 'mp-kolar-tom-sahoo-qtl-2026-12-01',
    ...MKT_KOLAR,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-sahoo',
    variety: VAR_SAHOO,
    date: '2026-12-01',
    ...UNIT_QUINTAL,
    minPrice: 1650,
    maxPrice: 2120,
    modalPrice: 1890,
    arrivalsTonnes: 120,
  },
  {
    id: 'mp-kolar-tom-sahoo-qtl-2026-12-03',
    ...MKT_KOLAR,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-sahoo',
    variety: VAR_SAHOO,
    date: '2026-12-03',
    ...UNIT_QUINTAL,
    minPrice: 1720,
    maxPrice: 2200,
    modalPrice: 1960,
    arrivalsTonnes: 112,
  },
  {
    id: 'mp-kolar-tom-sahoo-qtl-2026-12-04',
    ...MKT_KOLAR,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-sahoo',
    variety: VAR_SAHOO,
    date: '2026-12-04',
    ...UNIT_QUINTAL,
    minPrice: 1760,
    maxPrice: 2260,
    modalPrice: 2020,
    arrivalsTonnes: 105,
  },

  // Chintamani APMC — Tomato (Arka Rakshak F1 Hybrid, per quintal) — 29 Nov & 2 Dec missing
  {
    id: 'mp-chintamani-tom-arka-qtl-2026-11-28',
    ...MKT_CHINTAMANI,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-11-28',
    ...UNIT_QUINTAL,
    minPrice: 1760,
    maxPrice: 2240,
    modalPrice: 1990,
    arrivalsTonnes: 210,
  },
  {
    id: 'mp-chintamani-tom-arka-qtl-2026-11-30',
    ...MKT_CHINTAMANI,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-11-30',
    ...UNIT_QUINTAL,
    minPrice: 1880,
    maxPrice: 2400,
    modalPrice: 2140,
    arrivalsTonnes: 198,
  },
  {
    id: 'mp-chintamani-tom-arka-qtl-2026-12-01',
    ...MKT_CHINTAMANI,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-12-01',
    ...UNIT_QUINTAL,
    minPrice: 1860,
    maxPrice: 2380,
    modalPrice: 2120,
    arrivalsTonnes: 192,
  },
  {
    id: 'mp-chintamani-tom-arka-qtl-2026-12-03',
    ...MKT_CHINTAMANI,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-12-03',
    ...UNIT_QUINTAL,
    minPrice: 1980,
    maxPrice: 2580,
    modalPrice: 2280,
    arrivalsTonnes: 185,
  },
  {
    id: 'mp-chintamani-tom-arka-qtl-2026-12-04',
    ...MKT_CHINTAMANI,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-12-04',
    ...UNIT_QUINTAL,
    minPrice: 2050,
    maxPrice: 2700,
    modalPrice: 2380,
    arrivalsTonnes: 178,
  },

  // Bengaluru KR Market — Tomato (Arka Rakshak F1 Hybrid, per 15 kg crate) — different unit; 29 Nov & 4 Dec missing
  {
    id: 'mp-blr-tom-arka-crate-2026-11-28',
    ...MKT_BENGALURU,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-11-28',
    ...UNIT_CRATE_15KG,
    minPrice: 300,
    maxPrice: 390,
    modalPrice: 345,
    arrivalsTonnes: 310,
  },
  {
    id: 'mp-blr-tom-arka-crate-2026-11-30',
    ...MKT_BENGALURU,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-11-30',
    ...UNIT_CRATE_15KG,
    minPrice: 315,
    maxPrice: 410,
    modalPrice: 365,
    arrivalsTonnes: 295,
  },
  {
    id: 'mp-blr-tom-arka-crate-2026-12-01',
    ...MKT_BENGALURU,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-12-01',
    ...UNIT_CRATE_15KG,
    minPrice: 310,
    maxPrice: 405,
    modalPrice: 360,
    arrivalsTonnes: 302,
  },
  {
    id: 'mp-blr-tom-arka-crate-2026-12-02',
    ...MKT_BENGALURU,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-12-02',
    ...UNIT_CRATE_15KG,
    minPrice: 325,
    maxPrice: 425,
    modalPrice: 375,
    arrivalsTonnes: 288,
  },
  {
    id: 'mp-blr-tom-arka-crate-2026-12-03',
    ...MKT_BENGALURU,
    cropId: 'crop-tomato',
    crop: CROP_TOMATO,
    varietyId: 'var-tomato-arka-rakshak',
    variety: VAR_ARKA,
    date: '2026-12-03',
    ...UNIT_CRATE_15KG,
    minPrice: 335,
    maxPrice: 440,
    modalPrice: 390,
    arrivalsTonnes: 280,
  },

  // Mandya APMC — Ragi (GPU-28, per quintal) — 29 Nov & 4 Dec missing (latest on/before 4 Dec is 3 Dec)
  {
    id: 'mp-mandya-ragi-gpu28-qtl-2026-11-28',
    ...MKT_MANDYA,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-11-28',
    ...UNIT_QUINTAL,
    minPrice: 3960,
    maxPrice: 4320,
    modalPrice: 4190,
    arrivalsTonnes: 185,
  },
  {
    id: 'mp-mandya-ragi-gpu28-qtl-2026-11-30',
    ...MKT_MANDYA,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-11-30',
    ...UNIT_QUINTAL,
    minPrice: 4000,
    maxPrice: 4360,
    modalPrice: 4215,
    arrivalsTonnes: 180,
  },
  {
    id: 'mp-mandya-ragi-gpu28-qtl-2026-12-01',
    ...MKT_MANDYA,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-12-01',
    ...UNIT_QUINTAL,
    minPrice: 4010,
    maxPrice: 4390,
    modalPrice: 4240,
    arrivalsTonnes: 172,
  },
  {
    id: 'mp-mandya-ragi-gpu28-qtl-2026-12-02',
    ...MKT_MANDYA,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-12-02',
    ...UNIT_QUINTAL,
    minPrice: 4020,
    maxPrice: 4380,
    modalPrice: 4230,
    arrivalsTonnes: 176,
  },
  {
    id: 'mp-mandya-ragi-gpu28-qtl-2026-12-03',
    ...MKT_MANDYA,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-12-03',
    ...UNIT_QUINTAL,
    minPrice: 4050,
    maxPrice: 4420,
    modalPrice: 4290,
    arrivalsTonnes: 168,
  },

  // Mandya APMC — Ragi (Indaf-5, per quintal) — separate variety
  {
    id: 'mp-mandya-ragi-indaf5-qtl-2026-12-01',
    ...MKT_MANDYA,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-indaf5',
    variety: VAR_INDAF5,
    date: '2026-12-01',
    ...UNIT_QUINTAL,
    minPrice: 3860,
    maxPrice: 4180,
    modalPrice: 4040,
    arrivalsTonnes: 64,
  },
  {
    id: 'mp-mandya-ragi-indaf5-qtl-2026-12-03',
    ...MKT_MANDYA,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-indaf5',
    variety: VAR_INDAF5,
    date: '2026-12-03',
    ...UNIT_QUINTAL,
    minPrice: 3890,
    maxPrice: 4220,
    modalPrice: 4080,
    arrivalsTonnes: 58,
  },

  // Maddur APMC — Ragi (GPU-28, per quintal) — 29 Nov, 2 Dec & 4 Dec missing
  {
    id: 'mp-maddur-ragi-gpu28-qtl-2026-11-28',
    ...MKT_MADDUR,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-11-28',
    ...UNIT_QUINTAL,
    minPrice: 3920,
    maxPrice: 4260,
    modalPrice: 4140,
    arrivalsTonnes: 98,
  },
  {
    id: 'mp-maddur-ragi-gpu28-qtl-2026-11-30',
    ...MKT_MADDUR,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-11-30',
    ...UNIT_QUINTAL,
    minPrice: 3950,
    maxPrice: 4300,
    modalPrice: 4170,
    arrivalsTonnes: 94,
  },
  {
    id: 'mp-maddur-ragi-gpu28-qtl-2026-12-01',
    ...MKT_MADDUR,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-12-01',
    ...UNIT_QUINTAL,
    minPrice: 3970,
    maxPrice: 4320,
    modalPrice: 4195,
    arrivalsTonnes: 91,
  },
  {
    id: 'mp-maddur-ragi-gpu28-qtl-2026-12-03',
    ...MKT_MADDUR,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-12-03',
    ...UNIT_QUINTAL,
    minPrice: 4000,
    maxPrice: 4360,
    modalPrice: 4240,
    arrivalsTonnes: 86,
  },

  // Mysuru Bandipalya APMC — Ragi (GPU-28, per quintal) — 29 Nov missing
  {
    id: 'mp-mysuru-ragi-gpu28-qtl-2026-11-28',
    ...MKT_MYSURU,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-11-28',
    ...UNIT_QUINTAL,
    minPrice: 4020,
    maxPrice: 4380,
    modalPrice: 4230,
    arrivalsTonnes: 225,
  },
  {
    id: 'mp-mysuru-ragi-gpu28-qtl-2026-11-30',
    ...MKT_MYSURU,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-11-30',
    ...UNIT_QUINTAL,
    minPrice: 4050,
    maxPrice: 4410,
    modalPrice: 4260,
    arrivalsTonnes: 214,
  },
  {
    id: 'mp-mysuru-ragi-gpu28-qtl-2026-12-01',
    ...MKT_MYSURU,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-12-01',
    ...UNIT_QUINTAL,
    minPrice: 4070,
    maxPrice: 4430,
    modalPrice: 4285,
    arrivalsTonnes: 208,
  },
  {
    id: 'mp-mysuru-ragi-gpu28-qtl-2026-12-02',
    ...MKT_MYSURU,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-12-02',
    ...UNIT_QUINTAL,
    minPrice: 4090,
    maxPrice: 4450,
    modalPrice: 4310,
    arrivalsTonnes: 204,
  },
  {
    id: 'mp-mysuru-ragi-gpu28-qtl-2026-12-03',
    ...MKT_MYSURU,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-12-03',
    ...UNIT_QUINTAL,
    minPrice: 4100,
    maxPrice: 4470,
    modalPrice: 4330,
    arrivalsTonnes: 196,
  },
  {
    id: 'mp-mysuru-ragi-gpu28-qtl-2026-12-04',
    ...MKT_MYSURU,
    cropId: 'crop-ragi',
    crop: CROP_RAGI,
    varietyId: 'var-ragi-gpu28',
    variety: VAR_GPU28,
    date: '2026-12-04',
    ...UNIT_QUINTAL,
    minPrice: 4120,
    maxPrice: 4490,
    modalPrice: 4350,
    arrivalsTonnes: 190,
  },
];

export interface MandiComparisonDelta {
  delta: number;
  comparedDate: string;
  previousModalPrice: number;
}

/**
 * Compares price changes STRICTLY across matching cropId, varietyId, marketId, and unitId.
 * Returns null if no earlier matching record exists (never compares across mismatched crops,
 * varieties, markets, or units).
 */
export function getMatchingMandiDelta(
  record: MandiPriceRecord,
  allRecords: readonly MandiPriceRecord[] = MANDI_PRICE_RECORDS,
): MandiComparisonDelta | null {
  const priorMatching = allRecords
    .filter(
      (other) =>
        other.cropId === record.cropId &&
        other.varietyId === record.varietyId &&
        other.marketId === record.marketId &&
        other.unitId === record.unitId &&
        other.date < record.date,
    )
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  const previous = priorMatching[0];
  if (!previous) return null;

  return {
    delta: record.modalPrice - previous.modalPrice,
    comparedDate: previous.date,
    previousModalPrice: previous.modalPrice,
  };
}

/**
 * Returns the latest available mandi price record on or before the demo date (4 Dec 2026 IST)
 * for a given crop/market/variety/unit filter.
 */
export function getLatestMandiRecordOnOrBefore(
  criteria: {
    cropId?: CropId;
    marketId?: string;
    varietyId?: string;
    unitId?: UnitId;
  },
  asOfDate: string = DEMO_DATE_ISO,
  allRecords: readonly MandiPriceRecord[] = MANDI_PRICE_RECORDS,
): MandiPriceRecord | null {
  const matches = allRecords
    .filter((rec) => {
      if (rec.date > asOfDate) return false;
      if (criteria.cropId && rec.cropId !== criteria.cropId) return false;
      if (criteria.marketId && rec.marketId !== criteria.marketId) return false;
      if (criteria.varietyId && rec.varietyId !== criteria.varietyId) return false;
      if (criteria.unitId && rec.unitId !== criteria.unitId) return false;
      return true;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return matches[0] ?? null;
}

/**
 * Fictional buyer and middleman records.
 * Strictly separate from APMC mandi prices — each quote carries its own date, unit,
 * masked phone number, and explicit "Sample contact" + "Buyer quote" markers.
 */
export const SAMPLE_BUYER_QUOTES: readonly BuyerQuoteRecord[] = [
  {
    id: 'buyer-kolar-venkatesh',
    name: {
      kn: 'ವೆಂಕಟೇಶಪ್ಪ ಎಂ. (ಕಾಲ್ಪನಿಕ ಮಾದರಿ)',
      hi: 'वेंकटेशप्पा एम. (काल्पनिक नमूना)',
      en: 'Venkateshappa M. (Fictional Sample)',
    },
    businessName: {
      kn: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಅಗ್ರೋ ಟ್ರೇಡರ್ಸ್',
      hi: 'श्री वेंकटेश्वर एग्रो ट्रेडर्स',
      en: 'Sri Venkateshwara Agro Traders',
    },
    role: {
      kn: 'ದಲ್ಲಾಳಿ / ಕಮಿಷನ್ ಏಜೆಂಟ್',
      hi: 'आढ़तिया / कमीशन एजेंट (बिचौलिया)',
      en: 'Commission Agent (Middleman)',
    },
    roleType: 'middleman',
    marketServedId: 'market-kolar-apmc',
    marketServed: {
      kn: 'ಕೋಲಾರ ಎಪಿಎಂಸಿ ಯಾರ್ಡ್',
      hi: 'कोलार एपीएमसी मंडी क्षेत्र',
      en: 'Kolar APMC Yard',
    },
    cropsPurchasedIds: ['crop-tomato'],
    cropsPurchased: [
      { kn: 'ಟೊಮೇಟೊ', hi: 'टमाटर', en: 'Tomato' },
      { kn: 'ಆಲೂಗಡ್ಡೆ', hi: 'आलू', en: 'Potato' },
    ],
    maskedPhone: '+91 98XXX X4210',
    sampleContactLabel: {
      kn: 'ಮಾದರಿ ಸಂಪರ್ಕ · ಕಾಲ್ಪನಿಕ ಸಂಖ್ಯೆ',
      hi: 'नमूना संपर्क · काल्पनिक नंबर',
      en: 'Sample contact · Masked demo number',
    },
    quote: {
      cropId: 'crop-tomato',
      crop: CROP_TOMATO,
      variety: VAR_ARKA,
      price: 375,
      ...UNIT_CRATE_15KG,
      date: '2026-12-04',
      note: {
        kn: 'ಗಟ್ಟಿಯಾದ ಗ್ರೇಡ್-A ಕ್ರೇಟ್‌ಗೆ ಬೆಳಗಿನ ದರ ಉಲ್ಲೇಖ; ಖಾಲಿ ಕ್ರೇಟ್ ಮರಳಿಸಲಾಗುತ್ತದೆ.',
        hi: 'सख्त ग्रेड-A क्रेट के लिए सुबह का खरीदार भाव; खाली क्रेट वापस किए जाएंगे।',
        en: 'Morning quote for firm Grade-A sorted fruit; empty plastic crates returned at yard.',
      },
    },
  },
  {
    id: 'buyer-chintamani-meena',
    name: {
      kn: 'ಮೀನಾ ಕುಮಾರಿ ಆರ್. (ಕಾಲ್ಪನಿಕ ಮಾದರಿ)',
      hi: 'मीना कुमारी आर. (काल्पनिक नमूना)',
      en: 'Meena Kumari R. (Fictional Sample)',
    },
    businessName: {
      kn: 'ಡೆಕ್ಕನ್ ಫ್ರೆಶ್ ಹೋಲ್‌ಸೇಲ್ ಬಯರ್ಸ್',
      hi: 'डेक्कन फ्रेश थोक खरीदार',
      en: 'Deccan Fresh Wholesale Buyers',
    },
    role: {
      kn: 'ಸಗಟು ಖರೀದಿದಾರರು',
      hi: 'थोक खरीदार',
      en: 'Wholesale Buyer',
    },
    roleType: 'buyer',
    marketServedId: 'market-chintamani-apmc',
    marketServed: {
      kn: 'ಚಿಂತಾಮಣಿ ಮತ್ತು ಕೋಲಾರ ಬೆಲ್ಟ್',
      hi: 'चिंतामणि और कोलार क्षेत्र',
      en: 'Chintamani & Kolar Belt',
    },
    cropsPurchasedIds: ['crop-tomato'],
    cropsPurchased: [
      { kn: 'ಟೊಮೇಟೊ', hi: 'टमाटर', en: 'Tomato' },
      { kn: 'ದೊಣ್ಣ ಮೆಣಸಿನಕಾಯಿ', hi: 'शिमला मिर्च', en: 'Capsicum' },
    ],
    maskedPhone: '+91 94XXX X7108',
    sampleContactLabel: {
      kn: 'ಮಾದರಿ ಸಂಪರ್ಕ · ಕಾಲ್ಪನಿಕ ಸಂಖ್ಯೆ',
      hi: 'नमूना संपर्क · काल्पनिक नंबर',
      en: 'Sample contact · Masked demo number',
    },
    quote: {
      cropId: 'crop-tomato',
      crop: CROP_TOMATO,
      variety: VAR_ARKA,
      price: 2480,
      ...UNIT_QUINTAL,
      date: '2026-12-03',
      note: {
        kn: 'ಚೆನ್ನೈ ಲೋಡ್‌ಗೆ ನೇರ ತೂಕದ ಖರೀದಿ ಉಲ್ಲೇಖ (ಕನಿಷ್ಠ 20 ಕ್ವಿಂಟಲ್ ಲಾಟ್).',
        hi: 'चेन्नई लोड के लिए सीधे तौल का भाव (न्यूनतम 20 क्विंटल लॉट)।',
        en: 'Direct weighbridge quote for Chennai dispatch lots (minimum 20 quintals).',
      },
    },
  },
  {
    id: 'buyer-mandya-shankar',
    name: {
      kn: 'ಶಂಕರಪ್ಪ ಎಸ್. (ಕಾಲ್ಪನಿಕ ಮಾದರಿ)',
      hi: 'शंकरप्पा एस. (काल्पनिक नमूना)',
      en: 'Shankarappa S. (Fictional Sample)',
    },
    businessName: {
      kn: 'ಕಾವೇರಿ ಮಿಲೆಟ್ & ಗ್ರೇನ್ ಮಿಲ್ಲರ್ಸ್',
      hi: 'कावेरी मिलेट एंड ग्रेन मिलर्स',
      en: 'Kaveri Millet & Grain Millers',
    },
    role: {
      kn: 'ಮಿಲ್ ಖರೀದಿದಾರರು',
      hi: 'मिल खरीदार',
      en: 'Mill Procurement Buyer',
    },
    roleType: 'buyer',
    marketServedId: 'market-mandya-apmc',
    marketServed: {
      kn: 'ಮಂಡ್ಯ ಮತ್ತು ಮದ್ದೂರು ತಾಲ್ಲೂಕು',
      hi: 'मांड्या और मद्दूर तालुक',
      en: 'Mandya & Maddur Taluks',
    },
    cropsPurchasedIds: ['crop-ragi'],
    cropsPurchased: [
      { kn: 'ರಾಗಿ', hi: 'रागी (मड़ुआ)', en: 'Ragi (Finger Millet)' },
      { kn: 'ಮೆಕ್ಕೆಜೋಳ', hi: 'मक्का', en: 'Maize' },
    ],
    maskedPhone: '+91 97XXX X3094',
    sampleContactLabel: {
      kn: 'ಮಾದರಿ ಸಂಪರ್ಕ · ಕಾಲ್ಪನಿಕ ಸಂಖ್ಯೆ',
      hi: 'नमूना संपर्क · काल्पनिक नंबर',
      en: 'Sample contact · Masked demo number',
    },
    quote: {
      cropId: 'crop-ragi',
      crop: CROP_RAGI,
      variety: VAR_GPU28,
      price: 4360,
      ...UNIT_QUINTAL,
      date: '2026-12-04',
      note: {
        kn: '12% ಕ್ಕಿಂತ ಕಡಿಮೆ ತೇವಾಂಶವಿರುವ ಸ್ವಚ್ಛ GPU-28 ರಾಗಿಗೆ ಮಿಲ್ ಗೇಟ್ ಉಲ್ಲೇಖ.',
        hi: '12% से कम नमी वाली साफ GPU-28 रागी के लिए मिल गेट भाव उद्धरण।',
        en: 'Mill-gate quote for sun-dried, cleaned GPU-28 grain under 12% moisture.',
      },
    },
  },
  {
    id: 'buyer-maddur-kiran',
    name: {
      kn: 'ಕಿರಣ್ ಕುಮಾರ್ ಬಿ. (ಕಾಲ್ಪನಿಕ ಮಾದರಿ)',
      hi: 'किरण कुमार बी. (काल्पनिक नमूना)',
      en: 'Kiran Kumar B. (Fictional Sample)',
    },
    businessName: {
      kn: 'ಮದ್ದೂರು ಫಾರ್ಮ್-ಗೇಟ್ ಧಾನ್ಯ ಸಂಗ್ರಹಣಾ ಕೇಂದ್ರ',
      hi: 'मद्दूर फार्म-गेट अनाज संग्रहण केंद्र',
      en: 'Maddur Farm-Gate Grain Collection',
    },
    role: {
      kn: 'ಹೊಲದ ಬಾಗಿಲ ಸಂಗ್ರಾಹಕ / ದಲ್ಲಾಳಿ',
      hi: 'खेत-द्वार संग्राहक / बिचौलिया',
      en: 'Farm-Gate Aggregator (Middleman)',
    },
    roleType: 'middleman',
    marketServedId: 'market-maddur-apmc',
    marketServed: {
      kn: 'ಮದ್ದೂರು ಮತ್ತು ಮೈಸೂರು ರಸ್ತೆ ಗ್ರಾಮಗಳು',
      hi: 'मद्दूर और मैसूरु रोड गांव',
      en: 'Maddur & Mysuru Road Villages',
    },
    cropsPurchasedIds: ['crop-ragi'],
    cropsPurchased: [
      { kn: 'ರಾಗಿ', hi: 'रागी (मड़ुआ)', en: 'Ragi (Finger Millet)' },
      { kn: 'ಭತ್ತ', hi: 'धान', en: 'Paddy' },
    ],
    maskedPhone: '+91 99XXX X6521',
    sampleContactLabel: {
      kn: 'ಮಾದರಿ ಸಂಪರ್ಕ · ಕಾಲ್ಪನಿಕ ಸಂಖ್ಯೆ',
      hi: 'नमूना संपर्क · काल्पनिक नंबर',
      en: 'Sample contact · Masked demo number',
    },
    quote: {
      cropId: 'crop-ragi',
      crop: CROP_RAGI,
      variety: VAR_GPU28,
      price: 2140,
      ...UNIT_BAG_50KG,
      date: '2026-12-02',
      note: {
        kn: 'ಹೊಲದ ಬಾಗಿಲಲ್ಲೇ ತೂಕ ಮತ್ತು ಸಾಗಾಟ ಸೇರಿ 50 ಕೆಜಿ ಚೀಲದ ದರ ಉಲ್ಲೇಖ.',
        hi: 'खेत के द्वार पर तौल और ढुलाई सहित 50 किग्रा बोरी का भाव उद्धरण।',
        en: 'Farm-gate pickup quote per 50 kg stitched bag including local loading.',
      },
    },
  },
];
