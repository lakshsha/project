import { SEED_RATE_REFERENCES } from './cropGuides';
import type {
  EditableSoilMetricId,
  FarmProfile,
  FarmUserEdits,
  IrrigationMethodId,
  IrrigationMethodOption,
  LocalizedText,
  NutrientLevel,
  SeedRateReference,
} from './types';

export const IRRIGATION_METHOD_OPTIONS: readonly IrrigationMethodOption[] = [
  {
    id: 'irr-drip',
    label: {
      kn: 'ಹನಿ ನೀರಾವರಿ (Inline Drip Irrigation)',
      hi: 'इनलाइन ड्रिप सिंचाई (Drip)',
      en: 'Inline Drip Irrigation',
    },
    shortLabel: { kn: 'ಹನಿ ನೀರಾವರಿ', hi: 'ड्रिप सिंचाई', en: 'Drip irrigation' },
  },
  {
    id: 'irr-rainfed-supplemental',
    label: {
      kn: 'ಮಳೆಯಾಶ್ರಿತ + ಪೂರಕ ನೀರಾವರಿ',
      hi: 'वर्षा आधारित + पूरक सिंचाई',
      en: 'Rainfed with Supplemental Irrigation',
    },
    shortLabel: {
      kn: 'ಮಳೆಯಾಶ್ರಿತ + ಪೂರಕ',
      hi: 'वर्षा आधारित + पूरक',
      en: 'Rainfed + supplemental',
    },
  },
  {
    id: 'irr-furrow',
    label: {
      kn: 'ಸಾಲು / ಬದು ನೀರಾವರಿ (Furrow / Check-basin)',
      hi: 'नाली / क्यारी सिंचाई (Furrow / Check-basin)',
      en: 'Furrow / Check-Basin Irrigation',
    },
    shortLabel: { kn: 'ಸಾಲು ನೀರಾವರಿ', hi: 'क्यारी सिंचाई', en: 'Furrow / basin' },
  },
  {
    id: 'irr-sprinkler',
    label: {
      kn: 'ತುಂತುರು ನೀರಾವರಿ (Sprinkler)',
      hi: 'स्प्रिंकलर (फव्वारा) सिंचाई',
      en: 'Sprinkler Irrigation',
    },
    shortLabel: { kn: 'ತುಂತುರು ನೀರಾವರಿ', hi: 'स्प्रिंकलर सिंचाई', en: 'Sprinkler' },
  },
];

export function getIrrigationMethodOption(
  id: IrrigationMethodId | null | undefined,
): IrrigationMethodOption | null {
  if (!id) return null;
  return IRRIGATION_METHOD_OPTIONS.find((opt) => opt.id === id) ?? null;
}

export const INPUT_FIELD_NAMES: Record<
  'area' | 'stage' | 'irrigationMethod' | EditableSoilMetricId,
  LocalizedText
> = {
  area: {
    kn: 'ಸಾಗುವಳಿ ವಿಸ್ತೀರ್ಣ (ಎಕರೆ)',
    hi: 'खेती का क्षेत्रफल (एकड़)',
    en: 'Cultivated area (acres)',
  },
  stage: {
    kn: 'ಪ್ರಸ್ತುತ ಬೆಳೆ ಹಂತ',
    hi: 'वर्तमान फ़सल अवस्था',
    en: 'Crop stage',
  },
  irrigationMethod: {
    kn: 'ನೀರಾವರಿ ವಿಧಾನ',
    hi: 'सिंचाई विधि',
    en: 'Irrigation method',
  },
  ph: { kn: 'ಮಣ್ಣಿನ pH', hi: 'मिट्टी का pH', en: 'Soil pH' },
  oc: { kn: 'ಸಾವಯವ ಇಂಗಾಲ (%)', hi: 'जैविक कार्बन (%)', en: 'Organic Carbon (%)' },
  n: { kn: 'ಲಭ್ಯವಿರುವ ಸಾರಜನಕ (N)', hi: 'उपलब्ध नाइट्रोजन (N)', en: 'Available Nitrogen (N)' },
  p: { kn: 'ಲಭ್ಯವಿರುವ ರಂಜಕ (P)', hi: 'उपलब्ध फॉस्फोरस (P)', en: 'Available Phosphorus (P)' },
  k: { kn: 'ಲಭ್ಯವಿರುವ ಪೊಟ್ಯಾಶ್ (K)', hi: 'उपलब्ध पोटाश (K)', en: 'Available Potassium (K)' },
  ca: { kn: 'ಲಭ್ಯವಿರುವ ಕ್ಯಾಲ್ಸಿಯಂ (Ca)', hi: 'उपलब्ध कैल्शियम (Ca)', en: 'Exchangeable Calcium (Ca)' },
  zn: { kn: 'ಲಭ್ಯವಿರುವ ಜಿಂಕ್ (Zn)', hi: 'उपलब्ध जिंक (Zn)', en: 'Available Zinc (Zn)' },
};

export function classifySoilValue(id: EditableSoilMetricId, value: number): NutrientLevel {
  switch (id) {
    case 'ph':
      if (value < 5.5) return 'low';
      if (value <= 7.2) return 'optimal';
      return 'high';
    case 'oc':
      if (value < 0.5) return 'low';
      if (value <= 0.75) return 'medium';
      return 'high';
    case 'n':
      if (value < 240) return 'low';
      if (value < 280) return 'marginal';
      if (value <= 560) return 'optimal';
      return 'high';
    case 'p':
      if (value < 11) return 'low';
      if (value <= 25) return 'medium';
      return 'high';
    case 'k':
      if (value < 140) return 'low';
      if (value <= 280) return 'medium';
      return 'high';
    case 'ca':
      if (value < 600) return 'low';
      if (value < 800) return 'marginal';
      if (value <= 1200) return 'optimal';
      return 'high';
    case 'zn':
      if (value < 0.6) return 'low';
      if (value <= 1.0) return 'medium';
      return 'optimal';
  }
}

export interface EffectiveFarmInputs {
  areaAcres: number | null;
  sowingDate: string | null;
  cropStageId: string | null;
  irrigationMethodId: IrrigationMethodId | null;
  soil: Record<EditableSoilMetricId, number | null>;
}

