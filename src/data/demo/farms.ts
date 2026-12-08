import type { CropStageOption, FarmId, FarmProfile, FarmUserEdits } from './types';

export const FARM_IDS = {
  LAKSHMI: 'farm-kolar-lakshmi-tomato',
  RAVI: 'farm-mandya-ravi-ragi',
} as const satisfies Record<string, FarmId>;

export const DEFAULT_FARM_ID: FarmId = FARM_IDS.LAKSHMI;

export function createEmptyFarmEdits(): FarmUserEdits {
  return {
    completedTaskIds: [],
    irrigationLog: [],
    issueStatusOverrides: {},
    checkedSymptomsByIssue: {},
    customObservations: [],
  };
}

export const DEMO_FARMS: readonly FarmProfile[] = [
  {
    id: FARM_IDS.LAKSHMI,
    cropId: 'crop-tomato',
    districtId: 'district-kolar',
    primaryMarketId: 'market-kolar-apmc',
    primaryVarietyId: 'var-tomato-arka-rakshak',
    primaryUnitId: 'unit-quintal',
    defaultIrrigationMethodId: 'irr-drip',
    farmerName: {
      kn: 'ಲಕ್ಷ್ಮಿ ದೇವಿ',
      hi: 'लक्ष्मी देवी',
      en: 'Lakshmi Devi',
    },
    shortSwitchLabel: {
      kn: 'ಲಕ್ಷ್ಮಿ · ಕೋಲಾರ ಟೊಮೇಟೊ (2 ಎಕರೆ)',
      hi: 'लक्ष्मी · कोलार टमाटर (2 एकड़)',
      en: 'Lakshmi · Kolar Tomato (2 ac)',
    },
    district: {
      kn: 'ಕೋಲಾರ',
      hi: 'कोलार',
      en: 'Kolar',
    },
    taluk: {
      kn: 'ಮಾಲೂರು ತಾಲ್ಲೂಕು',
      hi: 'मालूर तालुक',
      en: 'Malur Taluk',
    },
    village: {
      kn: 'ಟೇಕಲ್ ಕ್ರಾಸ್',
      hi: 'टेकल क्रॉस',
      en: 'Tekal Cross',
    },
    areaAcres: 2,
    cropName: {
      kn: 'ಟೊಮೇಟೊ',
      hi: 'टमाटर',
      en: 'Tomato',
    },
    variety: {
      kn: 'ಅರ್ಕಾ ರಕ್ಷಕ್ F1 ಹೈಬ್ರಿಡ್',
      hi: 'अर्का रक्षक F1 हाइब्रिड',
      en: 'Arka Rakshak F1 Hybrid',
    },
    sowingDate: '2026-10-05',
    sowingActionLabel: {
      kn: 'ನಾಟಿ ಮಾಡಿದ ದಿನಾಂಕ',
      hi: 'रोपाई की तिथि',
      en: 'Transplanted',
    },
    defaultCropStageId: 'stage-tomato-fruit-setting',
    cropStageOptions: [
      {
        id: 'stage-tomato-vegetative',
        label: {
          kn: 'ಬೆಳವಣಿಗೆ ಮತ್ತು ಗೂಟ ಕಟ್ಟುವ ಹಂತ',
          hi: 'वानस्पतिक वृद्धि और सहारा देना',
          en: 'Vegetative & Staking',
        },
      },
      {
        id: 'stage-tomato-flowering',
        label: {
          kn: 'ಹೂವು ಬಿಡುವ ಹಂತ',
          hi: 'फूल आने की अवस्था',
          en: 'Flowering',
        },
      },
      {
        id: 'stage-tomato-fruit-setting',
        label: {
          kn: 'ಕಾಯಿ ಕಟ್ಟುವಿಕೆ ಮತ್ತು ಬೆಳವಣಿಗೆ ಹಂತ',
          hi: 'फल बनने और आकार बढ़ने की अवस्था',
          en: 'Fruit Setting & Early Sizing',
        },
      },
      {
        id: 'stage-tomato-first-picking',
        label: {
          kn: 'ಮೊದಲ ಕಟಾವಿಗೆ ಸಿದ್ಧ',
          hi: 'पहली तुड़ाई के लिए तैयार',
          en: 'First Picking Ready',
        },
      },
    ],
    heroImageSrc: '/images/kolar-tomato-drip.jpg',
    heroImageAlt: {
      kn: 'ಕೋಲಾರದಲ್ಲಿನ ಲಕ್ಷ್ಮಿ ದೇವಿಯವರ 2 ಎಕರೆ ಹನಿ ನೀರಾವರಿ ಟೊಮೇಟೊ ತೋಟ',
      hi: 'कोलार में लक्ष्मी देवी का 2 एकड़ ड्रिप सिंचित टमाटर का खेत',
      en: 'Lakshmi Devi’s 2-acre staked tomato plot in Kolar with inline drip laterals along red sandy loam beds',
    },
    waterSourceSummary: {
      kn: 'ಕೊಳವೆ ಬಾವಿ (420 ಅಡಿ) + 10,000 ಲೀ. ಟ್ಯಾಂಕ್',
      hi: 'बोरवेल (420 फीट) + 10,000 ली. टैंक',
      en: 'Borewell (420 ft) + 10,000 L holding tank',
    },
    soilReport: {
      id: 'soil-kolar-2026-11-18',
      labName: {
        kn: 'ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ, ಕೋಲಾರ ಮಣ್ಣು ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯ',
        hi: 'कृषि विज्ञान केंद्र, कोलार मृदा परीक्षण प्रयोगशाला',
        en: 'KVK Kolar Soil Testing Lab',
      },
      reportDate: '2026-11-18',
      sampleDepth: {
        kn: '0–15 ಸೆಂ.ಮೀ ಬೇರು ವಲಯದ ಮಣ್ಣಿನ ಮಾದರಿ',
        hi: '0–15 सेमी जड़ क्षेत्र का मिश्रित नमूना',
        en: '0–15 cm root zone composite',
      },
      soilType: {
        kn: 'ಕೆಂಪು ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು',
        hi: 'लाल बलुई दोमट मिट्टी',
        en: 'Red sandy loam',
      },
      ph: 6.7,
      ecDsM: 0.42,
      organicCarbonPct: 0.58,
      summary: {
        kn: 'ಟೊಮೇಟೊಗೆ ಮಣ್ಣಿನ pH ಮತ್ತು ಲವಣಾಂಶ ಉತ್ತಮವಾಗಿದೆ; ಆದರೆ ಕಾಯಿ ಬೆಳವಣಿಗೆ ಹಂತದಲ್ಲಿ ಪೊಟ್ಯಾಶ್ ಕಡಿಮೆ (118 ಕೆಜಿ/ಹೆ) ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ಅಂಚಿನಲ್ಲಿದೆ.',
        hi: 'हाइब्रिड टमाटर के लिए मिट्टी का pH और लवणता आदर्श है, लेकिन फल बढ़ने की अवस्था में पोटाश कम (118 किग्रा/हे) और कैल्शियम सीमांत स्तर पर है।',
        en: 'Soil pH and salinity are ideal for hybrid tomato, but Potassium is low (118 kg/ha) and Calcium is marginal as fruit sizing ramps up.',
      },
      metrics: [
        {
          id: 'ph',
          label: { kn: 'ಮಣ್ಣಿನ pH', hi: 'मिट्टी का pH', en: 'Soil pH' },
          value: '6.7',
          numericValue: 6.7,
          editable: true,
          unit: { kn: 'pH', hi: 'pH', en: 'pH' },
          level: 'optimal',
          optimalRange: { kn: '6.0–7.0', hi: '6.0–7.0', en: '6.0–7.0' },
          note: {
            kn: 'ಪೋಷಕಾಂಶ ಹೀರಿಕೊಳ್ಳಲು ಸೂಕ್ತ ಮಟ್ಟ.',
            hi: 'संतुलित पोषक तत्व अवशोषण के लिए आदर्श सीमा।',
            en: 'Neutral range supports steady nutrient uptake.',
          },
        },
        {
          id: 'ec',
          label: {
            kn: 'ವಿದ್ಯುತ್ ವಾಹಕತೆ (EC)',
            hi: 'विद्युत चालकता (EC)',
            en: 'Electrical Conductivity (EC)',
          },
          value: '0.42',
          numericValue: 0.42,
          editable: false,
          unit: { kn: 'dS/m', hi: 'dS/m', en: 'dS/m' },
          level: 'optimal',
          optimalRange: { kn: '< 1.0', hi: '< 1.0', en: '< 1.0' },
          note: {
            kn: 'ಕಡಿಮೆ ಲವಣಾಂಶ; ಹನಿ ನೀರಾವರಿ ಗೊಬ್ಬರಕ್ಕೆ ಸುರಕ್ಷಿತ.',
            hi: 'कम लवण स्तर; ड्रिप फर्टिगेशन के लिए सुरक्षित।',
            en: 'Low salt load; safe for drip fertigation.',
          },
        },
        {
          id: 'oc',
          label: { kn: 'ಸಾವಯವ ಇಂಗಾಲ', hi: 'जैविक कार्बन', en: 'Organic Carbon' },
          value: '0.58',
          numericValue: 0.58,
          editable: true,
          unit: { kn: '%', hi: '%', en: '%' },
          level: 'medium',
          optimalRange: { kn: '0.50–0.75%', hi: '0.50–0.75%', en: '0.50–0.75%' },
          note: {
            kn: 'ನಾಟಿಗೂ ಮುನ್ನ ಹಾಕಿದ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರದಿಂದ ಮಧ್ಯಮ ಮಟ್ಟದಲ್ಲಿದೆ.',
            hi: 'रोपाई से पहले डाली गई गोबर खाद से पर्याप्त स्तर।',
            en: 'Adequate from pre-bed FYM application.',
          },
        },
        {
          id: 'n',
          label: {
            kn: 'ಲಭ್ಯವಿರುವ ಸಾರಜನಕ (N)',
            hi: 'उपलब्ध नाइट्रोजन (N)',
            en: 'Available Nitrogen (N)',
          },
          value: '265',
          numericValue: 265,
          editable: true,
          unit: { kn: 'ಕೆಜಿ/ಹೆ', hi: 'किग्रा/हे', en: 'kg/ha' },
          level: 'medium',
          optimalRange: { kn: '280–560', hi: '280–560', en: '280–560' },
          note: {
            kn: 'ಮಧ್ಯಮ; ಕಾಯಿ ಮೃದುವಾಗದಂತೆ ಹೆಚ್ಚು ಸಾರಜನಕ ಬೇಡ.',
            hi: 'मध्यम स्तर; फल नरम न पड़ें इसके लिए अतिरिक्त नाइट्रोजन से बचें।',
            en: 'Moderate; avoid excess N now to prevent soft fruit.',
          },
        },
        {
          id: 'p',
          label: {
            kn: 'ಲಭ್ಯವಿರುವ ರಂಜಕ (P)',
            hi: 'उपलब्ध फॉस्फोरस (P)',
            en: 'Available Phosphorus (P)',
          },
          value: '28',
          numericValue: 28,
          editable: true,
          unit: { kn: 'ಕೆಜಿ/ಹೆ', hi: 'किग्रा/हे', en: 'kg/ha' },
          level: 'high',
          optimalRange: { kn: '11–25', hi: '11–25', en: '11–25' },
          note: {
            kn: 'ಮೂಲ DAP ಗೊಬ್ಬರದಿಂದ ಸಾಕಷ್ಟಿದೆ; ಹೆಚ್ಚುವರಿ P ಬೇಡ.',
            hi: 'बेसल डीएपी से पर्याप्त; अतिरिक्त फॉस्फोरस न डालें।',
            en: 'Sufficient from basal DAP; skip extra P.',
          },
        },
        {
          id: 'k',
          label: {
            kn: 'ಲಭ್ಯವಿರುವ ಪೊಟ್ಯಾಶ್ (K)',
            hi: 'उपलब्ध पोटाश (K)',
            en: 'Available Potassium (K)',
          },
          value: '118',
          numericValue: 118,
          editable: true,
          unit: { kn: 'ಕೆಜಿ/ಹೆ', hi: 'किग्रा/हे', en: 'kg/ha' },
          level: 'low',
          optimalRange: { kn: '140–280', hi: '140–280', en: '140–280' },
          note: {
            kn: 'ಕಾಯಿ ಗಾತ್ರಕ್ಕೆ ಕಡಿಮೆ; SOP 0:0:50 ಹನಿ ಗೊಬ್ಬರ ನೀಡಿ.',
            hi: 'फल के आकार के लिए कम; SOP 0:0:50 ड्रिप फर्टिगेशन दें।',
            en: 'Low for fruit sizing; fertigate with SOP 0:0:50.',
          },
        },
        {
          id: 'ca',
          label: {
            kn: 'ಲಭ್ಯವಿರುವ ಕ್ಯಾಲ್ಸಿಯಂ (Ca)',
            hi: 'उपलब्ध कैल्शियम (Ca)',
            en: 'Exchangeable Calcium (Ca)',
          },
          value: '620',
          numericValue: 620,
          editable: true,
          unit: { kn: 'ppm', hi: 'ppm', en: 'ppm' },
          level: 'marginal',
          optimalRange: { kn: '800–1200', hi: '800–1200', en: '800–1200' },
          note: {
            kn: 'ಅಂಚಿನಲ್ಲಿದೆ; ಪ್ರತ್ಯೇಕ ಚಕ್ರದಲ್ಲಿ ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್ ನೀಡಿ.',
            hi: 'सीमांत स्तर; अलग वेंचुरी चक्र में कैल्शियम नाइट्रेट दें।',
            en: 'Marginal; add Calcium Nitrate in separate venturi cycle.',
          },
        },
      ],
    },
    fertilizerTasks: [
      {
        id: 'fert-kolar-sop-ca',
        title: {
          kn: 'SOP (0:0:50) + ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್ ಹನಿ ಗೊಬ್ಬರ',
          hi: 'SOP (0:0:50) + कैल्शियम नाइट्रेट विभाजित फर्टिगेशन',
          en: 'SOP (0:0:50) + Calcium Nitrate Split Fertigation',
        },
        productName: {
          kn: 'ಸಲ್ಫೇಟ್ ಆಫ್ ಪೊಟ್ಯಾಶ್ 0:0:50 ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್ (ಪ್ರತ್ಯೇಕ ಟ್ಯಾಂಕ್)',
          hi: 'सल्फेट ऑफ पोटाश 0:0:50 और कैल्शियम नाइट्रेट (अलग टैंक)',
          en: 'Sulphate of Potash 0:0:50 & Calcium Nitrate (separate tanks)',
        },
        dosePerAcre: {
          kn: 'ಪ್ರತಿ ಎಕರೆಗೆ 10 ಕೆಜಿ SOP + 5 ಕೆಜಿ ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್',
          hi: '10 किग्रा SOP + 5 किग्रा कैल्शियम नाइट्रेट / एकड़',
          en: '10 kg SOP + 5 kg Calcium Nitrate / acre',
        },
        totalDoseForFarm: {
          kn: '20 ಕೆಜಿ SOP + 10 ಕೆಜಿ ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್ (2 ಎಕರೆಗೆ)',
          hi: '20 किग्रा SOP + 10 किग्रा कैल्शियम नाइट्रेट (2 एकड़ के लिए)',
          en: '20 kg SOP + 10 kg Calcium Nitrate (for 2 acres)',
        },
        applicationMethod: {
          kn: 'ಎರಡು ಪ್ರತ್ಯೇಕ ಹಂತಗಳಲ್ಲಿ ವೆಂಚುರಿ ಹನಿ ನೀರಾವರಿ (ಒಂದೇ ಡ್ರಮ್‌ನಲ್ಲಿ ಬೆರೆಸಬೇಡಿ)',
          hi: 'दो अलग चक्रों में वेंचुरी ड्रिप इंजेक्शन (SOP और कैल्शियम एक ड्रम में न मिलाएं)',
          en: 'Venturi drip injection in two separate passes (never mix SOP and Calcium in one drum)',
        },
        dueDate: '2026-12-06',
        reason: {
          kn: 'ನವೆಂಬರ್ 18ರ ಮಣ್ಣು ಪರೀಕ್ಷೆಯಲ್ಲಿ ಪೊಟ್ಯಾಶ್ ಕಡಿಮೆ (118 ಕೆಜಿ/ಹೆ) ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ಅಂಚಿನಲ್ಲಿದೆ; ಕಾಯಿ ತೂಕ ಹೆಚ್ಚಿಸಲು ಮತ್ತು ತುದಿ ಕೊಳೆ ತಡೆಯಲು ಇದು ಅಗತ್ಯ.',
          hi: '18 नवंबर की मिट्टी रिपोर्ट में पोटाश कम (118 किग्रा/हे) और कैल्शियम सीमांत है; पोटाश फल का वजन बढ़ाता है और कैल्शियम निचले सिरे की सड़न रोकता है।',
          en: 'Soil test (18 Nov) shows low Potassium (118 kg/ha) and marginal Calcium during active fruit sizing; potash boosts fruit weight and calcium prevents blossom-end rot.',
        },
        soilMetricRef: {
          kn: 'K: 118 ಕೆಜಿ/ಹೆ (ಕಡಿಮೆ) · Ca: 620 ppm (ಅಂಚಿನಲ್ಲಿ)',
          hi: 'K: 118 किग्रा/हे (कम) · Ca: 620 ppm (सीमांत)',
          en: 'K: 118 kg/ha (Low) · Ca: 620 ppm (Marginal)',
        },
        isPrimaryNext: true,
      },
      {
        id: 'fert-kolar-boron',
        title: {
          kn: 'ಬೋರಾನ್ 20% ಎಲೆ ಸಿಂಪಡಣೆ',
          hi: 'सोल्यूबोर बोरॉन 20% पर्णीय छिड़काव',
          en: 'Solubor Boron 20% Foliar Spray',
        },
        productName: {
          kn: 'ಬೋರಾನ್ 20% ನೀರಿನಲ್ಲಿ ಕರಗುವ ಪೋಷಕಾಂಶ',
          hi: 'डाइसोडियम ऑक्टाबोरेट टेट्राहाइड्रेट (बोरॉन 20%)',
          en: 'Disodium Octaborate Tetrahydrate (Boron 20%)',
        },
        dosePerAcre: {
          kn: 'ಪ್ರತಿ ಎಕರೆಗೆ 200 ಲೀ ನೀರಿನಲ್ಲಿ 200 ಗ್ರಾಂ (1 ಗ್ರಾಂ/ಲೀ)',
          hi: '200 लीटर पानी में 200 ग्राम / एकड़ (1 ग्राम/लीटर)',
          en: '200 g in 200 L water / acre (1 g/L)',
        },
        totalDoseForFarm: {
          kn: '400 ಲೀ ದ್ರಾವಣದಲ್ಲಿ 400 ಗ್ರಾಂ (2 ಎಕರೆಗೆ)',
          hi: '400 लीटर घोल में 400 ग्राम (2 एकड़ के लिए)',
          en: '400 g across 400 L spray volume (for 2 acres)',
        },
        applicationMethod: {
          kn: 'ಸಂಜೆಯ ತಂಪು ವೇಳೆಯಲ್ಲಿ ಕಾಯಿ ಗೊಂಚಲು ಮತ್ತು ಮೇಲಿನ ಎಲೆಗಳಿಗೆ ಸಿಂಪಡಣೆ',
          hi: 'शाम के ठंडे समय में फलों के गुच्छों और ऊपरी पत्तियों पर छिड़काव',
          en: 'Cool evening foliar spray directed at fruit clusters and upper leaves',
        },
        dueDate: '2026-12-12',
        reason: {
          kn: 'ಮೊದಲ ಕಟಾವಿಗೂ ಮುನ್ನ ಟೊಮೇಟೊ ಸಿಪ್ಪೆ ಒಡೆಯುವುದನ್ನು ತಡೆದು ಏಕರೂಪದ ಕೆಂಪು ಬಣ್ಣ ತರಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
          hi: 'कोलार मंडी की पहली तुड़ाई से पहले फल फटने से रोकता है और एकसमान लाल रंग लाने में मदद करता है।',
          en: 'Reduces fruit skin cracking and improves uniform red ripening before first Kolar APMC picking.',
        },
        soilMetricRef: {
          kn: 'ಕಾಯಿ ಗುಣಮಟ್ಟ ಮತ್ತು ಸಿಪ್ಪೆ ಬಲವರ್ಧನೆ',
          hi: 'फल की गुणवत्ता और छिलके की मजबूती',
          en: 'Fruit quality & skin strength support',
        },
        isPrimaryNext: false,
      },
    ],
    irrigation: {
      methodTitle: {
        kn: 'ಹನಿ ನೀರಾವರಿ (4 LPH ಡ್ರಿಪ್ಪರ್‌ಗಳು)',
        hi: 'इनलाइन ड्रिप सिंचाई (4 LPH एमिटर)',
        en: 'Inline Drip Irrigation (4 LPH emitters)',
      },
      methodShort: {
        kn: 'ಹನಿ ನೀರಾವರಿ',
        hi: 'ड्रिप सिंचाई',
        en: 'Drip irrigation',
      },
      waterSource: {
        kn: 'ಕೊಳವೆ ಬಾವಿ + 10,000 ಲೀ. ಟ್ಯಾಂಕ್',
        hi: 'बोरवेल + 10,000 ली. ओवरहेड टैंक',
        en: 'Borewell + 10,000 L overhead holding tank',
      },
      waterSourceDetail: {
        kn: 'ಬೆಳಿಗ್ಗೆ 3-ಫೇಸ್ ವಿದ್ಯುತ್ ಸಮಯದಲ್ಲಿ 420 ಅಡಿ ಕೊಳವೆ ಬಾವಿಯಿಂದ ಟ್ಯಾಂಕ್‌ಗೆ ತುಂಬಿಸಿ 120-ಮೆಶ್ ಫಿಲ್ಟರ್ ಮೂಲಕ ಹನಿ ನೀರಾವರಿ.',
        hi: 'सुबह 3-फेज़ बिजली के समय 420 फीट बोरवेल से टैंक भरकर 120-मेश स्क्रीन फ़िल्टर के ज़रिए ड्रिप सिंचाई।',
        en: '420 ft farm borewell pumped during morning 3-phase power window into holding tank with 120-mesh screen filter.',
      },
      fieldConditionHeadline: {
        kn: '15 ಸೆಂ.ಮೀ ಬೇರು ವಲಯದಲ್ಲಿ ಮಣ್ಣು ಒಣಗುತ್ತಿದೆ · 5 ದಿನಗಳಿಂದ ಮಳೆ ಇಲ್ಲ (0 ಮಿ.ಮೀ)',
        hi: '15 सेमी जड़ क्षेत्र में ऊपरी मिट्टी सूख रही है · पिछले 5 दिनों में 0 मिमी बारिश',
        en: 'Topsoil drying at 15 cm root zone · 0 mm rain in 5 days',
      },
      fieldConditionDetail: {
        kn: 'ಡಿಸೆಂಬರ್ ಗಾಳಿ ಮತ್ತು ಬಿಸಿಲಿಗೆ ಕೆಂಪು ಮರಳು ಮಣ್ಣು ಬೇಗ ಒಣಗುತ್ತದೆ (ET 4.1 ಮಿ.ಮೀ/ದಿನ). ಕಾಯಿಗಳಿಗೆ ಕ್ಯಾಲ್ಸಿಯಂ ಸರಿಯಾಗಿ ತಲುಪಲು ಸಮನಾದ ತೇವಾಂಶ ಅಗತ್ಯ.',
        hi: 'दिसंबर की धूप और हवा में लाल बलुई दोमट मिट्टी जल्दी सूखती है (सुबह ET 4.1 मिमी/दिन)। बढ़ते फलों तक कैल्शियम पहुंचने के लिए समान नमी ज़रूरी है।',
        en: 'Red sandy loam drains quickly in breezy December sunshine (morning ET 4.1 mm/day). Even root-zone moisture is essential now so Calcium reaches developing fruit.',
      },
      moistureReading: {
        kn: '52% ಬೇರು ವಲಯದ ತೇವಾಂಶ (ಗುರಿ 65–75%)',
        hi: '52% जड़ क्षेत्र की नमी (लक्ष्य 65–75%)',
        en: '52% root-zone moisture (target 65–75%)',
      },
      lastRainDate: '2026-11-29',
      lastIrrigatedDate: '2026-12-03',
      nextAction: {
        kn: 'ಬೆಳಿಗ್ಗೆ 45 ನಿಮಿಷ + ಸಂಜೆ 30 ನಿಮಿಷ ಹನಿ ನೀರಾವರಿ ನೀಡಿ; ಮೊದಲು ಫಿಲ್ಟರ್ ಸ್ವಚ್ಛಗೊಳಿಸಿ',
        hi: 'सुबह 45 मिनट + शाम 30 मिनट ड्रिप चलाएं; पहले स्क्रीन फ़िल्टर साफ़ करें',
        en: 'Run drip 45 min morning + 30 min late afternoon; flush screen filter first',
      },
      scheduleSteps: [
        {
          kn: 'ವಲಯ 1 ಮತ್ತು 2 ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು 120-ಮೆಶ್ ಫಿಲ್ಟರ್ ಸ್ವಚ್ಛಗೊಳಿಸಿ.',
          hi: 'ज़ोन 1 और ज़ोन 2 चालू करने से पहले 120-मेश स्क्रीन फ़िल्टर बैकवॉश करें।',
          en: 'Backwash the 120-mesh screen filter before turning on Zone 1 and Zone 2.',
        },
        {
          kn: 'ತೇವಾಂಶ ಏರುಪೇರು ತಡೆಯಲು ಬೆಳಿಗ್ಗೆ 7:30ಕ್ಕೆ 45 ನಿಮಿಷ ಮತ್ತು ಸಂಜೆ 4:00ಕ್ಕೆ 30 ನಿಮಿಷ ನೀರು ಹರಿಸಿ.',
          hi: 'नमी के उतार-चढ़ाव को रोकने के लिए सुबह 7:30 बजे 45 मिनट और शाम 4:00 बजे 30 मिनट सिंचाई करें।',
          en: 'Deliver 45 minutes around 7:30 AM and 30 minutes at 4:00 PM to prevent moisture swings.',
        },
        {
          kn: 'ದಕ್ಷಿಣ ಇಳಿಜಾರಿನ ಸಾಲುಗಳ ಕೊನೆಯಲ್ಲಿ ಸಮನಾದ ನೀರಿನ ಒತ್ತಡ (1.2 ಬಾರ್) ಪರಿಶೀಲಿಸಿ.',
          hi: 'दक्षिणी ढलान की कतारों के अंतिम सिरों पर समान 1.2 बार दबाव की जांच करें।',
          en: 'Walk end-caps on south slope rows to verify uniform 1.2 bar emitter flow.',
        },
      ],
    },
    market: {
      primaryMandi: {
        kn: 'ಕೋಲಾರ ಎಪಿಎಂಸಿ ಮಾರುಕಟ್ಟೆ',
        hi: 'कोलार एपीएमसी मंडी',
        en: 'Kolar APMC Mandi',
      },
      district: {
        kn: 'ಕೋಲಾರ',
        hi: 'कोलार',
        en: 'Kolar',
      },
      commodity: {
        kn: 'ಟೊಮೇಟೊ (ಹೈಬ್ರಿಡ್ ಗ್ರೇಡ್-A)',
        hi: 'टमाटर (हाइब्रिड ग्रेड-A)',
        en: 'Tomato (Hybrid Grade-A)',
      },
      grade: {
        kn: 'ಗಟ್ಟಿಯಾದ ಅರೆ-ಹಣ್ಣಾದ, ವಿಂಗಡಿಸಿದ',
        hi: 'सख्त अधपका, छंटाई किया हुआ',
        en: 'Firm semi-ripe, sorted',
      },
      unit: {
        kn: 'ಪ್ರತಿ ಕ್ವಿಂಟಲ್ (100 ಕೆಜಿ)',
        hi: 'प्रति क्विंटल (100 किग्रा)',
        en: 'per quintal (100 kg)',
      },
      unitShort: {
        kn: '/ ಕ್ವಿಂಟಲ್',
        hi: '/ क्विंटल',
        en: '/ quintal',
      },
      secondaryUnitNote: {
        kn: 'ಅಂದಾಜು ₹368 ಪ್ರತಿ 15 ಕೆಜಿ ಕ್ರೇಟ್',
        hi: 'लगभग ₹368 प्रति 15 किग्रा क्रेट',
        en: 'Approx. ₹368 per 15 kg crate',
      },
      latestDate: '2026-12-04',
      modalPrice: 2450,
      minPrice: 2100,
      maxPrice: 2800,
      previousModalPrice: 2300,
      arrivalsTonnes: 412,
      advisoryNote: {
        kn: 'ಚೆನ್ನೈ ಮತ್ತು ಹೈದರಾಬಾದ್ ವ್ಯಾಪಾರಿಗಳ ಬೇಡಿಕೆ ಹೆಚ್ಚಾದ ಕಾರಣ ಗಟ್ಟಿಯಾದ ಗ್ರೇಡ್-A ಟೊಮೇಟೊ ದರ ಇಂದು ₹150/ಕ್ವಿಂಟಲ್ ಏರಿಕೆಯಾಗಿದೆ.',
        hi: 'चेन्नई और हैदराबाद के खरीदारों की मांग बढ़ने से आज सख्त ग्रेड-A टमाटर का भाव ₹150 प्रति क्विंटल मजबूत हुआ।',
        en: 'Prices firmed ₹150/qtl today as outstation buyers from Chennai and Hyderabad increased bids for firm Grade-A fruit.',
      },
      defaultTargetPrice: 2600,
      defaultPlannedQuintals: 45,
      history: [
        { date: '2026-11-28', modalPrice: 2050, minPrice: 1800, maxPrice: 2300, arrivalsTonnes: 465 },
        { date: '2026-11-29', modalPrice: 2120, minPrice: 1850, maxPrice: 2400, arrivalsTonnes: 450 },
        { date: '2026-11-30', modalPrice: 2200, minPrice: 1920, maxPrice: 2480, arrivalsTonnes: 438 },
        { date: '2026-12-01', modalPrice: 2180, minPrice: 1900, maxPrice: 2450, arrivalsTonnes: 444 },
        { date: '2026-12-02', modalPrice: 2260, minPrice: 1980, maxPrice: 2560, arrivalsTonnes: 430 },
        { date: '2026-12-03', modalPrice: 2300, minPrice: 2000, maxPrice: 2640, arrivalsTonnes: 425 },
        { date: '2026-12-04', modalPrice: 2450, minPrice: 2100, maxPrice: 2800, arrivalsTonnes: 412 },
      ],
      nearbyMandis: [
        {
          id: 'mandi-kolar-apmc',
          mandiName: { kn: 'ಕೋಲಾರ ಎಪಿಎಂಸಿ', hi: 'कोलार एपीएमसी', en: 'Kolar APMC' },
          district: { kn: 'ಕೋಲಾರ', hi: 'कोलार', en: 'Kolar' },
          distanceKm: 14,
          date: '2026-12-04',
          modalPrice: 2450,
          minPrice: 2100,
          maxPrice: 2800,
          unit: { kn: '/ ಕ್ವಿಂಟಲ್', hi: '/ क्विंटल', en: '/ quintal' },
          trendNote: {
            kn: 'ಪ್ರಮುಖ ಹರಾಜು · ಹೆಚ್ಚು ಖರೀದಿದಾರರು',
            hi: 'मुख्य नीलामी · अधिक खरीदार',
            en: 'Primary auction · high buyer depth',
          },
        },
        {
          id: 'mandi-chintamani',
          mandiName: { kn: 'ಚಿಂತಾಮಣಿ ಎಪಿಎಂಸಿ', hi: 'चिंतामणि एपीएमसी', en: 'Chintamani APMC' },
          district: { kn: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ', hi: 'चिक्कबल्लापुर', en: 'Chikkaballapur' },
          distanceKm: 42,
          date: '2026-12-04',
          modalPrice: 2380,
          minPrice: 2050,
          maxPrice: 2700,
          unit: { kn: '/ ಕ್ವಿಂಟಲ್', hi: '/ क्विंटल', en: '/ quintal' },
          trendNote: {
            kn: 'ಸ್ಥಿರ ಆವಕ · ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿಗಳು',
            hi: 'स्थिर आवक · स्थानीय व्यापारी',
            en: 'Steady arrivals · local traders',
          },
        },
        {
          id: 'mandi-bengaluru-kr',
          mandiName: {
            kn: 'ಬೆಂಗಳೂರು ಕೆ.ಆರ್. ಮಾರುಕಟ್ಟೆ',
            hi: 'बेंगलुरु के.आर. मार्केट',
            en: 'Bengaluru KR Market',
          },
          district: { kn: 'ಬೆಂಗಳೂರು ನಗರ', hi: 'बेंगलुरु शहरी', en: 'Bengaluru Urban' },
          distanceKm: 58,
          date: '2026-12-03',
          modalPrice: 2620,
          minPrice: 2250,
          maxPrice: 2950,
          unit: { kn: '/ ಕ್ವಿಂಟಲ್', hi: '/ क्विंटल', en: '/ quintal' },
          trendNote: {
            kn: 'ಹೆಚ್ಚು ದರ; ₹190/ಕ್ವಿಂ ಸಾಗಾಟ ವೆಚ್ಚ ಲೆಕ್ಕಿಸಿ',
            hi: 'अधिक भाव; ₹190/क्विंटल परिवहन खर्च जोड़ें',
            en: 'Higher price; factor ₹190/qtl transport',
          },
        },
      ],
    },
    cropDoctorIssues: [
      {
        id: 'issue-tomato-ber',
        title: {
          kn: 'ಟೊಮೇಟೊ ತುದಿ ಕೊಳೆ (Blossom-End Rot) ಎಚ್ಚರಿಕೆ',
          hi: 'ब्लॉसम-एंड रॉट (फल के निचले सिरे की सड़न) चेतावनी',
          en: 'Blossom-End Rot Watch',
        },
        localName: {
          kn: 'ಕ್ಯಾಲ್ಸಿಯಂ ಮತ್ತು ತೇವಾಂಶ ಏರುಪೇರಿನ ಸಮಸ್ಯೆ',
          hi: 'कैल्शियम और नमी के असंतुलन का विकार',
          en: 'Calcium & moisture-swing disorder',
        },
        category: 'nutrient',
        riskLevel: 'high',
        defaultStatus: 'action-needed',
        observedDate: '2026-12-03',
        imageSrc: '/images/tomato-blossom-rot.jpg',
        imageAlt: {
          kn: 'ಟೊಮೇಟೊ ಕಾಯಿಯ ಕೆಳಭಾಗದಲ್ಲಿ ಕಪ್ಪು ಒಣಗಿದ ತುದಿ ಕೊಳೆ ಲಕ್ಷಣ',
          hi: 'पकते टमाटर के निचले सिरे पर गहरा धंसा हुआ सूखा धब्बा',
          en: 'Maturing tomato fruit showing a dark sunken leathery patch at the bottom blossom end',
        },
        summary: {
          kn: 'ಕೆಳಗಿನ ಹಸಿರು ಕಾಯಿಗಳ ತುದಿಯಲ್ಲಿ ಕಪ್ಪು ಚರ್ಮದಂತಹ ಗುಳಿ ಕಲೆಗಳು. ಮಣ್ಣಿನಲ್ಲಿ ಕ್ಯಾಲ್ಸಿಯಂ ಕೊರತೆ (620 ppm) ಮತ್ತು ಮಣ್ಣು ಒಣಗುವುದರಿಂದ ಇದು ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತದೆ.',
          hi: 'निचले हरे फलों के तल पर गहरे धंसे हुए चमड़े जैसे धब्बे। यह मिट्टी में कम कैल्शियम (620 ppm) और सूखती क्यारियों से सीधे जुड़ा है।',
          en: 'Dark sunken leathery spots at the bottom end of lower green fruits. Directly linked to marginal soil Calcium (620 ppm) combined with drying beds.',
        },
        symptoms: [
          {
            id: 'ber-1',
            text: {
              kn: 'ಮೊದಲ ಗೊಂಚಲಿನ ಕಾಯಿಗಳ ಕೆಳ ತುದಿಯಲ್ಲಿ ಕಪ್ಪು ಗುಳಿ ಕಲೆ',
              hi: 'पहले गुच्छे के फलों के निचले सिरे पर गहरे भूरे धंसे धब्बे',
              en: 'Water-soaked or dark brown sunken patch at the blossom end of 1st-truss fruits',
            },
          },
          {
            id: 'ber-2',
            text: {
              kn: 'ಮಧ್ಯಾಹ್ನದ ವೇಳೆಗೆ ಸಾಲುಗಳ ಮೇಲ್ಮಣ್ಣು ಒಣಗಿ ಬಿರುಕು ಬಿಡುವುದು',
              hi: 'दोपहर में ड्रिप चक्रों के बीच ऊपरी मिट्टी का सूखना या पपड़ी बनना',
              en: 'Topsoil cracking or dry crust between midday drip intervals',
            },
          },
          {
            id: 'ber-3',
            text: {
              kn: 'ಕಲೆ ಒಣಗಿದ ಚರ್ಮದಂತೆ ಗಟ್ಟಿಯಾಗಿರುವುದು (ನೀರು ಒಸರುವುದಿಲ್ಲ)',
              hi: 'धब्बा गीले सड़न के बजाय सूखा और चमड़े जैसा सख्त महसूस होना',
              en: 'Affected spot feels dry and leathery rather than soft and oozing',
            },
          },
        ],
        immediateActions: [
          {
            kn: 'ಬೇರುಗಳಿಂದ ಕ್ಯಾಲ್ಸಿಯಂ ಸಾಗಾಟಕ್ಕೆ ಬೆಳಿಗ್ಗೆ 45 ನಿಮಿಷ + ಸಂಜೆ 30 ನಿಮಿಷ ನಿಯಮಿತ ಹನಿ ನೀರಾವರಿ ನೀಡಿ.',
            hi: 'जड़ों से कैल्शियम के सही प्रवाह के लिए तुरंत सुबह 45 मिनट + शाम 30 मिनट नियमित ड्रिप सिंचाई करें।',
            en: 'Stabilize drip moisture immediately (45 min morning + 30 min afternoon) so roots transport Calcium.',
          },
          {
            kn: 'ಡಿಸೆಂಬರ್ 6ರಂದು ಪ್ರತ್ಯೇಕ ವೆಂಚುರಿ ಚಕ್ರದಲ್ಲಿ ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್ (5 ಕೆಜಿ/ಎಕರೆ) ನೀಡಿ.',
            hi: '6 दिसंबर को अलग वेंचुरी चक्र से कैल्शियम नाइट्रेट (5 किग्रा/एकड़) दें।',
            en: 'Apply scheduled Calcium Nitrate (5 kg/acre) via separate venturi pass on 6 Dec.',
          },
          {
            kn: 'ತೀವ್ರವಾಗಿ ಬಾಧಿತವಾದ ಕೆಳಗಿನ ಕಾಯಿಗಳನ್ನು ಕಿತ್ತುಹಾಕಿ ಮೇಲಿನ ಆರೋಗ್ಯಕರ ಕಾಯಿಗಳಿಗೆ ಶಕ್ತಿ ನೀಡಿ.',
            hi: 'अधिक प्रभावित निचले फलों को हटा दें ताकि पौधे की ऊर्जा ऊपर के स्वस्थ फलों में लगे।',
            en: 'Remove severely affected lower fruits so plant energy shifts to healthy upper trusses.',
          },
        ],
        preventiveTip: {
          kn: 'ಕಾಯಿ ಬೆಳವಣಿಗೆಯ ಸಮಯದಲ್ಲಿ ಹೆಚ್ಚುವರಿ ಯೂರಿಯಾ ಬಳಸಬೇಡಿ; ಅದು ಕ್ಯಾಲ್ಸಿಯಂ ಹೀರಿಕೆಯನ್ನು ತಡೆಯುತ್ತದೆ.',
          hi: 'फल बढ़ने की अवस्था में अधिक यूरिया या अमोनियम खाद से बचें; यह कैल्शियम अवशोषण को रोकता है।',
          en: 'Avoid heavy urea/ammonium nitrogen during fruit sizing; excess ammonium blocks Calcium uptake.',
        },
        linkedCondition: {
          kn: 'ಮಣ್ಣಿನ Ca: 620 ppm (ಅಂಚಿನಲ್ಲಿ) · ತೇವಾಂಶ: 52%',
          hi: 'मिट्टी Ca: 620 ppm (सीमांत) · नमी: 52%',
          en: 'Soil Ca: 620 ppm (Marginal) · Moisture: 52%',
        },
      },
      {
        id: 'issue-tomato-early-blight',
        title: {
          kn: 'ಆರಂಭಿಕ ಅಂಗಮಾರಿ ರೋಗ (Early Blight)',
          hi: 'अगेती झुलसा रोग (निचली पत्तियां)',
          en: 'Early Blight (Lower Canopy)',
        },
        localName: {
          kn: 'ಎಲೆಗಳ ಮೇಲಿನ ಕಂದು ಉಂಗುರ ಚುಕ್ಕೆ ರೋಗ',
          hi: 'अल्टरनेरिया सोलेनाई पत्ती धब्बा रोग',
          en: 'Alternaria solani leaf spots',
        },
        category: 'disease',
        riskLevel: 'moderate',
        defaultStatus: 'monitoring',
        observedDate: '2026-12-02',
        imageSrc: '/images/tomato-early-blight.jpg',
        imageAlt: {
          kn: 'ಟೊಮೇಟೊ ಎಲೆಯ ಮೇಲೆ ಕಂದು ಬಣ್ಣದ ಉಂಗುರದಂತಹ ಚುಕ್ಕೆಗಳು ಮತ್ತು ಹಳದಿ ಅಂಚು',
          hi: 'टमाटर की पत्ती पर गोल छल्लेदार भूरे धब्बे और पीला घेरा',
          en: 'Tomato leaf showing dark brown concentric target-ring spots surrounded by a narrow yellow halo',
        },
        summary: {
          kn: 'ಕೋಲಾರದ ತಂಪಾದ ರಾತ್ರಿ ಇಬ್ಬನಿ ಮತ್ತು ಬೆಳಗಿನ ಬಿಸಿಲಿನಿಂದ ಕೆಳಗಿನ ಹಳೆಯ ಎಲೆಗಳ ಮೇಲೆ ಕಂದು ಉಂಗುರ ಚುಕ್ಕೆಗಳು ಕಾಣಿಸಿಕೊಳ್ಳಬಹುದು.',
          hi: 'कोलार में ठंडी रात की ओस और सुबह की धूप से निचली पुरानी पत्तियों पर छल्लेदार भूरे धब्बे उभर सकते हैं।',
          en: 'Cool Kolar night dew followed by warm mornings favors concentric brown leaf spots on older bottom leaves.',
        },
        symptoms: [
          {
            id: 'eb-1',
            text: {
              kn: 'ಕೆಳಗಿನ ಹಳೆಯ ಎಲೆಗಳಲ್ಲಿ ಉಂಗುರದಂತಹ ಕಂದು ದುಂಡಾದ ಚುಕ್ಕೆಗಳು',
              hi: 'निचली पुरानी पत्तियों पर गोल छल्लेदार गहरे भूरे धब्बे',
              en: 'Dark brown circular lesions with bullseye concentric rings on older lower leaves',
            },
          },
          {
            id: 'eb-2',
            text: {
              kn: 'ಚುಕ್ಕೆಗಳ ಸುತ್ತ ತೆಳುವಾದ ಹಳದಿ ಅಂಚು ಕಾಣಿಸಿಕೊಳ್ಳುವುದು',
              hi: 'धब्बों के चारों ओर पतला पीला घेरा बनना और पत्ती का सूखना',
              en: 'Narrow yellow halo forming around spots before leaf turns brittle',
            },
          },
          {
            id: 'eb-3',
            text: {
              kn: 'ಬೆಳಗಿನ ಇಬ್ಬನಿಯಿಂದ ಕೆಳಗಿನ ಎಲೆಗಳು ಒದ್ದೆಯಾಗಿ ಮೇಲಕ್ಕೆ ಹರಡುವುದು',
              hi: 'सुबह की ओस से निचली पत्तियां गीली रहने पर रोग का ऊपर फैलना',
              en: 'Spreading upward when bottom foliage stays damp after morning dew',
            },
          },
        ],
        immediateActions: [
          {
            kn: 'ಮಣ್ಣಿಗೆ ತಾಗುವ ಸೋಂಕಿತ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ ಹೊಲದಿಂದ ಹೊರಗೆ ಹಾಕಿ ಗಾಳಿಯಾಡುವಂತೆ ಮಾಡಿ.',
            hi: 'मिट्टी को छूने वाली संक्रमित निचली पत्तियों को काटकर खेत से बाहर हटाएं ताकि हवा का प्रवाह बढ़े।',
            en: 'Prune and carry away infected lowest leaves touching soil beds to open airflow.',
          },
          {
            kn: 'ಚುಕ್ಕೆಗಳು 5% ಮೀರಿದರೆ ಸ್ಥಳೀಯ ಕೆವಿಕೆ ಸಲಹೆಯಂತೆ ಮ್ಯಾಂಕೋಜೆಬ್ 75% WP (2 ಗ್ರಾಂ/ಲೀ) ಸಿಂಪಡಿಸಿ.',
            hi: 'यदि धब्बे 5% से अधिक पत्तियों पर दिखें तो स्थानीय केवीके सलाह से मैन्कोज़ेब 75% WP (2 ग्राम/ली) छिड़कें।',
            en: 'If spots cross 5% of canopy, apply preventive Mancozeb 75% WP (2 g/L) or Azoxystrobin per local KVK label.',
          },
          {
            kn: 'ಎಲೆಗಳನ್ನು ಒಣದಾಗಿಡಿ—ಹನಿ ನೀರಾವರಿ ಮಾತ್ರ ಬಳಸಿ ಮತ್ತು ತಡಸಂಜೆ ಸಿಂಪಡಣೆ ತಪ್ಪಿಸಿ.',
            hi: 'पत्तियों को सूखा रखें—केवल ड्रिप सिंचाई करें और देर शाम छिड़काव से बचें।',
            en: 'Keep foliage dry—use drip only and avoid late-evening wetting sprays.',
          },
        ],
        preventiveTip: {
          kn: 'ಸಮತೋಲಿತ ಪೊಟ್ಯಾಶ್ (SOP) ಎಲೆಗಳ ರೋಗನಿರೋಧಕ ಶಕ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.',
          hi: 'संतुलित पोटाश (SOP फर्टिगेशन) पत्तियों की सतह को मजबूत कर रोग फैलने की गति धीमी करता है।',
          en: 'Balanced Potassium (SOP fertigation) thickens leaf cuticles and slows Alternaria spread.',
        },
        linkedCondition: {
          kn: 'ಬೆಳಗಿನ ಇಬ್ಬನಿ · 60ನೇ ದಿನದ ದಟ್ಟವಾದ ಎಲೆಗಳು',
          hi: 'सुबह की ओस · 60वें दिन की घनी पत्तियां',
          en: 'Morning dew window · Day 60 canopy density',
        },
      },
      {
        id: 'issue-tomato-tuta',
        title: {
          kn: 'ಟೊಮೇಟೊ ಎಲೆ ಸುರಂಗ ಹುಳು (Tuta) ಬಲೆ ಪರಿಶೀಲನೆ',
          hi: 'टमाटर पिनवॉर्म (टूटा एब्सोल्यूटा) ट्रैप जांच',
          en: 'Pinworm (Tuta absoluta) Trap Check',
        },
        localName: {
          kn: 'ವಾರದ ಫೆರೋಮೋನ್ ಬಲೆ ಎಣಿಕೆ',
          hi: 'साप्ताहिक फेरोमोन ट्रैप गिनती',
          en: 'Weekly pheromone trap count',
        },
        category: 'pest',
        riskLevel: 'low',
        defaultStatus: 'checked',
        observedDate: '2026-12-01',
        summary: {
          kn: 'ಅಂಚಿನ ಸಾಲುಗಳ ಫೆರೋಮೋನ್ ಬಲೆಗಳಲ್ಲಿ 6 ಪತಂಗಗಳು ದಾಖಲಾಗಿವೆ (ಸಿಂಪಡಣೆ ಮಿತಿ 15ಕ್ಕಿಂತ ಕಡಿಮೆ). ವಾರದ ಪರಿಶೀಲನೆ ಮುಂದುವರಿಸಿ.',
          hi: 'मेड़ की कतारों में फेरोमोन ट्रैप में 6 पतंगे दर्ज हुए (छिड़काव सीमा 15 से नीचे)। साप्ताहिक निगरानी जारी रखें।',
          en: 'Pheromone water traps along border rows recorded 6 moths/trap (below the 15-moth spray threshold). Continue weekly counts.',
        },
        symptoms: [
          {
            id: 'tuta-1',
            text: {
              kn: 'ಮೇಲಿನ ಎಳೆಯ ಎಲೆಗಳಲ್ಲಿ ಬಿಳಿ ಕಾಗದದಂತಹ ಸುರಂಗ ಕಲೆಗಳು',
              hi: 'ऊपरी कोमल पत्तियों पर सफेद कागज़ जैसे सुरंग धब्बे',
              en: 'Irregular papery white blotch mines on upper tender leaves',
            },
          },
          {
            id: 'tuta-2',
            text: {
              kn: 'ಕಾಯಿಯ ತೊಟ್ಟಿನ ಬಳಿ ಸಣ್ಣ ರಂಧ್ರಗಳು',
              hi: 'फल के डंठल के पास सुई जैसे छोटे छेद और काला मल',
              en: 'Pinhead entry holes near fruit calyx with dark frass',
            },
          },
        ],
        immediateActions: [
          {
            kn: '2 ಎಕರೆಯಲ್ಲಿರುವ ಎಲ್ಲಾ 8 ಫೆರೋಮೋನ್ ಬಲೆಗಳಿಗೆ ನೀರು ಮತ್ತು ಸ್ವಲ್ಪ ಸಾಬೂನು ಎಣ್ಣೆ ತುಂಬಿಸಿ.',
            hi: '2 एकड़ खेत के सभी 8 फेरोमोन ट्रैप में पानी और 5 मिली साबुन का तेल भरें।',
            en: 'Top up water + 5 ml soap oil in all 8 pheromone traps across the 2-acre plot.',
          },
          {
            kn: 'ವಾರಕ್ಕೆ 15 ಪತಂಗಗಳಿಗಿಂತ ಕಡಿಮೆ ಇರುವವರೆಗೆ ರಾಸಾಯನಿಕ ಸಿಂಪಡಣೆ ಅಗತ್ಯವಿಲ್ಲ.',
            hi: 'जब तक प्रति सप्ताह 15 से कम पतंगे हों, रासायनिक छिड़काव की आवश्यकता नहीं है।',
            en: 'No chemical spray needed while trap count stays under 15 moths/week.',
          },
        ],
        preventiveTip: {
          kn: 'ಪ್ರತಿ 30 ದಿನಗಳಿಗೊಮ್ಮೆ ಫೆರೋಮೋನ್ ಕ್ಯಾಪ್ಸುಲ್ ಬದಲಾಯಿಸಿ (ಮುಂದಿನ ಬದಲಾವಣೆ 15 ಡಿಸೆಂ 2026).',
          hi: 'हर 30 दिन में फेरोमोन ल्योर कैप्सूल बदलें (अगला बदलाव 15 दिसं 2026 को)।',
          en: 'Replace pheromone lure capsules every 30 days (next replacement due 15 Dec 2026).',
        },
        linkedCondition: {
          kn: 'ಪ್ರತಿ ಬಲೆಗೆ 6 ಪತಂಗಗಳು (ಮಿತಿ: 15)',
          hi: '6 पतंगे / ट्रैप (सीमा: 15)',
          en: '6 moths / trap (Threshold: 15)',
        },
      },
    ],
  },
  {
    id: FARM_IDS.RAVI,
    cropId: 'crop-ragi',
    districtId: 'district-mandya',
    primaryMarketId: 'market-mandya-apmc',
    primaryVarietyId: 'var-ragi-gpu28',
    primaryUnitId: 'unit-quintal',
    defaultIrrigationMethodId: 'irr-rainfed-supplemental',
    farmerName: {
      kn: 'ರವಿ ಗೌಡ',
      hi: 'रवि गौड़ा',
      en: 'Ravi Gowda',
    },
    shortSwitchLabel: {
      kn: 'ರವಿ · ಮಂಡ್ಯ ರಾಗಿ (3 ಎಕರೆ)',
      hi: 'रवि · मांड्या रागी (3 एकड़)',
      en: 'Ravi · Mandya Ragi (3 ac)',
    },
    district: {
      kn: 'ಮಂಡ್ಯ',
      hi: 'मांड्या',
      en: 'Mandya',
    },
    taluk: {
      kn: 'ಮದ್ದೂರು ತಾಲ್ಲೂಕು',
      hi: 'मद्दूर तालुक',
      en: 'Maddur Taluk',
    },
    village: {
      kn: 'ಕೀಲಾರ',
      hi: 'कीलारा',
      en: 'Keelara',
    },
    areaAcres: 3,
    cropName: {
      kn: 'ರಾಗಿ',
      hi: 'रागी (मड़ुआ)',
      en: 'Ragi (Finger Millet)',
    },
    variety: {
      kn: 'GPU-28 (ಬೆಂಕಿ ರೋಗ ನಿರೋಧಕ)',
      hi: 'GPU-28 (झुलसा सहिष्णु)',
      en: 'GPU-28 (Blast-Tolerant)',
    },
    sowingDate: '2026-09-22',
    sowingActionLabel: {
      kn: 'ಬಿತ್ತನೆ ದಿನಾಂಕ',
      hi: 'बुवाई की तिथि',
      en: 'Sown',
    },
    defaultCropStageId: 'stage-ragi-earhead',
    cropStageOptions: [
      {
        id: 'stage-ragi-tillering',
        label: {
          kn: 'ಕವಲು ಒಡೆಯುವ ಹಂತ',
          hi: 'कल्ले फूटने की अवस्था',
          en: 'Tillering',
        },
      },
      {
        id: 'stage-ragi-booting',
        label: {
          kn: 'ಗರ್ಭ ಮತ್ತು ಹೂವು ಹಂತ',
          hi: 'गभोट और फूल आने की अवस्था',
          en: 'Booting & Flowering',
        },
      },
      {
        id: 'stage-ragi-earhead',
        label: {
          kn: 'ತೆನೆ ಬರುವಿಕೆ ಮತ್ತು ಕಾಳು ತುಂಬುವ ಹಂತ',
          hi: 'बाली निकलने और दाना भरने की अवस्था',
          en: 'Earhead Emergence & Grain Filling',
        },
      },
      {
        id: 'stage-ragi-maturity',
        label: {
          kn: 'ಬಲಿಯುವಿಕೆ ಮತ್ತು ಕಟಾವು ಹಂತ',
          hi: 'परिपक्वता और कटाई की अवस्था',
          en: 'Physiological Maturity & Harvest',
        },
      },
    ],
    heroImageSrc: '/images/mandya-ragi-field.jpg',
    heroImageAlt: {
      kn: 'ಮಂಡ್ಯದಲ್ಲಿನ ರವಿ ಗೌಡರ 3 ಎಕರೆ ಮಳೆಯಾಶ್ರಿತ ರಾಗಿ ಹೊಲ, ತೆನೆ ಮತ್ತು ಕಾಳು ತುಂಬುವ ಹಂತದಲ್ಲಿ',
      hi: 'मांड्या में रवि गौड़ा का 3 एकड़ वर्षा आधारित रागी का खेत, बाली और दाना भरने की अवस्था में',
      en: 'Ravi Gowda’s 3-acre rainfed finger millet ragi field in Mandya during earhead emergence and grain filling',
    },
    waterSourceSummary: {
      kn: 'ಮಳೆಯಾಶ್ರಿತ + ಗ್ರಾಮದ ಚೆಕ್-ಡ್ಯಾಮ್ ಮತ್ತು ತೆರೆದ ಬಾವಿ',
      hi: 'वर्षा आधारित + गांव का चेक-डैम और साझा कुआं',
      en: 'Rainfed + village check-dam & shared open well',
    },
    soilReport: {
      id: 'soil-mandya-2026-11-10',
      labName: {
        kn: 'ವಿ.ಸಿ. ಫಾರ್ಮ್, ಮಂಡ್ಯ ಮಣ್ಣು ಆರೋಗ್ಯ ಪ್ರಯೋಗಾಲಯ',
        hi: 'वी.सी. फार्म, मांड्या मृदा स्वास्थ्य प्रयोगशाला',
        en: 'VC Farm Mandya Soil Health Lab',
      },
      reportDate: '2026-11-10',
      sampleDepth: {
        kn: '3 ಬದುಗಳ ಹೊಲದಿಂದ 0–15 ಸೆಂ.ಮೀ ಮಣ್ಣಿನ ಮಾದರಿ',
        hi: '3 मेड़ वाले खेतों से 0–15 सेमी मिश्रित नमूना',
        en: '0–15 cm composite across 3 bunded plots',
      },
      soilType: {
        kn: 'ಕೆಂಪು ಕಲ್ಲು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು',
        hi: 'लाल कंकरीली दोमट मिट्टी',
        en: 'Red gravelly loam',
      },
      ph: 6.4,
      ecDsM: 0.24,
      organicCarbonPct: 0.44,
      summary: {
        kn: 'ರಾಗಿ ಬೆಳೆಗೆ ಮಣ್ಣಿನ pH ಸೂಕ್ತವಾಗಿದೆ; ಆದರೆ ಕಾಳು ತುಂಬುವ ಹಂತದಲ್ಲಿ ಸಾವಯವ ಇಂಗಾಲ (0.44%), ಸಾರಜನಕ (192 ಕೆಜಿ/ಹೆ) ಮತ್ತು ಜಿಂಕ್ (0.48 ppm) ಕಡಿಮೆ ಇವೆ.',
        hi: 'रागी के लिए मिट्टी का pH और लवणता अनुकूल है, लेकिन दाना भरने के समय जैविक कार्बन (0.44%), नाइट्रोजन (192 किग्रा/हे) और जिंक (0.48 ppm) कम हैं।',
        en: 'Soil is slightly acidic and salt-free, ideal for ragi, but Organic Carbon (0.44%), Nitrogen (192 kg/ha), and Zinc (0.48 ppm) are low during grain filling.',
      },
      metrics: [
        {
          id: 'ph',
          label: { kn: 'ಮಣ್ಣಿನ pH', hi: 'मिट्टी का pH', en: 'Soil pH' },
          value: '6.4',
          numericValue: 6.4,
          editable: true,
          unit: { kn: 'pH', hi: 'pH', en: 'pH' },
          level: 'optimal',
          optimalRange: { kn: '5.5–7.0', hi: '5.5–7.0', en: '5.5–7.0' },
          note: {
            kn: 'ರಾಗಿ ಬೆಳೆಗೆ ಅತ್ಯುತ್ತಮ ಮಣ್ಣಿನ pH.',
            hi: 'रागी में पोषक तत्व उपलब्धता के लिए आदर्श pH।',
            en: 'Ideal pH for finger millet nutrient availability.',
          },
        },
        {
          id: 'ec',
          label: {
            kn: 'ವಿದ್ಯುತ್ ವಾಹಕತೆ (EC)',
            hi: 'विद्युत चालकता (EC)',
            en: 'Electrical Conductivity (EC)',
          },
          value: '0.24',
          numericValue: 0.24,
          editable: false,
          unit: { kn: 'dS/m', hi: 'dS/m', en: 'dS/m' },
          level: 'optimal',
          optimalRange: { kn: '< 0.8', hi: '< 0.8', en: '< 0.8' },
          note: {
            kn: 'ಅತಿ ಕಡಿಮೆ ಲವಣಾಂಶ; ಉತ್ತಮ ಮಳೆಯಾಶ್ರಿತ ಮಣ್ಣು.',
            hi: 'बहुत कम लवणता; स्वस्थ वर्षा आधारित मिट्टी।',
            en: 'Very low salinity; healthy rainfed structure.',
          },
        },
        {
          id: 'oc',
          label: { kn: 'ಸಾವಯವ ಇಂಗಾಲ', hi: 'जैविक कार्बन', en: 'Organic Carbon' },
          value: '0.44',
          numericValue: 0.44,
          editable: true,
          unit: { kn: '%', hi: '%', en: '%' },
          level: 'low',
          optimalRange: { kn: '0.50–0.75%', hi: '0.50–0.75%', en: '0.50–0.75%' },
          note: {
            kn: 'ತೇವಾಂಶ ಹಿಡಿದಿಡುವಿಕೆ ಕಡಿಮೆ; ಕಟಾವಿನ ನಂತರ ಕಾಂಪೋಸ್ಟ್ ಹಾಕಿ.',
            hi: 'नमी धारण क्षमता कम; कटाई के बाद खाद डालने की योजना बनाएं।',
            en: 'Low moisture retention; plan compost after harvest.',
          },
        },
        {
          id: 'n',
          label: {
            kn: 'ಲಭ್ಯವಿರುವ ಸಾರಜನಕ (N)',
            hi: 'उपलब्ध नाइट्रोजन (N)',
            en: 'Available Nitrogen (N)',
          },
          value: '192',
          numericValue: 192,
          editable: true,
          unit: { kn: 'ಕೆಜಿ/ಹೆ', hi: 'किग्रा/हे', en: 'kg/ha' },
          level: 'low',
          optimalRange: { kn: '280–560', hi: '280–560', en: '280–560' },
          note: {
            kn: 'ಕಡಿಮೆ; 1% ಯೂರಿಯಾ ಎಲೆ ಸಿಂಪಡಣೆ ಕಾಳು ತೂಕ ಹೆಚ್ಚಿಸುತ್ತದೆ.',
            hi: 'कम; 1% यूरिया का हल्का पर्णीय छिड़काव दाने का वजन बढ़ाता है।',
            en: 'Low; light 1% Urea foliar feed supports grain weight.',
          },
        },
        {
          id: 'p',
          label: {
            kn: 'ಲಭ್ಯವಿರುವ ರಂಜಕ (P)',
            hi: 'उपलब्ध फॉस्फोरस (P)',
            en: 'Available Phosphorus (P)',
          },
          value: '16',
          numericValue: 16,
          editable: true,
          unit: { kn: 'ಕೆಜಿ/ಹೆ', hi: 'किग्रा/हे', en: 'kg/ha' },
          level: 'medium',
          optimalRange: { kn: '11–25', hi: '11–25', en: '11–25' },
          note: {
            kn: 'ತೆನೆ ಬೆಳವಣಿಗೆಗೆ ಸಾಕಷ್ಟಿದೆ.',
            hi: 'बाली विकास के लिए पर्याप्त।',
            en: 'Adequate for earhead development.',
          },
        },
        {
          id: 'k',
          label: {
            kn: 'ಲಭ್ಯವಿರುವ ಪೊಟ್ಯಾಶ್ (K)',
            hi: 'उपलब्ध पोटाश (K)',
            en: 'Available Potassium (K)',
          },
          value: '175',
          numericValue: 175,
          editable: true,
          unit: { kn: 'ಕೆಜಿ/ಹೆ', hi: 'किग्रा/हे', en: 'kg/ha' },
          level: 'medium',
          optimalRange: { kn: '140–280', hi: '140–280', en: '140–280' },
          note: {
            kn: 'ಸಮತೋಲಿತ; ಗಿಡ ಬೀಳದಂತೆ ಕಾಂಡಕ್ಕೆ ಬಲ ನೀಡುತ್ತದೆ.',
            hi: 'संतुलित; पौधे को गिरने से बचाने के लिए तने को मजबूत रखता है।',
            en: 'Balanced; supports stalk strength against lodging.',
          },
        },
        {
          id: 'zn',
          label: {
            kn: 'ಲಭ್ಯವಿರುವ ಜಿಂಕ್ (Zn)',
            hi: 'उपलब्ध जिंक (Zn)',
            en: 'Available Zinc (Zn)',
          },
          value: '0.48',
          numericValue: 0.48,
          editable: true,
          unit: { kn: 'ppm', hi: 'ppm', en: 'ppm' },
          level: 'low',
          optimalRange: { kn: '> 0.60', hi: '> 0.60', en: '> 0.60' },
          note: {
            kn: 'ಕೊರತೆ ಇದೆ; 0.5% ಜಿಂಕ್ ಸಲ್ಫೇಟ್ ಎಲೆ ಸಿಂಪಡಣೆ ಮಾಡಿ.',
            hi: 'कमी है; 0.5% जिंक सल्फेट का पर्णीय छिड़काव करें।',
            en: 'Deficient; pair 0.5% Zinc Sulphate with foliar spray.',
          },
        },
      ],
    },
    fertilizerTasks: [
      {
        id: 'fert-mandya-urea-zn',
        title: {
          kn: '1% ಯೂರಿಯಾ + 0.5% ಜಿಂಕ್ ಸಲ್ಫೇಟ್ ಎಲೆ ಸಿಂಪಡಣೆ',
          hi: '1% यूरिया + 0.5% जिंक सल्फेट पर्णीय पोषण',
          en: '1% Urea + 0.5% Zinc Sulphate Foliar Boost',
        },
        productName: {
          kn: 'ಯೂರಿಯಾ + ಜಿಂಕ್ ಸಲ್ಫೇಟ್ (0.25% ಸುಣ್ಣದೊಂದಿಗೆ ಸಮತೋಲಿತ)',
          hi: 'कम-बायूरेट यूरिया + चिलेटेड जिंक सल्फेट (या 0.25% चूने के साथ 0.5% ZnSO4)',
          en: 'Low-biuret Urea + Chelated Zinc Sulphate (or 0.5% ZnSO4 neutralized with 0.25% lime)',
        },
        dosePerAcre: {
          kn: 'ಪ್ರತಿ ಎಕರೆಗೆ 200 ಲೀ ನೀರಿನಲ್ಲಿ 2 ಕೆಜಿ ಯೂರಿಯಾ + 1 ಕೆಜಿ ಜಿಂಕ್ ಸಲ್ಫೇಟ್',
          hi: '200 लीटर पानी में 2 किग्रा यूरिया + 1 किग्रा ZnSO4 / एकड़',
          en: '2 kg Urea + 1 kg ZnSO4 in 200 L water / acre',
        },
        totalDoseForFarm: {
          kn: '600 ಲೀ ನೀರಿನಲ್ಲಿ 6 ಕೆಜಿ ಯೂರಿಯಾ + 3 ಕೆಜಿ ಜಿಂಕ್ ಸಲ್ಫೇಟ್ (3 ಎಕರೆಗೆ)',
          hi: '600 लीटर पानी में 6 किग्रा यूरिया + 3 किग्रा ZnSO4 (3 एकड़ के लिए)',
          en: '6 kg Urea + 3 kg ZnSO4 in 600 L water (for 3 acres)',
        },
        applicationMethod: {
          kn: 'ಪೂರಕ ರಕ್ಷಣಾತ್ಮಕ ನೀರಾವರಿ ನೀಡಿದ ನಂತರ ಬೆಳಗಿನ ವೇಳೆ ಎಲೆ ಸಿಂಪಡಣೆ',
          hi: 'पूरक रक्षक सिंचाई के ठीक बाद सुबह नैपसैक स्प्रेयर से छिड़काव',
          en: 'Early morning knapsack spray right after supplemental protective watering',
        },
        dueDate: '2026-12-05',
        reason: {
          kn: 'ನವೆಂಬರ್ 10ರ ಮಣ್ಣು ಪರೀಕ್ಷೆಯಲ್ಲಿ ಸಾರಜನಕ (192 ಕೆಜಿ/ಹೆ) ಮತ್ತು ಜಿಂಕ್ (0.48 ppm) ಕಡಿಮೆ ಇವೆ; ಒಣ ವಾತಾವರಣದಲ್ಲಿ ಕಾಳು ತುಂಬಲು ಎಲೆ ಸಿಂಪಡಣೆ ಪರಿಣಾಮಕಾರಿ.',
          hi: '10 नवंबर की मिट्टी रिपोर्ट में नाइट्रोजन (192 किग्रा/हे) और जिंक (0.48 ppm) कम हैं; सूखे के दौर में दाना भरने के लिए पर्णीय पोषण सबसे प्रभावी है।',
          en: 'Soil report (10 Nov) shows low Nitrogen (192 kg/ha) and Zinc deficiency (0.48 ppm); foliar nutrition feeds filling grains efficiently under dry-spell conditions.',
        },
        soilMetricRef: {
          kn: 'N: 192 ಕೆಜಿ/ಹೆ (ಕಡಿಮೆ) · Zn: 0.48 ppm (ಕಡಿಮೆ)',
          hi: 'N: 192 किग्रा/हे (कम) · Zn: 0.48 ppm (कम)',
          en: 'N: 192 kg/ha (Low) · Zn: 0.48 ppm (Low)',
        },
        isPrimaryNext: true,
      },
      {
        id: 'fert-mandya-fym',
        title: {
          kn: 'ಕಟಾವಿನ ನಂತರ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ಮತ್ತು ಹಸಿರೆಲೆ ಗೊಬ್ಬರ ಯೋಜನೆ',
          hi: 'कटाई के बाद गोबर खाद और हरी पत्ती मिलाने की योजना',
          en: 'Post-Harvest FYM & Green Leaf Incorporation Plan',
        },
        productName: {
          kn: 'ಚೆನ್ನಾಗಿ ಕೊಳೆತ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ + ಹೊಂಗೆ / ಗ್ಲಿರಿಸೀಡಿಯಾ ಹಸಿರೆಲೆ',
          hi: 'अच्छी सड़ी गोबर खाद + करंज / ग्लिरिसिडिया हरी पत्तियां',
          en: 'Well-decomposed Farmyard Manure + Pongamia / Gliricidia green leaves',
        },
        dosePerAcre: {
          kn: 'ಬೇಸಿಗೆ ಉಳುಮೆಗೂ ಮುನ್ನ ಪ್ರತಿ ಎಕರೆಗೆ 3 ಟನ್ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ',
          hi: 'गर्मी की जुताई से पहले 3 टन गोबर खाद / एकड़',
          en: '3 tonnes FYM / acre before summer ploughing',
        },
        totalDoseForFarm: {
          kn: '9 ಟನ್ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ (3 ಎಕರೆಗೆ)',
          hi: '9 टन गोबर खाद (3 एकड़ के लिए)',
          en: '9 tonnes FYM (for 3 acres)',
        },
        applicationMethod: {
          kn: 'ರಾಗಿ ಕಟಾವಿನ ನಂತರ ಹರಡಿ ಉಳುಮೆ ಮಾಡಿ ಮಣ್ಣಿನಲ್ಲಿ ಸೇರಿಸುವುದು',
          hi: 'रागी की कटाई के बाद फैलाकर जुताई से मिट्टी में मिलाना',
          en: 'Broadcast and incorporate into moisture-conserving bunds after ragi harvest',
        },
        dueDate: '2026-12-28',
        reason: {
          kn: 'ಕಡಿಮೆ ಇರುವ ಸಾವಯವ ಇಂಗಾಲ (0.44%) ಹೆಚ್ಚಿಸಿ ಮುಂದಿನ ಹಂಗಾಮಿನಲ್ಲಿ ಮಣ್ಣಿನ ತೇವಾಂಶ ಹೆಚ್ಚು ಕಾಲ ಉಳಿಯುವಂತೆ ಮಾಡುತ್ತದೆ.',
          hi: 'कम जैविक कार्बन (0.44%) को बढ़ाता है ताकि अगले मौसम में वर्षा आधारित फसल के लिए मिट्टी अधिक देर तक नमी रोक सके।',
          en: 'Rebuilds low Organic Carbon (0.44%) so next season’s rainfed crop holds soil moisture longer between showers.',
        },
        soilMetricRef: {
          kn: 'ಸಾವಯವ ಇಂಗಾಲ: 0.44% (ಕಡಿಮೆ)',
          hi: 'जैविक कार्बन: 0.44% (कम)',
          en: 'Organic Carbon: 0.44% (Low)',
        },
        isPrimaryNext: false,
      },
    ],
    irrigation: {
      methodTitle: {
        kn: 'ಮಳೆಯಾಶ್ರಿತ + ಪೂರಕ ನೀರಾವರಿ',
        hi: 'वर्षा आधारित + पूरक सिंचाई',
        en: 'Rainfed with Supplemental Irrigation',
      },
      methodShort: {
        kn: 'ಮಳೆಯಾಶ್ರಿತ + ಪೂರಕ ನೀರಾವರಿ',
        hi: 'वर्षा आधारित + पूरक',
        en: 'Rainfed + supplemental',
      },
      waterSource: {
        kn: 'ಮುಂಗಾರು ಮಳೆ + ಗ್ರಾಮದ ಚೆಕ್-ಡ್ಯಾಮ್ ಮತ್ತು ಹಂಚಿಕೆ ತೆರೆದ ಬಾವಿ',
        hi: 'मानसून वर्षा + गांव का चेक-डैम और साझा खुला कुआं',
        en: 'Monsoon rainfall + village check-dam & shared open well',
      },
      waterSourceDetail: {
        kn: 'ಬದುಗಳ ಮೂಲಕ ಮಳೆನೀರು ಸಂಗ್ರಹಣೆ; ದೀರ್ಘ ಒಣ ಹವೆಯಲ್ಲಿ ಕೀಲಾರ ಚೆಕ್-ಡ್ಯಾಮ್ ಬಳಿಯ ತೆರೆದ ಬಾವಿಯಿಂದ ಪೋರ್ಟಬಲ್ ಪೈಪ್ ಮೂಲಕ ಪೂರಕ ನೀರಾವರಿ.',
        hi: 'खेत की मेड़ों से वर्षा जल संरक्षण; लंबे सूखे अंतराल में कीलारा चेक-डैम के पास साझा कुएं से पोर्टेबल 3-इंच पीवीसी पाइप द्वारा रक्षक सिंचाई।',
        en: 'Primary moisture from northeast showers conserved by field bunds; portable 3-inch PVC pipes draw protective water from the shared open well near Keelara check-dam.',
      },
      fieldConditionHeadline: {
        kn: 'ನವೆಂಬರ್ 23ರಿಂದ 11 ಒಣ ದಿನಗಳು · ಕಾಳು ತುಂಬುವ ಹಂತದಲ್ಲಿ 38% ಮಣ್ಣಿನ ತೇವಾಂಶ',
        hi: '23 नवंबर से 11 सूखे दिन · दाना भरने की अवस्था में 38% निचली मिट्टी की नमी',
        en: '11 dry days since 23 Nov · 38% subsoil moisture during grain filling',
      },
      fieldConditionDetail: {
        kn: 'ಮದ್ದೂರಿನಲ್ಲಿ ಮುಂದಿನ 72 ಗಂಟೆ ಮಳೆ ಮುನ್ಸೂಚನೆ ಇಲ್ಲ. ತೆನೆಯಲ್ಲಿ ಕಾಳು ತುಂಬುವ ಹಂತದಲ್ಲಿ ನೀರಿನ ಕೊರತೆಯಾದರೆ ಜೊಳ್ಳು ಕಾಳು ಹೆಚ್ಚಾಗುತ್ತದೆ; ಒಂದು ಲಘು ಪೂರಕ ನೀರಾವರಿ ಅಗತ್ಯ.',
        hi: 'मद्दूर में अगले 72 घंटों में बारिश की संभावना नहीं है। दाना भरने की अवस्था रागी की उपज के लिए सबसे संवेदनशील है; एक हल्की पूरक सिंचाई खोखले दानों को रोकती है।',
        en: 'No rain forecast for the next 72 hours across Maddur. Earhead grain filling is the single most moisture-sensitive stage for ragi yield; one light supplemental irrigation prevents chaffy grains.',
      },
      moistureReading: {
        kn: '38% ಒಳಮಣ್ಣಿನ ತೇವಾಂಶ (ರಕ್ಷಣಾ ಮಿತಿ: 40%)',
        hi: '38% निचली मिट्टी की नमी (रक्षक सीमा: 40%)',
        en: '38% subsoil moisture (protective threshold: 40%)',
      },
      lastRainDate: '2026-11-23',
      lastIrrigatedDate: '2026-11-16',
      nextAction: {
        kn: '48 ಗಂಟೆಗಳ ಒಳಗೆ ಬದುಗಳ ಮೂಲಕ 1 ಲಘು ರಕ್ಷಣಾತ್ಮಕ ನೀರಾವರಿ (35 ಮಿ.ಮೀ) ನೀಡಿ',
        hi: '48 घंटों के भीतर क्यारियों में 1 हल्की रक्षक सिंचाई (35 मिमी) दें',
        en: 'Give 1 light protective irrigation (35 mm) via bunded check-basin within 48 hours',
      },
      scheduleSteps: [
        {
          kn: 'ನಾಳೆ (ಡಿಸೆಂಬರ್ 5) ಬೆಳಿಗ್ಗೆ 9:00 ಗಂಟೆಯೊಳಗೆ ಹಂಚಿಕೆ ಬಾವಿ ಪಂಪ್ ಸಮಯ ಕಾಯ್ದಿರಿಸಿ.',
          hi: 'कल (5 दिसंबर) सुबह 9:00 बजे से पहले साझा खुले कुएं के पंप की बारी तय करें।',
          en: 'Book the shared open-well pump slot for tomorrow morning (5 Dec) before 9:00 AM.',
        },
        {
          kn: 'ಎಲ್ಲಾ 3 ಬದುಗಳ ಹೊಲಗಳಿಗೆ 35 ಮಿ.ಮೀ ಲಘು ನೀರು ಹರಿಸಿ—ತಗ್ಗು ಭಾಗದಲ್ಲಿ ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.',
          hi: 'तीनों मेड़ वाले प्लॉट में 35 मिमी हल्की सिंचाई दें—निचले कोनों में जलभराव न होने दें।',
          en: 'Run light 35 mm protective irrigation across all 3 bunded plots—avoid waterlogging low corners.',
        },
        {
          kn: 'ಮರುದಿನ ಬೆಳಿಗ್ಗೆ ಗಿಡಗಳು ತಾಜಾವಾಗಿರುವಾಗ 1% ಯೂರಿಯಾ + 0.5% ಜಿಂಕ್ ಸಿಂಪಡಿಸಿ.',
          hi: 'अगली सुबह फसल ताज़ा रहने पर 1% यूरिया + 0.5% जिंक का पर्णीय छिड़काव करें।',
          en: 'Follow with 1% Urea + 0.5% Zinc foliar spray the next morning while crop canopy is turgid.',
        },
      ],
    },
    market: {
      primaryMandi: {
        kn: 'ಮಂಡ್ಯ ಎಪಿಎಂಸಿ ಮಾರುಕಟ್ಟೆ',
        hi: 'मांड्या एपीएमसी मंडी',
        en: 'Mandya APMC Mandi',
      },
      district: {
        kn: 'ಮಂಡ್ಯ',
        hi: 'मांड्या',
        en: 'Mandya',
      },
      commodity: {
        kn: 'ರಾಗಿ (GPU-28 ತಳಿ)',
        hi: 'रागी (मड़ुआ · GPU-28)',
        en: 'Ragi (Finger Millet · GPU-28)',
      },
      grade: {
        kn: 'ಸ್ವಚ್ಛ FAQ ಕಾಳು (< 12% ತೇವಾಂಶ)',
        hi: 'स्वच्छ FAQ दाना (< 12% नमी)',
        en: 'Clean FAQ grain (< 12% moisture)',
      },
      unit: {
        kn: 'ಪ್ರತಿ ಕ್ವಿಂಟಲ್ (100 ಕೆಜಿ)',
        hi: 'प्रति क्विंटल (100 किग्रा)',
        en: 'per quintal (100 kg)',
      },
      unitShort: {
        kn: '/ ಕ್ವಿಂಟಲ್',
        hi: '/ क्विंटल',
        en: '/ quintal',
      },
      secondaryUnitNote: {
        kn: 'ರಾಜ್ಯ ಬೆಂಬಲ ಬೆಲೆ (MSP) ಮಟ್ಟಕ್ಕೆ ಸಮನಾಗಿದೆ (₹4,290/ಕ್ವಿಂ)',
        hi: 'राज्य न्यूनतम समर्थन मूल्य (MSP) मानक के अनुरूप (₹4,290/क्विंटल)',
        en: 'Aligns with state MSP procurement benchmark (₹4,290/qtl)',
      },
      latestDate: '2026-12-03',
      modalPrice: 4290,
      minPrice: 4050,
      maxPrice: 4420,
      previousModalPrice: 4230,
      arrivalsTonnes: 168,
      advisoryNote: {
        kn: 'ನಿನ್ನೆ (ಡಿಸೆಂಬರ್ 3) ಮಂಡ್ಯ ಎಪಿಎಂಸಿಯಲ್ಲಿ ರಾಗಿ ₹4,290/ಕ್ವಿಂಟಲ್ ದರದಲ್ಲಿ ಸ್ಥಿರವಾಗಿತ್ತು. ಸ್ವಚ್ಛವಾಗಿ ಒಣಗಿಸಿದ GPU-28 ರಾಗಿಗೆ ₹130 ಹೆಚ್ಚು ದರ ಸಿಗುತ್ತಿದೆ.',
        hi: 'कल (3 दिसंबर) मांड्या एपीएमसी ₹4,290 प्रति क्विंटल पर स्थिर बंद हुई। धूप में सूखी साफ GPU-28 रागी को ₹130 अधिक भाव मिल रहा है।',
        en: 'Mandya APMC closed steady at ₹4,290/qtl yesterday (3 Dec). Clean sun-dried GPU-28 lots are fetching ₹130 above modal rate.',
      },
      defaultTargetPrice: 4380,
      defaultPlannedQuintals: 28,
      history: [
        { date: '2026-11-27', modalPrice: 4160, minPrice: 3940, maxPrice: 4300, arrivalsTonnes: 192 },
        { date: '2026-11-28', modalPrice: 4190, minPrice: 3960, maxPrice: 4320, arrivalsTonnes: 185 },
        { date: '2026-11-29', modalPrice: 4200, minPrice: 3980, maxPrice: 4340, arrivalsTonnes: 174 },
        { date: '2026-11-30', modalPrice: 4215, minPrice: 4000, maxPrice: 4360, arrivalsTonnes: 180 },
        { date: '2026-12-01', modalPrice: 4240, minPrice: 4010, maxPrice: 4390, arrivalsTonnes: 172 },
        { date: '2026-12-02', modalPrice: 4230, minPrice: 4020, maxPrice: 4380, arrivalsTonnes: 176 },
        { date: '2026-12-03', modalPrice: 4290, minPrice: 4050, maxPrice: 4420, arrivalsTonnes: 168 },
      ],
      nearbyMandis: [
        {
          id: 'mandi-mandya-apmc',
          mandiName: { kn: 'ಮಂಡ್ಯ ಎಪಿಎಂಸಿ', hi: 'मांड्या एपीएमसी', en: 'Mandya APMC' },
          district: { kn: 'ಮಂಡ್ಯ', hi: 'मांड्या', en: 'Mandya' },
          distanceKm: 18,
          date: '2026-12-03',
          modalPrice: 4290,
          minPrice: 4050,
          maxPrice: 4420,
          unit: { kn: '/ ಕ್ವಿಂಟಲ್', hi: '/ क्विंटल', en: '/ quintal' },
          trendNote: {
            kn: 'ಬೆಂಬಲ ಬೆಲೆ ಖರೀದಿ ಕೇಂದ್ರ ಸಕ್ರಿಯ',
            hi: 'एमएसपी खरीद केंद्र सक्रिय',
            en: 'MSP procurement desk active',
          },
        },
        {
          id: 'mandi-maddur',
          mandiName: { kn: 'ಮದ್ದೂರು ಎಪಿಎಂಸಿ', hi: 'मद्दूर एपीएमसी', en: 'Maddur APMC' },
          district: { kn: 'ಮಂಡ್ಯ', hi: 'मांड्या', en: 'Mandya' },
          distanceKm: 9,
          date: '2026-12-03',
          modalPrice: 4240,
          minPrice: 4000,
          maxPrice: 4360,
          unit: { kn: '/ ಕ್ವಿಂಟಲ್', hi: '/ क्विंटल', en: '/ quintal' },
          trendNote: {
            kn: 'ಹತ್ತಿರದ ಮಾರುಕಟ್ಟೆ · ಕಡಿಮೆ ಸಾಗಾಟ ವೆಚ್ಚ',
            hi: 'नज़दीकी मंडी · कम ढुलाई खर्च',
            en: 'Nearest yard · lower cartage cost',
          },
        },
        {
          id: 'mandi-mysuru',
          mandiName: {
            kn: 'ಮೈಸೂರು ಬಂಡಿಪಾಳ್ಯ',
            hi: 'मैसूरु बंडीपाल्या',
            en: 'Mysuru Bandipalya',
          },
          district: { kn: 'ಮೈಸೂರು', hi: 'मैसूरु', en: 'Mysuru' },
          distanceKm: 62,
          date: '2026-12-04',
          modalPrice: 4350,
          minPrice: 4120,
          maxPrice: 4490,
          unit: { kn: '/ ಕ್ವಿಂಟಲ್', hi: '/ क्विंटल', en: '/ quintal' },
          trendNote: {
            kn: 'ಇಂದು ನವೀಕರಿಸಲಾಗಿದೆ · ಮಿಲ್ ಖರೀದಿ ಸಕ್ರಿಯ',
            hi: 'आज अपडेट · मिल खरीदार सक्रिय',
            en: 'Updated today · millers buying clean lots',
          },
        },
      ],
    },
    cropDoctorIssues: [
      {
        id: 'issue-ragi-blast',
        title: {
          kn: 'ರಾಗಿ ತೆನೆ ಮತ್ತು ಕುತ್ತಿಗೆ ಬೆಂಕಿ ರೋಗ (Blast) ಎಚ್ಚರಿಕೆ',
          hi: 'रागी बाली और गर्दन झुलसा (ब्लास्ट) ओस चेतावनी',
          en: 'Finger & Neck Blast Dew Watch',
        },
        localName: {
          kn: 'ಬೆಳಗಿನ ಇಬ್ಬನಿಯಿಂದ ಬರುವ ಬೆಂಕಿ ರೋಗ',
          hi: 'पाइरिकुलेरिया ग्रिसिया बाली रोग निगरानी',
          en: 'Pyricularia grisea earhead watch',
        },
        category: 'disease',
        riskLevel: 'high',
        defaultStatus: 'action-needed',
        observedDate: '2026-12-03',
        imageSrc: '/images/ragi-finger-blast.jpg',
        imageAlt: {
          kn: 'ಬೆಳಗಿನ ಇಬ್ಬನಿ ಇರುವ ರಾಗಿ ತೆನೆಯ ಬೆರಳುಗಳು ಮತ್ತು ಕುತ್ತಿಗೆಯಲ್ಲಿ ಕಂದು-ಬೂದು ರೋಗದ ಕಲೆಗಳು',
          hi: 'सुबह की ओस वाली रागी की बाली और गर्दन पर भूरे-धूसर झुलसा धब्बे',
          en: 'Finger millet ragi earhead panicles with morning dew showing dark brownish-grey lesions along two fingers and neck',
        },
        summary: {
          kn: 'GPU-28 ತಳಿಗೆ ರೋಗನಿರೋಧಕ ಶಕ್ತಿ ಇದ್ದರೂ, ಮಂಡ್ಯದ ತಂಪಾದ ಇಬ್ಬನಿ ವಾತಾವರಣದಲ್ಲಿ ತೆನೆ ಕುತ್ತಿಗೆ ಕಪ್ಪಾಗುತ್ತಿದೆಯೇ ಎಂದು ಹೊಲದ ಅಂಚಿನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
          hi: 'GPU-28 में अच्छी सहनशीलता है, लेकिन मांड्या की ठंडी सुबह की भारी ओस में बाली के नीचे काले धब्बों के लिए किनारों की जांच ज़रूरी है।',
          en: 'GPU-28 has good genetic tolerance, but chilly Mandya mornings with heavy dew during earhead emergence require border-row scouting for dark neck lesions.',
        },
        symptoms: [
          {
            id: 'rb-1',
            text: {
              kn: 'ತೆನೆಯ ಕೆಳಗಿನ ಕುತ್ತಿಗೆ ಭಾಗದಲ್ಲಿ ಕಂದು-ಕಪ್ಪು ಬಣ್ಣ',
              hi: 'बाली के ठीक नीचे गर्दन पर भूरा-काला रंग पड़ना',
              en: 'Brownish-black darkening just below the earhead neck',
            },
          },
          {
            id: 'rb-2',
            text: {
              kn: 'ತೆನೆಯ ಬೆರಳುಗಳು ತುದಿಯಿಂದ ಒಣಗಿ ಬೂದು ಬಣ್ಣದ ಪುಡಿ ಕಾಣಿಸುವುದು',
              hi: 'सुबह की ओस में दो या अधिक उंगलियों का सिरे से सूखना और धूसर फफूंद दिखना',
              en: 'Two or more curved fingers drying from the tip with grey fungal bloom in morning dew',
            },
          },
          {
            id: 'rb-3',
            text: {
              kn: 'ಬಾಧಿತ ಬೆರಳುಗಳಲ್ಲಿ ಕಾಳು ತುಂಬದೆ ಜೊಳ್ಳಾಗುವುದು',
              hi: 'प्रभावित बाली में दाने न भरकर खोखले रह जाना',
              en: 'Chaffy, unfilled spikelets on affected fingers',
            },
          },
        ],
        immediateActions: [
          {
            kn: 'ಡಿಸೆಂಬರ್ 4–5ರ ಬೆಳಿಗ್ಗೆ ನೆರಳಿನ ಅಂಚಿನ ಸಾಲುಗಳಲ್ಲಿ 20 ತೆನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
            hi: '4–5 दिसंबर की सुबह छायादार किनारे की कतारों में 20 बालियों की जांच करें।',
            en: 'Scout 20 random earheads in shaded border rows early morning on 4–5 Dec.',
          },
          {
            kn: '2% ಕ್ಕಿಂತ ಹೆಚ್ಚು ತೆನೆಗಳಲ್ಲಿ ಕುತ್ತಿಗೆ ಕಲೆ ಕಂಡರೆ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರದ ಸಲಹೆಯಂತೆ ಸ್ಯೂಡೋಮೊನಾಸ್ (5 ಗ್ರಾಂ/ಲೀ) ಅಥವಾ ಟ್ರೈಸೈಕ್ಲಾಜೋಲ್ (0.6 ಗ್ರಾಂ/ಲೀ) ಸಿಂಪಡಿಸಿ.',
            hi: 'यदि 2% से अधिक बालियों में गर्दन पर धब्बे दिखें तो कृषि केंद्र की सलाह से स्यूडोमोनास (5 ग्रा/ली) या ट्राइसाइक्लाज़ोल 75% WP (0.6 ग्रा/ली) छिड़कें।',
            en: 'If neck lesions appear on > 2% earheads, spray Pseudomonas fluorescens (5 g/L) or Tricyclazole 75% WP (0.6 g/L) per Raitha Samparka Kendra guidance.',
          },
          {
            kn: 'ಈಗ ಹೆಚ್ಚು ಯೂರಿಯಾ ಎರಚಬೇಡಿ—ಅದು ತೆನೆ ಕುತ್ತಿಗೆಯನ್ನು ಮೃದುಗೊಳಿಸಿ ರೋಗಕ್ಕೆ ದಾರಿ ಮಾಡುತ್ತದೆ.',
            hi: 'अभी अधिक यूरिया का छिड़काव न करें—अतिरिक्त नाइट्रोजन बाली की गर्दन को नरम बनाता है।',
            en: 'Avoid applying heavy broadcast urea now—excess nitrogen softens neck tissue.',
          },
        ],
        preventiveTip: {
          kn: 'ಬದುಗಳ ಸುತ್ತಲಿನ ಕಳೆ ಹುಲ್ಲನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ; ಅವು ಬೆಂಕಿ ರೋಗದ ಬೀಜಕಗಳಿಗೆ ಆಶ್ರಯ ನೀಡುತ್ತವೆ.',
          hi: 'खेत की मेड़ों को खरपतवार से साफ रखें; चेक-डैम के किनारे की जंगली घास फफूंद के बीजाणु फैलाती है।',
          en: 'Keep field bunds weed-free; wild grassy weeds around check-dam edges harbor blast spores.',
        },
        linkedCondition: {
          kn: 'ಡಿಸೆಂಬರ್ ತಂಪು ಇಬ್ಬನಿ · ತೆನೆ ಹಂತ (73ನೇ ದಿನ)',
          hi: 'दिसंबर की ठंडी ओस · बाली अवस्था (दिन 73)',
          en: 'Cool December dew · Earhead stage (Day 73)',
        },
      },
      {
        id: 'issue-ragi-zinc',
        title: {
          kn: 'ಜಿಂಕ್ ಕೊರತೆಯ ಎಲೆ ಬಿಳಿಚಿಕೊಳ್ಳುವಿಕೆ',
          hi: 'जिंक की कमी से पत्तियों में पीली धारियां',
          en: 'Zinc Deficiency Leaf Striping',
        },
        localName: {
          kn: 'ಹೊಸ ಎಲೆಗಳಲ್ಲಿ ಹಳದಿ-ಬಿಳಿ ಪಟ್ಟೆಗಳು',
          hi: 'नई पत्तियों में शिराओं के बीच पीलापन',
          en: 'Interveinal chlorosis in young leaves',
        },
        category: 'nutrient',
        riskLevel: 'moderate',
        defaultStatus: 'monitoring',
        observedDate: '2026-12-01',
        imageSrc: '/images/ragi-zinc-chlorosis.jpg',
        imageAlt: {
          kn: 'ರಾಗಿ ಎಲೆಗಳ ನಾಳಗಳ ನಡುವೆ ಹಳದಿ-ಬಿಳಿ ಪಟ್ಟೆಗಳು (ಜಿಂಕ್ ಕೊರತೆ)',
          hi: 'रागी की नई पत्तियों पर पीली-सफेद धारियां (जिंक की कमी)',
          en: 'Finger millet ragi leaves showing pale yellowish-white interveinal chlorotic striping',
        },
        summary: {
          kn: 'ಹೊಸ ಮೇಲಿನ ಎಲೆಗಳಲ್ಲಿ ಕಾಣುವ ಹಳದಿ-ಬಿಳಿ ಪಟ್ಟೆಗಳು ನವೆಂಬರ್ 10ರ ಮಣ್ಣು ಪರೀಕ್ಷೆಯ ಜಿಂಕ್ ಕೊರತೆಗೆ (0.48 ppm) ಹೊಂದಿಕೆಯಾಗುತ್ತವೆ.',
          hi: 'नई ऊपरी पत्तियों पर हल्की पीली-सफेद धारियां 10 नवंबर की मिट्टी रिपोर्ट में जिंक की कमी (0.48 ppm) से मेल खाती हैं।',
          en: 'Pale yellow-white striping on younger upper leaves matches the 10 Nov soil report (Zinc 0.48 ppm, Low).',
        },
        symptoms: [
          {
            id: 'rz-1',
            text: {
              kn: 'ಹೊಸ ಎಲೆಗಳ ನಾಳಗಳಿಗೆ ಸಮಾನಾಂತರವಾಗಿ ಹಳದಿ-ಬಿಳಿ ಪಟ್ಟೆಗಳು',
              hi: 'नई पत्तियों की शिराओं के समानांतर हल्की पीली-सफेद पट्टियां',
              en: 'Pale yellow-white bands running parallel to leaf veins on newer leaves',
            },
          },
          {
            id: 'rz-2',
            text: {
              kn: 'ಹೊಲದ ಕಲ್ಲು ಮಿಶ್ರಿತ ಎತ್ತರದ ಭಾಗದಲ್ಲಿ ತೆನೆಗಳು ಸ್ವಲ್ಪ ಚಿಕ್ಕದಾಗಿರುವುದು',
              hi: 'प्लॉट 2 के ऊंचे कंकरीले हिस्सों में बालियों का आकार थोड़ा छोटा रहना',
              en: 'Slightly shorter earheads in gravelly higher patches of plot 2',
            },
          },
        ],
        immediateActions: [
          {
            kn: 'ಪೂರಕ ನೀರಾವರಿ ನೀಡಿದ ನಂತರ ಡಿಸೆಂಬರ್ 5ರಂದು ನಿಗದಿತ 0.5% ಜಿಂಕ್ ಸಲ್ಫೇಟ್ + 1% ಯೂರಿಯಾ ಸಿಂಪಡಿಸಿ.',
            hi: 'रक्षक सिंचाई के बाद 5 दिसंबर को निर्धारित 0.5% जिंक सल्फेट + 1% यूरिया का पर्णीय छिड़काव करें।',
            en: 'Apply the scheduled 0.5% Zinc Sulphate + 1% Urea foliar boost on 5 Dec right after protective irrigation.',
          },
          {
            kn: 'ಎಲೆ ಸುಡುವುದನ್ನು ತಡೆಯಲು ಸಾಮಾನ್ಯ ಜಿಂಕ್ ಸಲ್ಫೇಟ್ ಜೊತೆ 0.25% ಸುಣ್ಣ ಬೆರೆಸಿ.',
            hi: 'पत्तियां जलने से बचाने के लिए सामान्य जिंक सल्फेट के साथ 0.25% चूना मिलाएं।',
            en: 'Mix 0.25% lime with non-chelated ZnSO4 to prevent any leaf scorch.',
          },
        ],
        preventiveTip: {
          kn: 'ಮುಂದಿನ ಬಿತ್ತನೆಗೂ ಮುನ್ನ ಎಕರೆಗೆ 5 ಕೆಜಿ ಜಿಂಕ್ ಸಲ್ಫೇಟ್ ಅನ್ನು ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರದೊಂದಿಗೆ ಬೆರೆಸಿ ಹಾಕಿ.',
          hi: 'स्थायी सुधार के लिए अगले मौसम में बुवाई से पहले 5 किग्रा जिंक सल्फेट प्रति एकड़ गोबर खाद में मिलाकर डालें।',
          en: 'Enrich post-harvest FYM with 5 kg Zinc Sulphate/acre next sowing season for lasting correction.',
        },
        linkedCondition: {
          kn: 'ಮಣ್ಣಿನ Zn: 0.48 ppm (ಕಡಿಮೆ) · ವರದಿ: 10 ನವೆಂ',
          hi: 'मिट्टी Zn: 0.48 ppm (कम) · रिपोर्ट: 10 नवं',
          en: 'Soil Zn: 0.48 ppm (Low) · Report: 10 Nov',
        },
      },
      {
        id: 'issue-ragi-borer',
        title: {
          kn: 'ಗುಲಾಬಿ ಕಾಂಡ ಕೊರಕ ಹುಳು ಪರಿಶೀಲನೆ',
          hi: 'गुलाबी तना छेदक (स्टेम बोरर) सीमा जांच',
          en: 'Pink Stem Borer Border Check',
        },
        localName: {
          kn: 'ಅಂಚಿನ ಸಾಲುಗಳಲ್ಲಿ ಬಿಳಿ ತೆನೆ ಪರಿಶೀಲನೆ',
          hi: 'बाहरी कतारों में सफेद बाली की निगरानी',
          en: 'White-ear scouting along outer rows',
        },
        category: 'pest',
        riskLevel: 'low',
        defaultStatus: 'checked',
        observedDate: '2026-11-30',
        summary: {
          kn: 'ನವೆಂಬರ್ 30ರಂದು ಎಲ್ಲಾ 3 ಬದುಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ; 1% ಕ್ಕಿಂತ ಕಡಿಮೆ ಬಿಳಿ ತೆನೆ ಕಂಡಿದೆ. ಪಕ್ಷಿ ಕೂರುವ ಗೂಟಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳಿ.',
          hi: '30 नवंबर को तीनों मेड़ों का निरीक्षण किया गया; 1% से कम सफेद बालियां मिलीं। प्राकृतिक कीट नियंत्रण के लिए पक्षी मचान बनाए रखें।',
          en: 'Walked all 3 bunds on 30 Nov; fewer than 1% white-ears noticed. Keep natural bird perches standing for free pest control.',
        },
        symptoms: [
          {
            id: 'sb-1',
            text: {
              kn: 'ಕಾಂಡದಿಂದ ಸುಲಭವಾಗಿ ಕಿತ್ತುಬರುವ ಖಾಲಿ ಬಿಳಿ ಒಣಗಿದ ತೆನೆಗಳು',
              hi: 'सूखी खाली सफेद बालियां जो तने से आसानी से खिंचकर निकल आती हैं',
              en: 'Empty white dried earheads that pull out easily from the stem',
            },
          },
          {
            id: 'sb-2',
            text: {
              kn: 'ಕೆಳ ಕಾಂಡದ ಮೇಲೆ ಸಣ್ಣ ರಂಧ್ರ ಮತ್ತು ಹುಳು ಹಿಕ್ಕೆ',
              hi: 'निचले तने पर छोटा छेद और बुरादे जैसा कीट मल',
              en: 'Small bore hole on lower stalk with fine sawdust-like frass',
            },
          },
        ],
        immediateActions: [
          {
            kn: 'ಸಂಜೆಯ ಹೊಲದ ಸುತ್ತಾಟದಲ್ಲಿ ಕಾಣಿಸುವ ಬಿಳಿ ತೆನೆ ಗಿಡಗಳನ್ನು ಕಿತ್ತು ನಾಶಪಡಿಸಿ.',
            hi: 'शाम के निरीक्षण के दौरान दिखी सफेद बाली वाले कल्लों को उखाड़कर नष्ट करें।',
            en: 'Pull out and destroy isolated white-ear tillers during evening walks.',
          },
          {
            kn: 'ಹುಳುಗಳನ್ನು ತಿನ್ನಲು ಎಕರೆಗೆ 10 T-ಆಕಾರದ ಪಕ್ಷಿ ಗೂಟಗಳನ್ನು ಇರಿಸಿ.',
            hi: 'लार्वा खाने वाले पक्षियों के लिए प्रति एकड़ 10 T-आकार के पक्षी मचान लगाएं।',
            en: 'Maintain 10 T-shaped bird perches/acre so drongos and mynas feed on larvae.',
          },
        ],
        preventiveTip: {
          kn: 'ಬೇಸಿಗೆಯಲ್ಲಿ ಆಳವಾದ ಉಳುಮೆ ಮಾಡುವುದರಿಂದ ಕಾಂಡದ ಕೋಶಗಳು ಬಿಸಿಲಿಗೆ ನಾಶವಾಗುತ್ತವೆ.',
          hi: 'गर्मियों में गहरी जुताई करने से ठूंठ में छिपे प्यूपा धूप और पक्षियों से नष्ट हो जाते हैं।',
          en: 'Deep summer ploughing exposes pupae in stubble to sunlight and birds.',
        },
        linkedCondition: {
          kn: '< 1% ಬಿಳಿ ತೆನೆ · ಅಪಾಯದ ಮಿತಿಗಿಂತ ಕಡಿಮೆ',
          hi: '< 1% सफेद बाली · खतरे की सीमा से नीचे',
          en: '< 1% white-ears · Below threshold',
        },
      },
    ],
  },
] as const;

export function getFarmById(id: FarmId): FarmProfile {
  return DEMO_FARMS.find((farm) => farm.id === id) ?? DEMO_FARMS[0];
}

export function getCropStageOption(farm: FarmProfile, stageId?: string): CropStageOption {
  return (
    farm.cropStageOptions.find((opt) => opt.id === stageId) ??
    farm.cropStageOptions.find((opt) => opt.id === farm.defaultCropStageId) ??
    farm.cropStageOptions[0]
  );
}