export function resolveEffectiveFarmInputs(
  farm: FarmProfile,
  edits: FarmUserEdits,
): EffectiveFarmInputs {
  const areaAcres =
    edits.areaAcresOverride === undefined ? farm.areaAcres : edits.areaAcresOverride;
  const sowingDate =
    edits.sowingDateOverride === undefined ? farm.sowingDate : edits.sowingDateOverride;
  const cropStageId =
    edits.cropStageIdOverride === undefined
      ? farm.defaultCropStageId
      : edits.cropStageIdOverride;
  const irrigationMethodId =
    edits.irrigationMethodIdOverride === undefined
      ? farm.defaultIrrigationMethodId
      : edits.irrigationMethodIdOverride;

  const defaults: Record<EditableSoilMetricId, number | null> = {
    ph: farm.soilReport.ph,
    oc: farm.soilReport.organicCarbonPct,
    n: null,
    p: null,
    k: null,
    ca: null,
    zn: null,
  };

  for (const metric of farm.soilReport.metrics) {
    if (metric.id !== 'ec') {
      defaults[metric.id] = metric.numericValue;
    }
  }

  const overrides = edits.soilInputOverrides ?? {};
  const soil: Record<EditableSoilMetricId, number | null> = {
    ph: overrides.ph === undefined ? defaults.ph : overrides.ph,
    oc: overrides.oc === undefined ? defaults.oc : overrides.oc,
    n: overrides.n === undefined ? defaults.n : overrides.n,
    p: overrides.p === undefined ? defaults.p : overrides.p,
    k: overrides.k === undefined ? defaults.k : overrides.k,
    ca: overrides.ca === undefined ? defaults.ca : overrides.ca,
    zn: overrides.zn === undefined ? defaults.zn : overrides.zn,
  };

  return {
    areaAcres,
    sowingDate,
    cropStageId,
    irrigationMethodId,
    soil,
  };
}

export interface SeedCalculationResult {
  reference: SeedRateReference;
  areaAcres: number | null;
  totalAmount: number | null;
  missingInputs: { id: string; label: LocalizedText }[];
}

export function evaluateSeedPlan(
  farm: FarmProfile,
  areaAcres: number | null,
): SeedCalculationResult {
  const reference = SEED_RATE_REFERENCES[farm.cropId];
  const missingInputs: { id: string; label: LocalizedText }[] = [];

  if (areaAcres === null || !Number.isFinite(areaAcres) || areaAcres <= 0) {
    missingInputs.push({ id: 'area', label: INPUT_FIELD_NAMES.area });
    return {
      reference,
      areaAcres: null,
      totalAmount: null,
      missingInputs,
    };
  }

  const totalAmount = Number((reference.ratePerAcre * areaAcres).toFixed(2));
  return {
    reference,
    areaAcres,
    totalAmount,
    missingInputs,
  };
}

export interface FertilizerRateLine {
  id: string;
  product: LocalizedText;
  ratePerAcre: number;
  unit: LocalizedText;
}

export interface FertilizerRuleMatch {
  ruleId: string;
  taskTitle: LocalizedText;
  productName: LocalizedText;
  dueDate: string;
  explanation: LocalizedText;
  soilFindingSummary: LocalizedText;
  applicationMethod: LocalizedText;
  ratesPerAcre: readonly FertilizerRateLine[] | null; // null => no fertilizer application rate applies
  noRateReason?: LocalizedText;
  isIllustrative: true;
  sourceLabel: LocalizedText;
  reviewStatus: LocalizedText;
}

export interface FertilizerEvaluationResult {
  missingInputs: { id: string; label: LocalizedText }[];
  matchedRule: FertilizerRuleMatch | null;
  canShowQuantity: boolean;
  calculatedLines: {
    id: string;
    product: LocalizedText;
    ratePerAcre: number;
    totalAmount: number;
    unit: LocalizedText;
  }[];
}

const TOMATO_SOURCE: LocalizedText = {
  kn: 'ಮಾದರಿ ನಿಯಮ ಉಲ್ಲೇಖ: KVK ಕೋಲಾರ / UAS ಬೆಂಗಳೂರು ಟೊಮೇಟೊ ಪೋಷಕಾಂಶ ಮಾರ್ಗದರ್ಶಿ',
  hi: 'नमूना नियम संदर्भ: KVK कोलार / UAS बेंगलुरु टमाटर पोषण मार्गदर्शिका',
  en: 'Illustrative local rule · Adapted from KVK Kolar / UAS Bengaluru tomato nutrient guide',
};

const RAGI_SOURCE: LocalizedText = {
  kn: 'ಮಾದರಿ ನಿಯಮ ಉಲ್ಲೇಖ: VC ಫಾರ್ಮ್ ಮಂಡ್ಯ / UAS ಬೆಂಗಳೂರು ರಾಗಿ ಪೋಷಕಾಂಶ ಮಾರ್ಗದರ್ಶಿ',
  hi: 'नमूना नियम संदर्भ: VC फार्म मांड्या / UAS बेंगलुरु रागी पोषण मार्गदर्शिका',
  en: 'Illustrative local rule · Adapted from VC Farm Mandya / UAS Bengaluru ragi nutrient guide',
};

const RULE_REVIEW_STATUS: LocalizedText = {
  kn: 'ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ: ಪ್ರಾಯೋಗಿಕ ಮಾದರಿ ದರ — ಸ್ಥಳೀಯ RSK / KVK ದೃಢೀಕರಣ ಅಗತ್ಯ',
  hi: 'समीक्षा स्थिति: डेमो नमूना दर — स्थानीय RSK / KVK सत्यापन लंबित',
  en: 'Review status: Illustrative demo rate · Confirm with local RSK / KVK before field use',
};

export function evaluateFertilizerPlan(
  farm: FarmProfile,
  inputs: EffectiveFarmInputs,
): FertilizerEvaluationResult {
  const missingInputs: { id: string; label: LocalizedText }[] = [];

  if (inputs.areaAcres === null || !Number.isFinite(inputs.areaAcres) || inputs.areaAcres <= 0) {
    missingInputs.push({ id: 'area', label: INPUT_FIELD_NAMES.area });
  }
  if (!inputs.cropStageId) {
    missingInputs.push({ id: 'stage', label: INPUT_FIELD_NAMES.stage });
  }
  if (!inputs.irrigationMethodId) {
    missingInputs.push({ id: 'irrigationMethod', label: INPUT_FIELD_NAMES.irrigationMethod });
  }

  const requiredSoilKeys: EditableSoilMetricId[] =
    farm.cropId === 'crop-tomato' ? ['ph', 'n', 'p', 'k', 'ca'] : ['ph', 'oc', 'n', 'p', 'k', 'zn'];

  for (const key of requiredSoilKeys) {
    const val = inputs.soil[key];
    if (val === null || val === undefined || !Number.isFinite(val)) {
      missingInputs.push({ id: key, label: INPUT_FIELD_NAMES[key] });
    }
  }

  // If crop stage or required soil inputs are missing, we cannot reliably evaluate a quantity,
  // though we can still match a rule if stage + relevant soil metrics exist — and strictly withhold quantities!
  const matchedRule = matchLocalFertilizerRule(farm, inputs);
  const hasRates = Boolean(matchedRule?.ratesPerAcre && matchedRule.ratesPerAcre.length > 0);
  const canShowQuantity =
    missingInputs.length === 0 &&
    hasRates &&
    inputs.areaAcres !== null &&
    inputs.areaAcres > 0;

  const calculatedLines =
    canShowQuantity && matchedRule?.ratesPerAcre && inputs.areaAcres !== null
      ? matchedRule.ratesPerAcre.map((line) => ({
          id: line.id,
          product: line.product,
          ratePerAcre: line.ratePerAcre,
          totalAmount: Number((line.ratePerAcre * inputs.areaAcres!).toFixed(2)),
          unit: line.unit,
        }))
      : [];

  return {
    missingInputs,
    matchedRule,
    canShowQuantity,
    calculatedLines,
  };
}

function matchLocalFertilizerRule(
  farm: FarmProfile,
  inputs: EffectiveFarmInputs,
): FertilizerRuleMatch | null {
  if (!inputs.cropStageId) return null;
  const isDrip = inputs.irrigationMethodId === 'irr-drip';

  if (farm.cropId === 'crop-tomato') {
    const kVal = inputs.soil.k;
    const caVal = inputs.soil.ca;
    const nVal = inputs.soil.n;
    const pVal = inputs.soil.p;

    if (inputs.cropStageId === 'stage-tomato-first-picking') {
      return {
        ruleId: 'rule-tomato-picking-hold',
        taskTitle: {
          kn: 'ಕಟಾವು ಹಂತದಲ್ಲಿ ಹೆಚ್ಚುವರಿ ರಾಸಾಯನಿಕ ಗೊಬ್ಬರ ಬೇಡ',
          hi: 'तुड़ाई अवस्था में अतिरिक्त रासायनिक उर्वरक रोकें',
          en: 'Hold Heavy Soil Fertilizer During Picking',
        },
        productName: {
          kn: 'ಯಾವುದೇ ಹೆಚ್ಚುವರಿ ಮಣ್ಣು ಗೊಬ್ಬರ ಶಿಫಾರಸು ಇಲ್ಲ (ಕಾಯಿ ಗುಣಮಟ್ಟ ನಿಗಾ)',
          hi: 'अतिरिक्त मृदा उर्वरक की आवश्यकता नहीं (फल गुणवत्ता निगरानी)',
          en: 'No soil fertilizer rate recommended during active picking',
        },
        dueDate: '2026-12-06',
        explanation: {
          kn: 'ಮೊದಲ ಕಟಾವು ಹಂತದಲ್ಲಿ ಸಾರಜನಕ ಅಥವಾ ಹೆಚ್ಚುವರಿ ಗೊಬ್ಬರ ಹಾಕಿದರೆ ಟೊಮೇಟೊ ಮೃದುವಾಗಿ ಸಾಗಾಟ ಗುಣಮಟ್ಟ ಕಡಿಮೆಯಾಗುತ್ತದೆ.',
          hi: 'पहली तुड़ाई के समय अधिक उर्वरक या नाइट्रोजन देने से फल नरम पड़ सकते हैं और मंडी की शेल्फ-लाइफ घटती है।',
          en: 'Applying heavy soil fertilizer or nitrogen during active picking softens tomato fruit and reduces market shelf-life.',
        },
        soilFindingSummary: {
          kn: 'ಹಂತ: ಮೊದಲ ಕಟಾವಿಗೆ ಸಿದ್ಧ · ಗುಣಮಟ್ಟ ರಕ್ಷಣೆ ನಿಯಮ',
          hi: 'अवस्था: पहली तुड़ाई के लिए तैयार · गुणवत्ता संरक्षण नियम',
          en: 'Stage: First Picking Ready · Quality protection rule',
        },
        applicationMethod: {
          kn: 'ನಿಯಮಿತ ಲಘು ನೀರಾವರಿ ಮಾತ್ರ ಮುಂದುವರಿಸಿ; ಗೊಬ್ಬರ ಪ್ರಮಾಣ ನಿಲ್ಲಿಸಿ.',
          hi: 'केवल नियमित हल्की सिंचाई जारी रखें; उर्वरक मात्रा रोकें।',
          en: 'Continue light uniform watering only; pause chemical fertilizer doses.',
        },
        ratesPerAcre: null,
        noRateReason: {
          kn: 'ಈ ಬೆಳೆ ಹಂತಕ್ಕೆ ಯಾವುದೇ ಗೊಬ್ಬರ ದರ ಅನ್ವಯಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರಮಾಣವನ್ನು ತೋರಿಸಲಾಗಿಲ್ಲ.',
          hi: 'इस फ़सल अवस्था के लिए कोई उर्वरक दर लागू नहीं है, इसलिए मात्रा नहीं दिखाई गई है।',
          en: 'No reference application rate applies for this harvest stage, so no quantity is shown.',
        },
        isIllustrative: true,
        sourceLabel: TOMATO_SOURCE,
        reviewStatus: RULE_REVIEW_STATUS,
      };
    }

    if (inputs.cropStageId === 'stage-tomato-fruit-setting') {
      const lowK = kVal !== null && kVal < 140;
      const lowCa = caVal !== null && caVal < 800;

      if (lowK || lowCa || kVal === null || caVal === null) {
        return {
          ruleId: 'rule-tomato-fruit-sop-ca',
          taskTitle: {
            kn: 'SOP (0:0:50) + ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್ ವಿಭಜಿತ ಪೋಷಣೆ',
            hi: 'SOP (0:0:50) + कैल्शियम नाइट्रेट विभाजित पोषण',
            en: 'SOP (0:0:50) + Calcium Nitrate Split Feed',
          },
          productName: {
            kn: 'ಸಲ್ಫೇಟ್ ಆಫ್ ಪೊಟ್ಯಾಶ್ 0:0:50 ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್ (ಪ್ರತ್ಯೇಕವಾಗಿ)',
            hi: 'सल्फेट ऑफ पोटाश 0:0:50 और कैल्शियम नाइट्रेट (अलग-अलग)',
            en: 'Sulphate of Potash 0:0:50 & Calcium Nitrate (separate passes)',
          },
          dueDate: '2026-12-06',
          explanation: {
            kn: 'ಟೊಮೇಟೊ ಕಾಯಿ ಕಟ್ಟುವ ಹಂತದಲ್ಲಿ ಕಡಿಮೆ ಪೊಟ್ಯಾಶ್ (<140 ಕೆಜಿ/ಹೆ) ಮತ್ತು ಅಂಚಿನ ಕ್ಯಾಲ್ಸಿಯಂ (<800 ppm) ಕಂಡುಬಂದಿರುವುದರಿಂದ ಕಾಯಿ ತೂಕ ಹೆಚ್ಚಿಸಲು ಮತ್ತು ತುದಿ ಕೊಳೆ ತಡೆಯಲು ಈ ನಿಯಮ ಹೊಂದಿಕೆಯಾಗಿದೆ.',
            hi: 'टमाटर के फल बनने की अवस्था में कम पोटाश (<140 किग्रा/हे) और सीमांत कैल्शियम (<800 ppm) के कारण फल का वजन बढ़ाने और सड़न रोकने हेतु यह नियम लागू हुआ है।',
            en: 'Matched to Tomato · Fruit Setting with low Potassium (<140 kg/ha) or marginal Calcium (<800 ppm): potash builds fruit weight and calcium guards against blossom-end rot.',
          },
          soilFindingSummary: {
            kn: `K: ${kVal ?? '—'} ಕೆಜಿ/ಹೆ · Ca: ${caVal ?? '—'} ppm · P: ${pVal ?? '—'} ಕೆಜಿ/ಹೆ`,
            hi: `K: ${kVal ?? '—'} किग्रा/हे · Ca: ${caVal ?? '—'} ppm · P: ${pVal ?? '—'} किग्रा/हे`,
            en: `K: ${kVal ?? '—'} kg/ha · Ca: ${caVal ?? '—'} ppm · P: ${pVal ?? '—'} kg/ha`,
          },
          applicationMethod: isDrip
            ? {
                kn: 'ಹನಿ ನೀರಾವರಿ ವೆಂಚುರಿ ಮೂಲಕ ಎರಡು ಪ್ರತ್ಯೇಕ ಚಕ್ರಗಳಲ್ಲಿ ನೀಡಿ (ಒಂದೇ ಡ್ರಮ್‌ನಲ್ಲಿ ಬೆರೆಸಬೇಡಿ).',
                hi: 'ड्रिप वेंचुरी के ज़रिए दो अलग चक्रों में दें (SOP और कैल्शियम एक टैंक में न मिलाएं)।',
                en: 'Deliver via drip venturi in two separate passes (never mix SOP and Calcium in one drum).',
              }
            : {
                kn: 'ಬೇರು ವಲಯದ ತೇವಾಂಶ ಇರುವ ಮಣ್ಣಿನಲ್ಲಿ ಪ್ರತ್ಯೇಕ ದಿನಗಳಲ್ಲಿ ಸಾಲುಗಳ ಪಕ್ಕ ಹಾಕಿ ನೀರು ಕೊಡಿ.',
                hi: 'नम मिट्टी में अलग-अलग दिनों में कतार के पास डालकर हल्की सिंचाई दें।',
                en: 'Apply along moist root-zone bands on separate days followed by light irrigation.',
              },
          ratesPerAcre: [
            {
              id: 'rate-sop',
              product: { kn: 'SOP (0:0:50)', hi: 'SOP (0:0:50)', en: 'SOP (0:0:50)' },
              ratePerAcre: 10,
              unit: { kn: 'ಕೆಜಿ', hi: 'किग्रा', en: 'kg' },
            },
            {
              id: 'rate-can',
              product: { kn: 'ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್', hi: 'कैल्शियम नाइट्रेट', en: 'Calcium Nitrate' },
              ratePerAcre: 5,
              unit: { kn: 'ಕೆಜಿ', hi: 'किग्रा', en: 'kg' },
            },
          ],
          isIllustrative: true,
          sourceLabel: TOMATO_SOURCE,
          reviewStatus: RULE_REVIEW_STATUS,
        };
      }

      return {
        ruleId: 'rule-tomato-fruit-maintenance',
        taskTitle: {
          kn: 'ಕಾಯಿ ಗುಣಮಟ್ಟಕ್ಕೆ ಲಘು SOP + ಬೋರಾನ್ ಪೋಷಣೆ',
          hi: 'फल गुणवत्ता के लिए हल्का SOP + बोरॉन पोषण',
          en: 'Light SOP + Boron Maintenance Feed',
        },
        productName: {
          kn: 'SOP (0:0:50) ಲಘು ಪ್ರಮಾಣ + ಬೋರಾನ್ 20% ಎಲೆ ಸಿಂಪಡಣೆ',
          hi: 'हल्का SOP (0:0:50) + बोरॉन 20% पर्णीय छिड़काव',
          en: 'Light SOP (0:0:50) + Solubor Boron 20% foliar spray',
        },
        dueDate: '2026-12-08',
        explanation: {
          kn: 'ಪೊಟ್ಯಾಶ್ ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ಸೂಕ್ತ ಮಟ್ಟದಲ್ಲಿರುವುದರಿಂದ ಕಾಯಿ ಸಿಪ್ಪೆ ಒಡೆಯದಂತೆ ಲಘು ಪೋಷಣೆ ಮಾತ್ರ ಸಾಕು.',
          hi: 'मिट्टी में पोटाश और कैल्शियम पर्याप्त होने के कारण फल की चमक और छिलके की मजबूती हेतु केवल हल्की खुराक पर्याप्त है।',
          en: 'Soil Potassium and Calcium are already adequate for fruit sizing; only a light maintenance potash + boron dose is matched.',
        },
        soilFindingSummary: {
          kn: `K: ${kVal} ಕೆಜಿ/ಹೆ (ಸೂಕ್ತ) · Ca: ${caVal} ppm (ಸೂಕ್ತ)`,
          hi: `K: ${kVal} किग्रा/हे (पर्याप्त) · Ca: ${caVal} ppm (पर्याप्त)`,
          en: `K: ${kVal} kg/ha (Adequate) · Ca: ${caVal} ppm (Adequate)`,
        },
        applicationMethod: {
          kn: 'ಸಂಜೆಯ ವೇಳೆ ಲಘು ಪೋಷಣೆ ಮತ್ತು ಎಲೆ ಸಿಂಪಡಣೆ.',
          hi: 'शाम के समय हल्की सिंचाई के साथ पोषण और पर्णीय छिड़काव।',
          en: 'Light root pass plus cool evening foliar spray on fruit clusters.',
        },
        ratesPerAcre: [
          {
            id: 'rate-sop-light',
            product: { kn: 'SOP (0:0:50)', hi: 'SOP (0:0:50)', en: 'SOP (0:0:50)' },
            ratePerAcre: 5,
            unit: { kn: 'ಕೆಜಿ', hi: 'किग्रा', en: 'kg' },
          },
          {
            id: 'rate-boron',
            product: { kn: 'ಬೋರಾನ್ 20%', hi: 'बोरॉन 20%', en: 'Boron 20%' },
            ratePerAcre: 200,
            unit: { kn: 'ಗ್ರಾಂ', hi: 'ग्राम', en: 'g' },
          },
        ],
        isIllustrative: true,
        sourceLabel: TOMATO_SOURCE,
        reviewStatus: RULE_REVIEW_STATUS,
      };
    }

    if (inputs.cropStageId === 'stage-tomato-flowering') {
      return {
        ruleId: 'rule-tomato-flowering-map-ca',
        taskTitle: {
          kn: 'ಹೂವು ಹಂತಕ್ಕೆ 12:61:00 (MAP) + ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್',
          hi: 'फूल अवस्था के लिए 12:61:00 (MAP) + कैल्शियम नाइट्रेट',
          en: '12:61:00 (MAP) + Calcium Nitrate for Flowering',
        },
        productName: {
          kn: 'ನೀರಿನಲ್ಲಿ ಕರಗುವ 12:61:00 ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್ (ಪ್ರತ್ಯೇಕ)',
          hi: 'जल-घुलनशील 12:61:00 और कैल्शियम नाइट्रेट (अलग चक्र)',
          en: 'Water-soluble 12:61:00 & Calcium Nitrate (separate passes)',
        },
        dueDate: '2026-12-06',
        explanation: {
          kn: 'ಹೂವು ಬಿಡುವ ಹಂತದಲ್ಲಿ ಹೂವು ಕಚ್ಚುವಿಕೆ ಮತ್ತು ಬೇರು ಬಲಕ್ಕೆ ರಂಜಕ ಹಾಗೂ ಕ್ಯಾಲ್ಸಿಯಂ ಪೂರೈಕೆ ಅಗತ್ಯ.',
          hi: 'फूल आने की अवस्था में फूल टिकने और जड़ की मज़बूती के लिए फॉस्फोरस और कैल्शियम उपयोगी हैं।',
          en: 'Matched to Tomato · Flowering stage to support blossom set and strong flower stalks.',
        },
        soilFindingSummary: {
          kn: `P: ${pVal ?? '—'} ಕೆಜಿ/ಹೆ · Ca: ${caVal ?? '—'} ppm`,
          hi: `P: ${pVal ?? '—'} किग्रा/हे · Ca: ${caVal ?? '—'} ppm`,
          en: `P: ${pVal ?? '—'} kg/ha · Ca: ${caVal ?? '—'} ppm`,
        },
        applicationMethod: isDrip
          ? {
              kn: 'ಹನಿ ನೀರಾವರಿ ಮೂಲಕ ಪ್ರತ್ಯೇಕ ದಿನಗಳಲ್ಲಿ ನೀಡಿ.',
              hi: 'ड्रिप सिंचाई से अलग-अलग दिनों में दें।',
              en: 'Inject via drip fertigation on separate days.',
            }
          : {
              kn: 'ತೇವಾಂಶವಿರುವ ಬೇರು ವಲಯದ ಬಳಿ ಹಾಕಿ ಲಘು ನೀರು ಹರಿಸಿ.',
              hi: 'नम जड़ क्षेत्र के पास डालकर हल्की सिंचाई करें।',
              en: 'Band near moist root zone and follow with light irrigation.',
            },
        ratesPerAcre: [
          {
            id: 'rate-map',
            product: { kn: '12:61:00 (MAP)', hi: '12:61:00 (MAP)', en: '12:61:00 (MAP)' },
            ratePerAcre: 6,
            unit: { kn: 'ಕೆಜಿ', hi: 'किग्रा', en: 'kg' },
          },
          {
            id: 'rate-can-flw',
            product: { kn: 'ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್', hi: 'कैल्शियम नाइट्रेट', en: 'Calcium Nitrate' },
            ratePerAcre: 4,
            unit: { kn: 'ಕೆಜಿ', hi: 'किग्रा', en: 'kg' },
          },
        ],
        isIllustrative: true,
        sourceLabel: TOMATO_SOURCE,
        reviewStatus: RULE_REVIEW_STATUS,
      };
    }

    // Vegetative & Staking
    const lowN = nVal !== null && nVal < 280;
    return {
      ruleId: 'rule-tomato-vegetative-npk',
      taskTitle: {
        kn: 'ಬೆಳವಣಿಗೆ ಹಂತಕ್ಕೆ ಸಮತೋಲಿತ 19:19:19 ಪೋಷಣೆ',
        hi: 'वानस्पतिक अवस्था के लिए संतुलित 19:19:19 पोषण',
        en: 'Balanced 19:19:19 Vegetative Feed',
      },
      productName: {
        kn: 'ನೀರಿನಲ್ಲಿ ಕರಗುವ 19:19:19 NPK ಗೊಬ್ಬರ',
        hi: 'जल-घुलनशील 19:19:19 NPK उर्वरक',
        en: 'Water-soluble 19:19:19 NPK fertilizer',
      },
      dueDate: '2026-12-06',
      explanation: lowN
        ? {
            kn: 'ಬೆಳವಣಿಗೆ ಹಂತದಲ್ಲಿ ಸಾರಜನಕ ಕಡಿಮೆ (<280 ಕೆಜಿ/ಹೆ) ಇರುವುದರಿಂದ ಆರೋಗ್ಯಕರ ಕೊಂಬೆ ಮತ್ತು ಎಲೆ ಬೆಳವಣಿಗೆಗೆ ಸಮತೋಲಿತ NPK ಹೊಂದಿಕೆಯಾಗಿದೆ.',
            hi: 'वानस्पतिक अवस्था में नाइट्रोजन कम (<280 किग्रा/हे) होने के कारण स्वस्थ शाखाओं और पत्तियों हेतु संतुलित 19:19:19 लागू हुआ है।',
            en: 'Matched to Tomato · Vegetative stage with low/moderate Nitrogen (<280 kg/ha) to build sturdy canopy growth.',
          }
        : {
            kn: 'ಬೆಳವಣಿಗೆ ಹಂತದಲ್ಲಿ ಸಮನಾದ ಕೊಂಬೆ ಬೆಳವಣಿಗೆಗೆ ಲಘು ಸಮತೋಲಿತ NPK ಪೋಷಣೆ.',
            hi: 'वानस्पतिक अवस्था में समान वृद्धि के लिए हल्का संतुलित 19:19:19 पोषण।',
            en: 'Matched to Tomato · Vegetative stage with adequate soil Nitrogen: use a lighter balanced NPK pass.',
          },
      soilFindingSummary: {
        kn: `N: ${nVal ?? '—'} ಕೆಜಿ/ಹೆ · P: ${pVal ?? '—'} ಕೆಜಿ/ಹೆ · K: ${kVal ?? '—'} ಕೆಜಿ/ಹೆ`,
        hi: `N: ${nVal ?? '—'} किग्रा/हे · P: ${pVal ?? '—'} किग्रा/हे · K: ${kVal ?? '—'} किग्रा/हे`,
        en: `N: ${nVal ?? '—'} kg/ha · P: ${pVal ?? '—'} kg/ha · K: ${kVal ?? '—'} kg/ha`,
      },
      applicationMethod: isDrip
        ? {
            kn: 'ಹನಿ ನೀರಾವರಿ ವೆಂಚುರಿ ಮೂಲಕ ವಾರದಲ್ಲಿ 2 ವಿಭಜಿತ ಹಂತಗಳಲ್ಲಿ ನೀಡಿ.',
            hi: 'ड्रिप वेंचुरी से सप्ताह में 2 विभाजित खुराकों में दें।',
            en: 'Apply through drip venturi in 2 split weekly passes.',
          }
        : {
            kn: 'ತೇವಾಂಶವಿರುವ ಮಣ್ಣಿನಲ್ಲಿ ಸಸಿಗಳ ಪಕ್ಕ ಹಾಕಿ ಮಣ್ಣು ಮುಚ್ಚಿ.',
            hi: 'नम मिट्टी में पौधों के पास डालकर मिट्टी चढ़ाएं।',
            en: 'Side-dress along moist beds and cover lightly with soil.',
          },
      ratesPerAcre: [
        {
          id: 'rate-191919',
          product: { kn: '19:19:19 NPK', hi: '19:19:19 NPK', en: '19:19:19 NPK' },
          ratePerAcre: lowN ? 10 : 6,
          unit: { kn: 'ಕೆಜಿ', hi: 'किग्रा', en: 'kg' },
        },
      ],
      isIllustrative: true,
      sourceLabel: TOMATO_SOURCE,
      reviewStatus: RULE_REVIEW_STATUS,
    };
  }

  // RAGI RULES (Mandya)
  const nVal = inputs.soil.n;
  const znVal = inputs.soil.zn;
  const ocVal = inputs.soil.oc;

  if (inputs.cropStageId === 'stage-ragi-maturity') {
    return {
      ruleId: 'rule-ragi-maturity-hold',
      taskTitle: {
        kn: 'ಬಲಿಯುವಿಕೆ ಹಂತದಲ್ಲಿ ರಾಸಾಯನಿಕ ಗೊಬ್ಬರ ನಿಲ್ಲಿಸಿ (ಕಟಾವಿನ ನಂತರ ಕಾಂಪೋಸ್ಟ್)',
        hi: 'परिपक्वता अवस्था में रासायनिक खाद बंद करें (कटाई बाद गोबर खाद)',
        en: 'Stop Chemical Fertilizer at Maturity (Plan Post-Harvest Compost)',
      },
      productName: {
        kn: 'ಪ್ರಸ್ತುತ ಬೆಳೆಗೆ ಯಾವುದೇ ರಾಸಾಯನಿಕ ಗೊಬ್ಬರ ದರ ಇಲ್ಲ',
        hi: 'वर्तमान फ़सल के लिए कोई रासायनिक उर्वरक दर लागू नहीं',
        en: 'No chemical fertilizer application rate for mature ragi',
      },
      dueDate: '2026-12-28',
      explanation: {
        kn: 'ರಾಗಿ ಬಲಿಯುವಿಕೆ ಮತ್ತು ಕಟಾವು ಹಂತದಲ್ಲಿ ಗೊಬ್ಬರ ಹಾಕುವುದರಿಂದ ಇಳುವರಿ ಹೆಚ್ಚುವುದಿಲ್ಲ. ಕಟಾವಿನ ನಂತರ ಕಡಿಮೆ ಸಾವಯವ ಇಂಗಾಲ ಸುಧಾರಿಸಲು ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ಯೋಜಿಸಿ.',
        hi: 'परिपक्वता और कटाई की अवस्था में रासायनिक खाद से लाभ नहीं होता। कटाई के बाद जैविक कार्बन बढ़ाने हेतु गोबर खाद की योजना बनाएं।',
        en: 'Fertilizing mature ragi does not increase grain weight. Hold chemical inputs now and plan organic manure after harvest if Organic Carbon is low.',
      },
      soilFindingSummary: {
        kn: `ಹಂತ: ಬಲಿಯುವಿಕೆ · ಸಾವಯವ ಇಂಗಾಲ: ${ocVal ?? '—'}%`,
        hi: `अवस्था: परिपक्वता · जैविक कार्बन: ${ocVal ?? '—'}%`,
        en: `Stage: Maturity & Harvest · Organic Carbon: ${ocVal ?? '—'}%`,
      },
      applicationMethod: {
        kn: 'ಕಟಾವು ಮುಗಿಯುವವರೆಗೆ ಗೊಬ್ಬರ ಹಾಕಬೇಡಿ.',
        hi: 'कटाई पूरी होने तक कोई उर्वरक न डालें।',
        en: 'Withhold fertilizer until harvest is completed.',
      },
      ratesPerAcre: null,
      noRateReason: {
        kn: 'ಕಟಾವು ಹಂತದ ರಾಗಿಗೆ ಯಾವುದೇ ಗೊಬ್ಬರ ದರ ಅನ್ವಯಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರಮಾಣವನ್ನು ತೋರಿಸಲಾಗಿಲ್ಲ.',
        hi: 'कटाई अवस्था की रागी के लिए कोई उर्वरक दर लागू नहीं है, इसलिए मात्रा नहीं दिखाई गई है।',
        en: 'No fertilizer application rate applies at harvest maturity, so no quantity is calculated.',
      },
      isIllustrative: true,
      sourceLabel: RAGI_SOURCE,
      reviewStatus: RULE_REVIEW_STATUS,
    };
  }

  if (inputs.cropStageId === 'stage-ragi-earhead') {
    const lowN = nVal !== null && nVal < 280;
    const lowZn = znVal !== null && znVal < 0.6;

    if (lowN || lowZn || nVal === null || znVal === null) {
      return {
        ruleId: 'rule-ragi-earhead-urea-zn',
        taskTitle: {
          kn: '1% ಯೂರಿಯಾ + 0.5% ಜಿಂಕ್ ಸಲ್ಫೇಟ್ ಎಲೆ ಸಿಂಪಡಣೆ',
          hi: '1% यूरिया + 0.5% जिंक सल्फेट पर्णीय पोषण',
          en: '1% Urea + 0.5% Zinc Sulphate Foliar Boost',
        },
        productName: {
          kn: 'ಯೂರಿಯಾ + ಜಿಂಕ್ ಸಲ್ಫೇಟ್ (0.25% ಸುಣ್ಣದೊಂದಿಗೆ ಸಮತೋಲಿತ)',
          hi: 'कम-बायूरेट यूरिया + जिंक सल्फेट (0.25% चूने के साथ संतुलित)',
          en: 'Low-biuret Urea + Zinc Sulphate (neutralized with 0.25% lime)',
        },
        dueDate: '2026-12-05',
        explanation: {
          kn: 'ರಾಗಿ ತೆನೆ ಮತ್ತು ಕಾಳು ತುಂಬುವ ಹಂತದಲ್ಲಿ ಮಣ್ಣಿನ ಸಾರಜನಕ (<280 ಕೆಜಿ/ಹೆ) ಮತ್ತು ಜಿಂಕ್ (<0.60 ppm) ಕಡಿಮೆ ಇರುವುದರಿಂದ, ಒಣ ಹವೆಯಲ್ಲಿ ಕಾಳು ತೂಕ ಹೆಚ್ಚಿಸಲು ಎಲೆ ಸಿಂಪಡಣೆ ನಿಯಮ ಹೊಂದಿಕೆಯಾಗಿದೆ.',
          hi: 'रागी के बाली व दाना भरने की अवस्था में कम नाइट्रोजन (<280 किग्रा/हे) और जिंक (<0.60 ppm) के कारण सूखे अंतराल में दाना वजन बढ़ाने हेतु पर्णीय छिड़काव नियम लागू हुआ है।',
          en: 'Matched to Ragi · Earhead & Grain Filling with low Nitrogen (<280 kg/ha) or Zinc (<0.60 ppm): foliar nutrition feeds filling grains efficiently under dry-spell conditions.',
        },
        soilFindingSummary: {
          kn: `N: ${nVal ?? '—'} ಕೆಜಿ/ಹೆ · Zn: ${znVal ?? '—'} ppm · OC: ${ocVal ?? '—'}%`,
          hi: `N: ${nVal ?? '—'} किग्रा/हे · Zn: ${znVal ?? '—'} ppm · OC: ${ocVal ?? '—'}%`,
          en: `N: ${nVal ?? '—'} kg/ha · Zn: ${znVal ?? '—'} ppm · OC: ${ocVal ?? '—'}%`,
        },
        applicationMethod: {
          kn: 'ಪೂರಕ ನೀರಾವರಿ ನೀಡಿದ ಮರುದಿನ ಬೆಳಿಗ್ಗೆ ಎಕರೆಗೆ 200 ಲೀ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಎಲೆ ಸಿಂಪಡಣೆ ಮಾಡಿ.',
          hi: 'पूरक सिंचाई के अगली सुबह 200 लीटर पानी प्रति एकड़ में घोलकर पर्णीय छिड़काव करें।',
          en: 'Spray early morning right after supplemental irrigation in 200 L water/acre.',
        },
        ratesPerAcre: [
          {
            id: 'rate-ragi-urea-foliar',
            product: { kn: 'ಯೂರಿಯಾ (1% ಎಲೆ ಸಿಂಪಡಣೆ)', hi: 'यूरिया (1% पर्णीय)', en: 'Urea (1% foliar)' },
            ratePerAcre: 2,
            unit: { kn: 'ಕೆಜಿ', hi: 'किग्रा', en: 'kg' },
          },
          {
            id: 'rate-ragi-zn',
            product: {
              kn: 'ಜಿಂಕ್ ಸಲ್ಫೇಟ್ (0.5%)',
              hi: 'जिंक सल्फेट (0.5%)',
              en: 'Zinc Sulphate (0.5%)',
            },
            ratePerAcre: 1,
            unit: { kn: 'ಕೆಜಿ', hi: 'किग्रा', en: 'kg' },
          },
        ],
        isIllustrative: true,
        sourceLabel: RAGI_SOURCE,
        reviewStatus: RULE_REVIEW_STATUS,
      };
    }

    return {
      ruleId: 'rule-ragi-earhead-balanced',
      taskTitle: {
        kn: 'ಕಾಳು ತುಂಬುವಿಕೆಗೆ 1% ಪೊಟ್ಯಾಸಿಯಂ ನೈಟ್ರೇಟ್ (13:0:45) ಲಘು ಸಿಂಪಡಣೆ',
        hi: 'दाना भरने हेतु 1% पोटेशियम नाइट्रेट (13:0:45) हल्का छिड़काव',
        en: '1% Potassium Nitrate (13:0:45) Grain-Fill Support',
      },
      productName: {
        kn: 'ನೀರಿನಲ್ಲಿ ಕರಗುವ 13:0:45 (ಪೊಟ್ಯಾಸಿಯಂ ನೈಟ್ರೇಟ್)',
        hi: 'जल-घुलनशील 13:0:45 (पोटेशियम नाइट्रेट)',
        en: 'Water-soluble 13:0:45 (Potassium Nitrate)',
      },
      dueDate: '2026-12-07',
      explanation: {
        kn: 'ಮಣ್ಣಿನ ಸಾರಜನಕ ಮತ್ತು ಜಿಂಕ್ ಸಮರ್ಪಕವಾಗಿರುವುದರಿಂದ ಕಾಳು ಗಟ್ಟಿಯಾಗಲು ಲಘು 13:0:45 ಎಲೆ ಸಿಂಪಡಣೆ ಸಾಕು.',
        hi: 'नाइट्रोजन और जिंक पर्याप्त स्तर पर हैं; दाने की चमक और वजन हेतु हल्का 13:0:45 पर्णीय छिड़काव पर्याप्त है।',
        en: 'Soil Nitrogen and Zinc are adequate; matched to a light 13:0:45 foliar pass to support uniform grain weight.',
      },
      soilFindingSummary: {
        kn: `N: ${nVal} ಕೆಜಿ/ಹೆ (ಸೂಕ್ತ) · Zn: ${znVal} ppm (ಸೂಕ್ತ)`,
        hi: `N: ${nVal} किग्रा/हे (पर्याप्त) · Zn: ${znVal} ppm (पर्याप्त)`,
        en: `N: ${nVal} kg/ha (Adequate) · Zn: ${znVal} ppm (Adequate)`,
      },
      applicationMethod: {
        kn: 'ಬೆಳಗಿನ ವೇಳೆ 200 ಲೀ ನೀರಿನಲ್ಲಿ ಬೆರೆಸಿ ಎಲೆಗಳಿಗೆ ಸಿಂಪಡಿಸಿ.',
        hi: 'सुबह के समय 200 लीटर पानी प्रति एकड़ में घोलकर छिड़काव करें।',
        en: 'Morning foliar spray mixed in 200 L water per acre.',
      },
      ratesPerAcre: [
        {
          id: 'rate-ragi-kno3',
          product: { kn: '13:0:45 (KNO3)', hi: '13:0:45 (KNO3)', en: '13:0:45 (KNO3)' },
          ratePerAcre: 2,
          unit: { kn: 'ಕೆಜಿ', hi: 'किग्रा', en: 'kg' },
        },
      ],
      isIllustrative: true,
      sourceLabel: RAGI_SOURCE,
      reviewStatus: RULE_REVIEW_STATUS,
    };
  }

  if (inputs.cropStageId === 'stage-ragi-booting') {
    const lowZn = znVal !== null && znVal < 0.6;
    return {
      ruleId: 'rule-ragi-booting-support',
      taskTitle: {
        kn: 'ಗರ್ಭ ಮತ್ತು ಹೂವು ಹಂತಕ್ಕೆ ಜಿಂಕ್ ಸಲ್ಫೇಟ್ + ಲಘು ಯೂರಿಯಾ ಸಿಂಪಡಣೆ',
        hi: 'गभोट व फूल अवस्था के लिए जिंक सल्फेट + हल्का यूरिया छिड़काव',
        en: 'Booting-Stage Zinc + Light Urea Foliar Support',
      },
      productName: {
        kn: 'ಜಿಂಕ್ ಸಲ್ಫೇಟ್ 0.5% + ಯೂರಿಯಾ 1%',
        hi: 'जिंक सल्फेट 0.5% + यूरिया 1%',
        en: 'Zinc Sulphate 0.5% + Urea 1%',
      },
      dueDate: '2026-12-06',
      explanation: lowZn
        ? {
            kn: 'ತೆನೆ ಹೊರಬರುವ ಮುನ್ನ ಜಿಂಕ್ ಕೊರತೆ (<0.60 ppm) ಸರಿಪಡಿಸುವುದರಿಂದ ಉದ್ದವಾದ ಆರೋಗ್ಯಕರ ತೆನೆಗಳು ಮೂಡುತ್ತವೆ.',
            hi: 'बाली निकलने से पहले जिंक की कमी (<0.60 ppm) सुधारने से लंबी और स्वस्थ बालियां बनती हैं।',
            en: 'Correcting Zinc deficiency (<0.60 ppm) at booting improves panicle emergence and finger length.',
          }
        : {
            kn: 'ಹೂವು ಮತ್ತು ತೆನೆ ಹೊರಬರುವ ಹಂತದಲ್ಲಿ ಸಮನಾದ ಪೋಷಣೆಗೆ ಲಘು ಎಲೆ ಸಿಂಪಡಣೆ.',
            hi: 'फूल और बाली निकलते समय संतुलित पोषण हेतु हल्का पर्णीय छिड़काव।',
            en: 'Light foliar support during booting and early panicle emergence.',
          },
      soilFindingSummary: {
        kn: `N: ${nVal ?? '—'} ಕೆಜಿ/ಹೆ · Zn: ${znVal ?? '—'} ppm`,
        hi: `N: ${nVal ?? '—'} किग्रा/हे · Zn: ${znVal ?? '—'} ppm`,
        en: `N: ${nVal ?? '—'} kg/ha · Zn: ${znVal ?? '—'} ppm`,
      },
      applicationMethod: {
        kn: 'ಬೆಳಗಿನ ತಂಪು ವೇಳೆಯಲ್ಲಿ ಎಲೆ ಸಿಂಪಡಣೆ ಮಾಡಿ.',
        hi: 'सुबह के ठंडे समय में पर्णीय छिड़काव करें।',
        en: 'Apply as a cool morning foliar spray.',
      },
      ratesPerAcre: [
        {
          id: 'rate-boot-zn',
          product: { kn: 'ಜಿಂಕ್ ಸಲ್ಫೇಟ್', hi: 'जिंक सल्फेट', en: 'Zinc Sulphate' },
          ratePerAcre: lowZn ? 1 : 0.5,
          unit: { kn: 'ಕೆಜಿ', hi: 'किग्रा', en: 'kg' },
        },
        {
          id: 'rate-boot-urea',
          product: { kn: 'ಯೂರಿಯಾ (1%)', hi: 'यूरिया (1%)', en: 'Urea (1%)' },
          ratePerAcre: 2,
          unit: { kn: 'ಕೆಜಿ', hi: 'किग्रा', en: 'kg' },
        },
      ],
      isIllustrative: true,
      sourceLabel: RAGI_SOURCE,
      reviewStatus: RULE_REVIEW_STATUS,
    };
  }

  // Tillering stage
  const lowN = nVal !== null && nVal < 280;
  return {
    ruleId: 'rule-ragi-tillering-urea',
    taskTitle: {
      kn: 'ಕವಲು ಒಡೆಯುವ ಹಂತಕ್ಕೆ ಯೂರಿಯಾ ಮೇಲುಗೊಬ್ಬರ',
      hi: 'कल्ले फूटने की अवस्था में यूरिया टॉप-ड्रेसिंग',
      en: 'Tillering-Stage Urea Top-Dressing',
    },
    productName: {
      kn: 'ನೀಮ್-ಕೋಟೆಡ್ ಯೂರಿಯಾ',
      hi: 'नीम-कोटेड यूरिया',
      en: 'Neem-coated Urea',
    },
    dueDate: '2026-12-06',
    explanation: lowN
      ? {
          kn: 'ಕವಲು ಒಡೆಯುವ ಹಂತದಲ್ಲಿ ಮಣ್ಣಿನ ಸಾರಜನಕ ಕಡಿಮೆ (<280 ಕೆಜಿ/ಹೆ) ಇರುವುದರಿಂದ ಹೆಚ್ಚಿನ ತೆನೆ ಕವಲುಗಳಿಗೆ ಯೂರಿಯಾ ಮೇಲುಗೊಬ್ಬರ ಹೊಂದಿಕೆಯಾಗಿದೆ.',
          hi: 'कल्ले फूटते समय मिट्टी में नाइट्रोजन कम (<280 किग्रा/हे) होने से अधिक बालियों हेतु यूरिया टॉप-ड्रेसिंग लागू हुई है।',
          en: 'Matched to Ragi · Tillering with low Nitrogen (<280 kg/ha) to promote productive tillers when soil is moist.',
        }
      : {
          kn: 'ಸಾರಜನಕ ಸಮರ್ಪಕವಾಗಿರುವುದರಿಂದ ಕವಲು ಬೆಳವಣಿಗೆಗೆ ಕಡಿಮೆ ಪ್ರಮಾಣದ ಯೂರಿಯಾ ಸಾಕು.',
          hi: 'मिट्टी में नाइट्रोजन पर्याप्त होने से कल्ले फूटने हेतु हल्की यूरिया खुराक पर्याप्त है।',
          en: 'Soil Nitrogen is adequate; a lighter top-dress avoids overly lush growth that attracts blast.',
        },
    soilFindingSummary: {
      kn: `N: ${nVal ?? '—'} ಕೆಜಿ/ಹೆ · OC: ${ocVal ?? '—'}%`,
      hi: `N: ${nVal ?? '—'} किग्रा/हे · OC: ${ocVal ?? '—'}%`,
      en: `N: ${nVal ?? '—'} kg/ha · OC: ${ocVal ?? '—'}%`,
    },
    applicationMethod: {
      kn: 'ಮಳೆ ಅಥವಾ ನೀರಾವರಿ ನಂತರ ತೇವಾಂಶವಿರುವ ಮಣ್ಣಿನಲ್ಲಿ ಸಾಲುಗಳ ನಡುವೆ ಹಾಕಿ.',
      hi: 'बारिश या सिंचाई के बाद नम मिट्टी में कतारों के बीच डालें।',
      en: 'Top-dress between rows only after rain or protective irrigation when soil is moist.',
    },
    ratesPerAcre: [
      {
        id: 'rate-tillering-urea',
        product: { kn: 'ನೀಮ್-ಕೋಟೆಡ್ ಯೂರಿಯಾ', hi: 'नीम-कोटेड यूरिया', en: 'Neem-coated Urea' },
        ratePerAcre: lowN ? 22 : 12,
        unit: { kn: 'ಕೆಜಿ', hi: 'किग्रा', en: 'kg' },
      },
    ],
    isIllustrative: true,
    sourceLabel: RAGI_SOURCE,
    reviewStatus: RULE_REVIEW_STATUS,
  };
}
