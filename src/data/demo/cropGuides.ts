import type {
  CropGuideRecord,
  CropId,
  DistrictId,
  LocalizedText,
  SeasonId,
  SeedRateReference,
} from './types';

export const DISTRICT_GUIDE_OPTIONS: readonly { id: DistrictId; label: LocalizedText }[] = [
  { id: 'district-kolar', label: { kn: 'ಕೋಲಾರ', hi: 'कोलार', en: 'Kolar' } },
  { id: 'district-mandya', label: { kn: 'ಮಂಡ್ಯ', hi: 'मांड्या', en: 'Mandya' } },
];

export const SEASON_GUIDE_OPTIONS: readonly { id: SeasonId; label: LocalizedText }[] = [
  { id: 'kharif', label: { kn: 'ಮುಂಗಾರು (Kharif)', hi: 'खरीफ (Kharif)', en: 'Kharif' } },
  { id: 'rabi', label: { kn: 'ಹಿಂಗಾರು (Rabi)', hi: 'रबी (Rabi)', en: 'Rabi' } },
  { id: 'summer', label: { kn: 'ಬೇಸಿಗೆ (Summer)', hi: 'जायद / गर्मी (Summer)', en: 'Summer' } },
];

export const SEED_RATE_REFERENCES: Record<CropId, SeedRateReference> = {
  'crop-tomato': {
    id: 'seed-ref-tomato-hybrid',
    cropId: 'crop-tomato',
    ratePerAcre: 60,
    unit: { kn: 'ಗ್ರಾಂ', hi: 'ग्राम', en: 'g' },
    methodNote: {
      kn: 'ನರ್ಸರಿ ಸಸಿ ತಯಾರಿಕೆಗೆ ಪ್ರತಿ ಎಕರೆಗೆ ಅಂದಾಜು 60 ಗ್ರಾಂ ಹೈಬ್ರಿಡ್ ಬೀಜ (ಸುಮಾರು 5,500–6,000 ಸಸಿಗಳು).',
      hi: 'नर्सरी पौध तैयार करने के लिए लगभग 60 ग्राम हाइब्रिड बीज प्रति एकड़ (लगभग 5,500–6,000 पौधे)।',
      en: 'Illustrative nursery planning rate: 60 g hybrid seed per acre (approx. 5,500–6,000 seedlings).',
    },
    isIllustrative: true,
    sourceLabel: {
      kn: 'ಮಾದರಿ ಉಲ್ಲೇಖ: UAS ಬೆಂಗಳೂರು / KVK ಕೋಲಾರ ತೋಟಗಾರಿಕೆ ಪ್ಯಾಕೇಜ್ ಆಧಾರಿತ',
      hi: 'नमूना संदर्भ: UAS बेंगलुरु / KVK कोलार बागवानी पैकेज से रूपांतरित',
      en: 'Illustrative demo reference · Adapted from UAS Bengaluru / KVK Kolar horticulture practices',
    },
    reviewStatus: {
      kn: 'ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ: ಪ್ರಾಯೋಗಿಕ ಮಾದರಿ — ಸ್ಥಳೀಯ RSK / KVK ದೃಢೀಕರಣ ಬಾಕಿ',
      hi: 'समीक्षा स्थिति: केवल डेमो नमूना — स्थानीय RSK / KVK पुष्टि लंबित',
      en: 'Review status: Demo reference · Pending local RSK / KVK field verification',
    },
  },
  'crop-ragi': {
    id: 'seed-ref-ragi-gpu28',
    cropId: 'crop-ragi',
    ratePerAcre: 5,
    unit: { kn: 'ಕೆಜಿ', hi: 'किग्रा', en: 'kg' },
    methodNote: {
      kn: 'ಸಾಲು ಬಿತ್ತನೆಗೆ (Drill sowing) ಪ್ರತಿ ಎಕರೆಗೆ ಅಂದಾಜು 5 ಕೆಜಿ ರಾಗಿ ಬೀಜ (ನಾಟಿ ವಿಧಾನಕ್ಕೆ ~2 ಕೆಜಿ/ಎಕರೆ).',
      hi: 'कतार बुवाई (ड्रिल सोइंग) के लिए लगभग 5 किग्रा रागी बीज प्रति एकड़ (रोपाई हेतु ~2 किग्रा/एकड़)।',
      en: 'Illustrative drill-sowing planning rate: 5 kg ragi seed per acre (transplanted method ~2 kg/acre).',
    },
    isIllustrative: true,
    sourceLabel: {
      kn: 'ಮಾದರಿ ಉಲ್ಲೇಖ: VC ಫಾರ್ಮ್ ಮಂಡ್ಯ / UAS ಬೆಂಗಳೂರು ರಾಗಿ ಪ್ಯಾಕೇಜ್ ಆಧಾರಿತ',
      hi: 'नमूना संदर्भ: VC फार्म मांड्या / UAS बेंगलुरु रागी पैकेज से रूपांतरित',
      en: 'Illustrative demo reference · Adapted from VC Farm Mandya / UAS Bengaluru ragi practices',
    },
    reviewStatus: {
      kn: 'ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ: ಪ್ರಾಯೋಗಿಕ ಮಾದರಿ — ಸ್ಥಳೀಯ RSK / KVK ದೃಢೀಕರಣ ಬಾಕಿ',
      hi: 'समीक्षा स्थिति: केवल डेमो नमूना — स्थानीय RSK / KVK पुष्टि लंबित',
      en: 'Review status: Demo reference · Pending local RSK / KVK field verification',
    },
  },
};

export const LOCAL_CROP_GUIDES: readonly CropGuideRecord[] = [
  // KOLAR — TOMATO (Kharif, Rabi, Summer)
  {
    id: 'guide-kolar-tomato-kharif',
    districtId: 'district-kolar',
    district: { kn: 'ಕೋಲಾರ', hi: 'कोलार', en: 'Kolar' },
    seasonId: 'kharif',
    season: { kn: 'ಮುಂಗಾರು (Kharif)', hi: 'खरीफ (Kharif)', en: 'Kharif' },
    cropId: 'crop-tomato',
    cropName: { kn: 'ಟೊಮೇಟೊ', hi: 'टमाटर', en: 'Tomato' },
    recommendedVarieties: {
      kn: 'ಅರ್ಕಾ ರಕ್ಷಕ್ F1, ಅರ್ಕಾ ಸಾಮ್ರಾಟ್ (ರೋಗ ನಿರೋಧಕ ಹೈಬ್ರಿಡ್)',
      hi: 'अर्का रक्षक F1, अर्का सम्राट (रोग सहिष्णु हाइब्रिड)',
      en: 'Arka Rakshak F1, Arka Samrat (triple-disease-tolerant hybrids)',
    },
    sowingWindow: {
      kn: 'ಮೇ ಕೊನೆ – ಜೂನ್ ಮಧ್ಯದಲ್ಲಿ ನರ್ಸರಿ; ಜೂನ್ ಮಧ್ಯ – ಜುಲೈ ಮಧ್ಯದಲ್ಲಿ ನಾಟಿ',
      hi: 'मई अंत – जून मध्य में नर्सरी; जून मध्य – जुलाई मध्य में रोपाई',
      en: 'Nursery late May – mid June; transplanting mid June – mid July',
    },
    growthStages: [
      {
        stageId: 'stage-tomato-vegetative',
        name: { kn: 'ಬೆಳವಣಿಗೆ ಮತ್ತು ಗೂಟ ಕಟ್ಟುವಿಕೆ', hi: 'वानस्पतिक वृद्धि और सहारा', en: 'Vegetative & Staking' },
        dayRange: { kn: '1–30 ದಿನಗಳು', hi: '1–30 दिन', en: 'Days 1–30' },
        focus: {
          kn: 'ಎತ್ತರದ ಮಡಿಗಳಲ್ಲಿ ನೀರು ಬಸಿದು ಹೋಗುವ ವ್ಯವಸ್ಥೆ ಮತ್ತು ಬಲವಾದ ಗೂಟ ಕಟ್ಟುವಿಕೆ.',
          hi: 'ऊंची क्यारियों पर जल निकासी और मज़बूत सहारा देना।',
          en: 'Raised-bed drainage for monsoon showers and sturdy staking.',
        },
      },
      {
        stageId: 'stage-tomato-flowering',
        name: { kn: 'ಹೂವು ಬಿಡುವ ಹಂತ', hi: 'फूल आने की अवस्था', en: 'Flowering' },
        dayRange: { kn: '31–50 ದಿನಗಳು', hi: '31–50 दिन', en: 'Days 31–50' },
        focus: {
          kn: 'ಮಳೆ ನಂತರ ಎಲೆ ಚುಕ್ಕೆ ರೋಗದ ನಿಗಾ ಮತ್ತು ಸಮತೋಲಿತ ಪೋಷಕಾಂಶ.',
          hi: 'बारिश के बाद पत्ती धब्बा रोग निगरानी और संतुलित पोषण।',
          en: 'Blight scouting after rain spells and balanced blossom nutrition.',
        },
      },
      {
        stageId: 'stage-tomato-fruit-setting',
        name: { kn: 'ಕಾಯಿ ಕಟ್ಟುವಿಕೆ ಮತ್ತು ಗಾತ್ರ', hi: 'फल बनना और आकार बढ़ना', en: 'Fruit Setting & Sizing' },
        dayRange: { kn: '51–75 ದಿನಗಳು', hi: '51–75 दिन', en: 'Days 51–75' },
        focus: {
          kn: 'ಪೊಟ್ಯಾಶ್ ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ಪೂರೈಕೆ; ಕೆಳಗಿನ ಹಳೆಯ ಎಲೆಗಳ ಕತ್ತರಿಕೆ.',
          hi: 'पोटाश और कैल्शियम आपूर्ति; निचली पुरानी पत्तियों की छंटाई।',
          en: 'Potash and calcium support; prune damp lower leaves for airflow.',
        },
      },
      {
        stageId: 'stage-tomato-first-picking',
        name: { kn: 'ಕಟಾವು ಅವಧಿ', hi: 'तुड़ाई अवधि', en: 'Picking Window' },
        dayRange: { kn: '75–125 ದಿನಗಳು', hi: '75–125 दिन', en: 'Days 75–125' },
        focus: {
          kn: 'ಅರೆ-ಹಣ್ಣಾದ ಗಟ್ಟಿ ಕಾಯಿಗಳನ್ನು 3–4 ದಿನಕ್ಕೊಮ್ಮೆ ಕಟಾವು ಮಾಡಿ ವಿಂಗಡಿಸಿ.',
          hi: 'अधपके सख्त फलों की हर 3–4 दिन में तुड़ाई और ग्रेडिंग।',
          en: 'Pick firm breaker-stage fruit every 3–4 days and grade by size.',
        },
      },
    ],
    waterNeeds: {
      kn: 'ಮುಂಗಾರು ಮಳೆ ವಿರಾಮದ ವೇಳೆ ಪ್ರತಿ 2–3 ದಿನಕ್ಕೊಮ್ಮೆ 30–40 ನಿಮಿಷ ಹನಿ ನೀರಾವರಿ; ನೀರು ನಿಲ್ಲದಂತೆ ಬಸಿಗಾಲುವೆ ಅಗತ್ಯ.',
      hi: 'मानसून अंतराल में हर 2–3 दिन 30–40 मिनट ड्रिप; खेत में जलभराव रोकना आवश्यक।',
      en: 'Drip 30–40 min every 2–3 days during dry monsoon breaks; prioritize raised-bed drainage.',
    },
    harvestWindow: {
      kn: 'ಸೆಪ್ಟೆಂಬರ್ ಆರಂಭ – ಅಕ್ಟೋಬರ್ ಅಂತ್ಯ (8–10 ಕಟಾವುಗಳು)',
      hi: 'सितंबर प्रारंभ – अक्टूबर अंत (8–10 तुड़ाई)',
      en: 'Early September – late October (8–10 pickings)',
    },
    isIllustrative: true,
    sourceLabel: {
      kn: 'ಮಾದರಿ ಮಾರ್ಗದರ್ಶಿ: KVK ಕೋಲಾರ / UAS ಬೆಂಗಳೂರು ಪ್ಯಾಕೇಜ್ ಆಧಾರಿತ',
      hi: 'नमूना मार्गदर्शिका: KVK कोलार / UAS बेंगलुरु पैकेज से रूपांतरित',
      en: 'Illustrative guide · Adapted from KVK Kolar / UAS Bengaluru Package of Practices',
    },
    reviewStatus: {
      kn: 'ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ: ಪ್ರಾಯೋಗಿಕ ಮಾದರಿ — ಸ್ಥಳೀಯ RSK ಪರಿಶೀಲನೆ ಅಗತ್ಯ',
      hi: 'समीक्षा स्थिति: डेमो संदर्भ — स्थानीय RSK सत्यापन लंबित',
      en: 'Review status: Sample demo reference · Pending local RSK verification',
    },
    seedRateRef: SEED_RATE_REFERENCES['crop-tomato'],
  },
  {
    id: 'guide-kolar-tomato-rabi',
    districtId: 'district-kolar',
    district: { kn: 'ಕೋಲಾರ', hi: 'कोलार', en: 'Kolar' },
    seasonId: 'rabi',
    season: { kn: 'ಹಿಂಗಾರು (Rabi)', hi: 'रबी (Rabi)', en: 'Rabi' },
    cropId: 'crop-tomato',
    cropName: { kn: 'ಟೊಮೇಟೊ', hi: 'टमाटर', en: 'Tomato' },
    recommendedVarieties: {
      kn: 'ಅರ್ಕಾ ರಕ್ಷಕ್ F1, ಸಾಹೂ (ತಂಪು ಹವಾಮಾನದಲ್ಲಿ ಉತ್ತಮ ಕಾಯಿ ಗಟ್ಟಿತನ)',
      hi: 'अर्का रक्षक F1, साहू (ठंडे मौसम में मज़बूत फल गुणवत्ता)',
      en: 'Arka Rakshak F1, Sahoo (strong fruit firmness in cool winter weather)',
    },
    sowingWindow: {
      kn: 'ಸೆಪ್ಟೆಂಬರ್ ಆರಂಭದಲ್ಲಿ ನರ್ಸರಿ; ಸೆಪ್ಟೆಂಬರ್ ಅಂತ್ಯ – ಅಕ್ಟೋಬರ್ ಮಧ್ಯದಲ್ಲಿ ನಾಟಿ (ಲಕ್ಷ್ಮಿಯವರ ಪ್ರಸ್ತುತ ಬೆಳೆ)',
      hi: 'सितंबर आरंभ में नर्सरी; सितंबर अंत – अक्टूबर मध्य में रोपाई (लक्ष्मी की सक्रिय फ़सल)',
      en: 'Nursery early September; transplanting late September – mid October (matches Lakshmi’s crop)',
    },
    growthStages: [
      {
        stageId: 'stage-tomato-vegetative',
        name: { kn: 'ಬೆಳವಣಿಗೆ ಮತ್ತು ಗೂಟ ಕಟ್ಟುವಿಕೆ', hi: 'वानस्पतिक वृद्धि और सहारा', en: 'Vegetative & Staking' },
        dayRange: { kn: '1–28 ದಿನಗಳು', hi: '1–28 दिन', en: 'Days 1–28' },
        focus: {
          kn: 'ಮಲ್ಚಿಂಗ್ ಮತ್ತು ಹನಿ ನೀರಾವರಿ ಪೈಪ್ ಅಳವಡಿಕೆ, ಸಸಿಗಳಿಗೆ ತಂತಿ/ಗೂಟ ಆಧಾರ.',
          hi: 'मल्चिंग व ड्रिप लाइन स्थापना और पौधों को मजबूत सहारा देना।',
          en: 'Establish inline drip laterals, bed mulch, and early wire/stake support.',
        },
      },
      {
        stageId: 'stage-tomato-flowering',
        name: { kn: 'ಹೂವು ಬಿಡುವ ಹಂತ', hi: 'फूल आने की अवस्था', en: 'Flowering' },
        dayRange: { kn: '29–48 ದಿನಗಳು', hi: '29–48 दिन', en: 'Days 29–48' },
        focus: {
          kn: 'ಹೂವು ಉದುರದಂತೆ ಸಮನಾದ ತೇವಾಂಶ ಮತ್ತು ರಂಜಕ + ಕ್ಯಾಲ್ಸಿಯಂ ಪೋಷಣೆ.',
          hi: 'फूल झड़ने से रोकने हेतु समान नमी और फॉस्फोरस + कैल्शियम पोषण।',
          en: 'Steady root moisture to prevent flower drop; phosphorus & calcium support.',
        },
      },
      {
        stageId: 'stage-tomato-fruit-setting',
        name: { kn: 'ಕಾಯಿ ಕಟ್ಟುವಿಕೆ ಮತ್ತು ಬೆಳವಣಿಗೆ', hi: 'फल बनना और आकार बढ़ना', en: 'Fruit Setting & Early Sizing' },
        dayRange: { kn: '49–72 ದಿನಗಳು', hi: '49–72 दिन', en: 'Days 49–72' },
        focus: {
          kn: 'ಪೊಟ್ಯಾಶ್ (SOP) ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ಪ್ರತ್ಯೇಕ ಹನಿ ಗೊಬ್ಬರ; ಬೆಳಗಿನ ಇಬ್ಬನಿ ರೋಗ ನಿಗಾ.',
          hi: 'SOP और कैल्शियम का अलग ड्रिप फर्टिगेशन; सुबह की ओस में झुलसा निगरानी।',
          en: 'Split SOP potash & calcium fertigation; watch morning dew for early blight.',
        },
      },
      {
        stageId: 'stage-tomato-first-picking',
        name: { kn: 'ಮೊದಲ ಕಟಾವು ಮತ್ತು ಮಾರುಕಟ್ಟೆ', hi: 'पहली तुड़ाई और विपणन', en: 'First Picking & Harvest' },
        dayRange: { kn: '73–125 ದಿನಗಳು', hi: '73–125 दिन', en: 'Days 73–125' },
        focus: {
          kn: 'ಬೆಳಿಗ್ಗೆ ತಂಪು ವೇಳೆ ಕಟಾವು ಮಾಡಿ 15 ಕೆಜಿ ಕ್ರೇಟ್‌ಗಳಲ್ಲಿ ವಿಂಗಡಿಸಿ ಮಂಡಿಗೆ ಕಳುಹಿಸಿ.',
          hi: 'सुबह के ठंडे समय में तुड़ाई कर 15 किग्रा क्रेट में ग्रेडिंग करें।',
          en: 'Harvest in cool morning hours and grade firm fruit into 15 kg crates.',
        },
      },
    ],
    waterNeeds: {
      kn: 'ಡಿಸೆಂಬರ್ ಒಣ ಗಾಳಿಯಲ್ಲಿ ದಿನಕ್ಕೆ 45+30 ನಿಮಿಷ ವಿಭಜಿತ ಹನಿ ನೀರಾವರಿ (65–75% ಬೇರು ತೇವಾಂಶ ಗುರಿ).',
      hi: 'दिसंबर की शुष्क हवा में प्रतिदिन 45+30 मिनट विभाजित ड्रिप सिंचाई (65–75% जड़ नमी लक्ष्य)।',
      en: 'Split daily drip (45 min AM + 30 min PM) in breezy dry December weather (target 65–75% root-zone moisture).',
    },
    harvestWindow: {
      kn: 'ಡಿಸೆಂಬರ್ ಮಧ್ಯ – ಫೆಬ್ರವರಿ ಆರಂಭ (10–12 ಕಟಾವುಗಳು)',
      hi: 'दिसंबर मध्य – फरवरी प्रारंभ (10–12 तुड़ाई)',
      en: 'Mid December – early February (10–12 pickings)',
    },
    isIllustrative: true,
    sourceLabel: {
      kn: 'ಮಾದರಿ ಮಾರ್ಗದರ್ಶಿ: KVK ಕೋಲಾರ / UAS ಬೆಂಗಳೂರು ಪ್ಯಾಕೇಜ್ ಆಧಾರಿತ',
      hi: 'नमूना मार्गदर्शिका: KVK कोलार / UAS बेंगलुरु पैकेज से रूपांतरित',
      en: 'Illustrative guide · Adapted from KVK Kolar / UAS Bengaluru Package of Practices',
    },
    reviewStatus: {
      kn: 'ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ: ಪ್ರಾಯೋಗಿಕ ಮಾದರಿ — ಸ್ಥಳೀಯ RSK ಪರಿಶೀಲನೆ ಅಗತ್ಯ',
      hi: 'समीक्षा स्थिति: डेमो संदर्भ — स्थानीय RSK सत्यापन लंबित',
      en: 'Review status: Sample demo reference · Pending local RSK verification',
    },
    seedRateRef: SEED_RATE_REFERENCES['crop-tomato'],
  },
  {
    id: 'guide-kolar-tomato-summer',
    districtId: 'district-kolar',
    district: { kn: 'ಕೋಲಾರ', hi: 'कोलार', en: 'Kolar' },
    seasonId: 'summer',
    season: { kn: 'ಬೇಸಿಗೆ (Summer)', hi: 'जायद / गर्मी (Summer)', en: 'Summer' },
    cropId: 'crop-tomato',
    cropName: { kn: 'ಟೊಮೇಟೊ', hi: 'टमाटर', en: 'Tomato' },
    recommendedVarieties: {
      kn: 'ಅರ್ಕಾ ರಕ್ಷಕ್ F1, ಉಷ್ಣ ಸಹಿಷ್ಣು ಹೈಬ್ರಿಡ್‌ಗಳು (ಬೋರ್‌ವೆಲ್ + ಹನಿ ನೀರಾವರಿ ಇರುವಲ್ಲಿ ಮಾತ್ರ)',
      hi: 'अर्का रक्षक F1 व गर्मी सहिष्णु हाइब्रिड (केवल बोरवेल + ड्रिप उपलब्ध होने पर)',
      en: 'Arka Rakshak F1 & heat-tolerant hybrids (only where borewell + drip is assured)',
    },
    sowingWindow: {
      kn: 'ಡಿಸೆಂಬರ್ ಅಂತ್ಯ – ಜನವರಿ ಮಧ್ಯದಲ್ಲಿ ನರ್ಸರಿ; ಜನವರಿ ಅಂತ್ಯ – ಫೆಬ್ರವರಿ ಮಧ್ಯದಲ್ಲಿ ನಾಟಿ',
      hi: 'दिसंबर अंत – जनवरी मध्य में नर्सरी; जनवरी अंत – फरवरी मध्य में रोपाई',
      en: 'Nursery late December – mid January; transplanting late January – mid February',
    },
    growthStages: [
      {
        stageId: 'stage-tomato-vegetative',
        name: { kn: 'ಬೆಳವಣಿಗೆ ಮತ್ತು ಮಲ್ಚಿಂಗ್', hi: 'वानस्पतिक वृद्धि और मल्चिंग', en: 'Vegetative & Mulching' },
        dayRange: { kn: '1–25 ದಿನಗಳು', hi: '1–25 दिन', en: 'Days 1–25' },
        focus: {
          kn: 'ತೇವಾಂಶ ಉಳಿಸಲು ಬೆಳ್ಳಿ-ಕಪ್ಪು ಮಲ್ಚಿಂಗ್ ಹಾಳೆ ಮತ್ತು ಥ್ರಿಪ್ಸ್ / ವೈರಸ್ ನಿಯಂತ್ರಣ.',
          hi: 'नमी बचाने हेतु सिल्वर-ब्लैक मल्च और थ्रिप्स / लीफ कर्ल नियंत्रण।',
          en: 'Silver-black mulch to conserve moisture and early thrips/whitefly vector control.',
        },
      },
      {
        stageId: 'stage-tomato-flowering',
        name: { kn: 'ಹೂವು ಬಿಡುವ ಹಂತ', hi: 'फूल आने की अवस्था', en: 'Flowering' },
        dayRange: { kn: '26–45 ದಿನಗಳು', hi: '26–45 दिन', en: 'Days 26–45' },
        focus: {
          kn: 'ಹೆಚ್ಚಿನ ತಾಪಮಾನದಲ್ಲಿ ಹೂವು ಕಚ್ಚಲು ಬೋರಾನ್ ಮತ್ತು ತಂಪಾದ ಬೆಳಗಿನ ನೀರಾವರಿ.',
          hi: 'गर्मी में फल सेटिंग हेतु बोरॉन और सुबह की ठंडी सिंचाई।',
          en: 'Cool morning drip and boron support for pollen set under rising heat.',
        },
      },
      {
        stageId: 'stage-tomato-fruit-setting',
        name: { kn: 'ಕಾಯಿ ಬೆಳವಣಿಗೆ ಮತ್ತು ಬಿಸಿಲು ರಕ್ಷಣೆ', hi: 'फल विकास और धूप सुरक्षा', en: 'Fruit Sizing & Sunscald Care' },
        dayRange: { kn: '46–68 ದಿನಗಳು', hi: '46–68 दिन', en: 'Days 46–68' },
        focus: {
          kn: 'ಕಾಯಿಗಳಿಗೆ ನೆರಳು ನೀಡುವ ಎಲೆಗಳನ್ನು ಉಳಿಸಿಕೊಳ್ಳಿ; ಸಮನಾದ ಕ್ಯಾಲ್ಸಿಯಂ ಪೂರೈಕೆ.',
          hi: 'फलों को धूप से बचाने वाली पत्तियां बनाए रखें; नियमित कैल्शियम आपूर्ति।',
          en: 'Maintain leafy canopy cover against sunscald and steady calcium flow.',
        },
      },
      {
        stageId: 'stage-tomato-first-picking',
        name: { kn: 'ಬೇಸಿಗೆ ಕಟಾವು', hi: 'गर्मी तुड़ाई', en: 'Summer Harvest' },
        dayRange: { kn: '69–110 ದಿನಗಳು', hi: '69–110 दिन', en: 'Days 69–110' },
        focus: {
          kn: 'ಬೆಳಿಗ್ಗೆ 8 ಗಂಟೆಯೊಳಗೆ ಕಟಾವು ಮುಗಿಸಿ ನೆರಳಿನಲ್ಲಿ ತಂಪು ಮಾಡಿ.',
          hi: 'सुबह 8 बजे से पहले तुड़ाई पूरी कर छाया में ठंडा करें।',
          en: 'Complete picking before 8 AM and shade crates immediately.',
        },
      },
    ],
    waterNeeds: {
      kn: 'ಬೇಸಿಗೆಯಲ್ಲಿ ಹೆಚ್ಚಿನ ನೀರಿನ ಬೇಡಿಕೆ (ದಿನಕ್ಕೆ 60–90 ನಿಮಿಷ ವಿಭಜಿತ ಹನಿ ನೀರಾವರಿ + ಮಲ್ಚಿಂಗ್).',
      hi: 'गर्मी में अधिक पानी की आवश्यकता (प्रतिदिन 60–90 मिनट विभाजित ड्रिप + मल्चिंग)।',
      en: 'High summer demand (60–90 min split daily drip + bed mulch to cut evaporation).',
    },
    harvestWindow: {
      kn: 'ಏಪ್ರಿಲ್ ಆರಂಭ – ಮೇ ಅಂತ್ಯ',
      hi: 'अप्रैल प्रारंभ – मई अंत',
      en: 'Early April – late May',
    },
    isIllustrative: true,
    sourceLabel: {
      kn: 'ಮಾದರಿ ಮಾರ್ಗದರ್ಶಿ: KVK ಕೋಲಾರ / UAS ಬೆಂಗಳೂರು ಪ್ಯಾಕೇಜ್ ಆಧಾರಿತ',
      hi: 'नमूना मार्गदर्शिका: KVK कोलार / UAS बेंगलुरु पैकेज से रूपांतरित',
      en: 'Illustrative guide · Adapted from KVK Kolar / UAS Bengaluru Package of Practices',
    },
    reviewStatus: {
      kn: 'ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ: ಪ್ರಾಯೋಗಿಕ ಮಾದರಿ — ಸ್ಥಳೀಯ RSK ಪರಿಶೀಲನೆ ಅಗತ್ಯ',
      hi: 'समीक्षा स्थिति: डेमो संदर्भ — स्थानीय RSK सत्यापन लंबित',
      en: 'Review status: Sample demo reference · Pending local RSK verification',
    },
    seedRateRef: SEED_RATE_REFERENCES['crop-tomato'],
  },

  // MANDYA — RAGI (Kharif, Rabi / Late Kharif, Summer)
  {
    id: 'guide-mandya-ragi-kharif',
    districtId: 'district-mandya',
    district: { kn: 'ಮಂಡ್ಯ', hi: 'मांड्या', en: 'Mandya' },
    seasonId: 'kharif',
    season: { kn: 'ಮುಂಗಾರು (Kharif)', hi: 'खरीफ (Kharif)', en: 'Kharif' },
    cropId: 'crop-ragi',
    cropName: { kn: 'ರಾಗಿ', hi: 'रागी (मड़ुआ)', en: 'Ragi (Finger Millet)' },
    recommendedVarieties: {
      kn: 'GPU-28, KMR-301, ML-365 (ಮಳೆಯಾಶ್ರಿತ ಪ್ರದೇಶಗಳಿಗೆ ಬೆಂಕಿ ರೋಗ ನಿರೋಧಕ ತಳಿಗಳು)',
      hi: 'GPU-28, KMR-301, ML-365 (वर्षा आधारित क्षेत्रों हेतु झुलसा सहिष्णु किस्में)',
      en: 'GPU-28, KMR-301, ML-365 (blast-tolerant varieties for rainfed Mandya uplands)',
    },
    sowingWindow: {
      kn: 'ಜುಲೈ ಆರಂಭ – ಆಗಸ್ಟ್ ಮಧ್ಯ (ಮುಂಗಾರು ಮಳೆ ಆರಂಭದೊಂದಿಗೆ ಸಾಲು ಬಿತ್ತನೆ)',
      hi: 'जुलाई प्रारंभ – अगस्त मध्य (मानसून वर्षा के साथ कतार बुवाई)',
      en: 'Early July – mid August (drill sowing with onset of main monsoon rains)',
    },
    growthStages: [
      {
        stageId: 'stage-ragi-tillering',
        name: { kn: 'ಕವಲು ಒಡೆಯುವ ಹಂತ', hi: 'कल्ले फूटने की अवस्था', en: 'Tillering' },
        dayRange: { kn: '20–40 ದಿನಗಳು', hi: '20–40 दिन', en: 'Days 20–40' },
        focus: {
          kn: 'ಅಂತರ ಬೇಸಾಯ, ಕಳೆ ನಿರ್ವಹಣೆ ಮತ್ತು ತೇವಾಂಶ ಇದ್ದಾಗ ಸಾರಜನಕ ಮೇಲುಗೊಬ್ಬರ.',
          hi: 'अंतर-कृषि, निराई-गुड़ाई और नमी होने पर नाइट्रोजन टॉप-ड्रेसिंग।',
          en: 'Inter-cultivation, weeding, and moist-soil nitrogen top-dressing.',
        },
      },
      {
        stageId: 'stage-ragi-booting',
        name: { kn: 'ಗರ್ಭ ಮತ್ತು ಹೂವು ಹಂತ', hi: 'गभोट और फूल अवस्था', en: 'Booting & Flowering' },
        dayRange: { kn: '45–65 ದಿನಗಳು', hi: '45–65 दिन', en: 'Days 45–65' },
        focus: {
          kn: 'ಬದುಗಳ ತೇವಾಂಶ ಸಂರಕ್ಷಣೆ ಮತ್ತು ಎಲೆ ಹಳದಿಯಾಗುವಿಕೆ / ಜಿಂಕ್ ಕೊರತೆ ಪರಿಶೀಲನೆ.',
          hi: 'मेड़ों में नमी संरक्षण और जिंक कमी की जांच।',
          en: 'Conserve bund moisture and check upper leaves for zinc deficiency.',
        },
      },
      {
        stageId: 'stage-ragi-earhead',
        name: { kn: 'ತೆನೆ ಮತ್ತು ಕಾಳು ತುಂಬುವ ಹಂತ', hi: 'बाली व दाना भरने की अवस्था', en: 'Earhead & Grain Filling' },
        dayRange: { kn: '66–95 ದಿನಗಳು', hi: '66–95 दिन', en: 'Days 66–95' },
        focus: {
          kn: 'ಒಣ ಹವೆ ದೀರ್ಘವಾದರೆ 1 ರಕ್ಷಣಾತ್ಮಕ ನೀರಾವರಿ; ತೆನೆ ಕುತ್ತಿಗೆ ಬೆಂಕಿ ರೋಗ ನಿಗಾ.',
          hi: 'लंबे सूखे अंतराल में 1 रक्षक सिंचाई; बाली गर्दन झुलसा की निगरानी।',
          en: 'One protective irrigation if dry spell hits; scout border rows for neck blast.',
        },
      },
      {
        stageId: 'stage-ragi-maturity',
        name: { kn: 'ಬಲಿಯುವಿಕೆ ಮತ್ತು ಕಟಾವು', hi: 'परिपक्वता और कटाई', en: 'Maturity & Harvest' },
        dayRange: { kn: '96–115 ದಿನಗಳು', hi: '96–115 दिन', en: 'Days 96–115' },
        focus: {
          kn: 'ತೆನೆಗಳು ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿದಾಗ ಕಟಾವು ಮಾಡಿ 12% ಕ್ಕಿಂತ ಕಡಿಮೆ ತೇವಾಂಶಕ್ಕೆ ಒಣಗಿಸಿ.',
          hi: 'बालियां सुनहरी-भूरी होने पर कटाई कर 12% से कम नमी तक सुखाएं।',
          en: 'Harvest when earheads turn brownish-gold and sun-dry grain below 12% moisture.',
        },
      },
    ],
    waterNeeds: {
      kn: 'ಮುಖ್ಯವಾಗಿ ಮಳೆಯಾಶ್ರಿತ (350–450 ಮಿ.ಮೀ ಮಳೆ); ಹೂವು ಅಥವಾ ಕಾಳು ತುಂಬುವ ಹಂತದಲ್ಲಿ 10+ ದಿನ ಒಣ ಹವೆ ಇದ್ದರೆ 1–2 ಪೂರಕ ನೀರಾವರಿ.',
      hi: 'मुख्यतः वर्षा आधारित (350–450 मिमी वर्षा); फूल या दाना भरते समय 10+ सूखे दिन होने पर 1–2 पूरक सिंचाई।',
      en: 'Primarily rainfed (350–450 mm rainfall); 1–2 supplemental irrigations if a 10+ day dry spell hits flowering or grain filling.',
    },
    harvestWindow: {
      kn: 'ನವೆಂಬರ್ ಆರಂಭ – ಡಿಸೆಂಬರ್ ಮಧ್ಯ',
      hi: 'नवंबर प्रारंभ – दिसंबर मध्य',
      en: 'Early November – mid December',
    },
    isIllustrative: true,
    sourceLabel: {
      kn: 'ಮಾದರಿ ಮಾರ್ಗದರ್ಶಿ: VC ಫಾರ್ಮ್ ಮಂಡ್ಯ / UAS ಬೆಂಗಳೂರು ಪ್ಯಾಕೇಜ್ ಆಧಾರಿತ',
      hi: 'नमूना मार्गदर्शिका: VC फार्म मांड्या / UAS बेंगलुरु पैकेज से रूपांतरित',
      en: 'Illustrative guide · Adapted from VC Farm Mandya / UAS Bengaluru Package of Practices',
    },
    reviewStatus: {
      kn: 'ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ: ಪ್ರಾಯೋಗಿಕ ಮಾದರಿ — ಸ್ಥಳೀಯ RSK ಪರಿಶೀಲನೆ ಅಗತ್ಯ',
      hi: 'समीक्षा स्थिति: डेमो संदर्भ — स्थानीय RSK सत्यापन लंबित',
      en: 'Review status: Sample demo reference · Pending local RSK verification',
    },
    seedRateRef: SEED_RATE_REFERENCES['crop-ragi'],
  },
  {
    id: 'guide-mandya-ragi-rabi',
    districtId: 'district-mandya',
    district: { kn: 'ಮಂಡ್ಯ', hi: 'मांड्या', en: 'Mandya' },
    seasonId: 'rabi',
    season: { kn: 'ಹಿಂಗಾರು (Rabi)', hi: 'रबी (Rabi)', en: 'Rabi' },
    cropId: 'crop-ragi',
    cropName: { kn: 'ರಾಗಿ', hi: 'रागी (मड़ुआ)', en: 'Ragi (Finger Millet)' },
    recommendedVarieties: {
      kn: 'GPU-28, GPU-48 (ತಡ ಮುಂಗಾರು / ಆರಂಭಿಕ ಹಿಂಗಾರಿಗೆ ಸೂಕ್ತ 105–112 ದಿನಗಳ ತಳಿ)',
      hi: 'GPU-28, GPU-48 (देर खरीफ / शुरुआती रबी के लिए उपयुक्त 105–112 दिन की किस्म)',
      en: 'GPU-28, GPU-48 (105–112 day varieties suited to late-Kharif / early-Rabi sowing)',
    },
    sowingWindow: {
      kn: 'ಸೆಪ್ಟೆಂಬರ್ ಮಧ್ಯ – ಅಕ್ಟೋಬರ್ ಆರಂಭ (ರವಿ ಅವರ ಪ್ರಸ್ತುತ ಸೆಪ್ಟೆಂಬರ್ 22ರ ಬೆಳೆ)',
      hi: 'सितंबर मध्य – अक्टूबर प्रारंभ (रवि की सक्रिय 22 सितंबर बुवाई)',
      en: 'Mid September – early October (matches Ravi’s 22 Sep sowing)',
    },
    growthStages: [
      {
        stageId: 'stage-ragi-tillering',
        name: { kn: 'ಕವಲು ಒಡೆಯುವ ಹಂತ', hi: 'कल्ले फूटने की अवस्था', en: 'Tillering' },
        dayRange: { kn: '20–38 ದಿನಗಳು', hi: '20–38 दिन', en: 'Days 20–38' },
        focus: {
          kn: 'ಈಶಾನ್ಯ ಮಳೆಯ ತೇವಾಂಶ ಬಳಸಿ ಕಳೆ ತೆಗೆದು ಬದುಗಳನ್ನು ಗಟ್ಟಿ ಮಾಡಿ.',
          hi: 'उत्तर-पूर्व वर्षा की नमी के साथ निराई और मेड़ मज़बूत करें।',
          en: 'Weed early and reinforce bunds to capture northeast showers.',
        },
      },
      {
        stageId: 'stage-ragi-booting',
        name: { kn: 'ಗರ್ಭ ಮತ್ತು ಹೂವು ಹಂತ', hi: 'गभोट और फूल अवस्था', en: 'Booting & Flowering' },
        dayRange: { kn: '39–62 ದಿನಗಳು', hi: '39–62 दिन', en: 'Days 39–62' },
        focus: {
          kn: 'ಮಳೆ ಕಡಿಮೆಯಾದರೆ ಚೆಕ್-ಡ್ಯಾಮ್ / ಬಾವಿಯಿಂದ ಲಘು ಪೂರಕ ನೀರು ಯೋಜಿಸಿ.',
          hi: 'बारिश रुकने पर चेक-डैम या कुएं से हल्की पूरक सिंचाई की योजना बनाएं।',
          en: 'Plan light supplemental water from check-dam or open well if rains stop early.',
        },
      },
      {
        stageId: 'stage-ragi-earhead',
        name: { kn: 'ತೆನೆ ಮತ್ತು ಕಾಳು ತುಂಬುವ ಹಂತ', hi: 'बाली व दाना भरने की अवस्था', en: 'Earhead & Grain Filling' },
        dayRange: { kn: '63–92 ದಿನಗಳು', hi: '63–92 दिन', en: 'Days 63–92' },
        focus: {
          kn: 'ಡಿಸೆಂಬರ್ ಇಬ್ಬನಿ ವೇಳೆ ಕುತ್ತಿಗೆ ಬೆಂಕಿ ರೋಗ ನಿಗಾ; ಕಡಿಮೆ N/Zn ಇದ್ದರೆ ಎಲೆ ಸಿಂಪಡಣೆ.',
          hi: 'दिसंबर की ओस में गर्दन झुलसा जांच; कम N/Zn होने पर पर्णीय छिड़काव।',
          en: 'Scout December dew for neck blast; use foliar N/Zn boost if soil is deficient.',
        },
      },
      {
        stageId: 'stage-ragi-maturity',
        name: { kn: 'ಬಲಿಯುವಿಕೆ ಮತ್ತು ಕಟಾವು', hi: 'परिपक्वता और कटाई', en: 'Maturity & Harvest' },
        dayRange: { kn: '93–112 ದಿನಗಳು', hi: '93–112 दिन', en: 'Days 93–112' },
        focus: {
          kn: 'ಡಿಸೆಂಬರ್ ಅಂತ್ಯ – ಜನವರಿ ಆರಂಭದಲ್ಲಿ ಕಟಾವು ಮಾಡಿ ಮಂಡ್ಯ ಎಪಿಎಂಸಿ FAQ ಗುಣಮಟ್ಟಕ್ಕೆ ಒಣಗಿಸಿ.',
          hi: 'दिसंबर अंत – जनवरी आरंभ में कटाई कर मांड्या एपीएमसी FAQ मानक तक सुखाएं।',
          en: 'Harvest late December – early January and dry to Mandya APMC FAQ moisture (<12%).',
        },
      },
    ],
    waterNeeds: {
      kn: 'ಈಶಾನ್ಯ ಮಳೆ + ಕಾಳು ತುಂಬುವ ಹಂತದಲ್ಲಿ 1–2 ಲಘು ರಕ್ಷಣಾತ್ಮಕ ನೀರಾವರಿ (ಪ್ರತಿ ಬಾರಿ 35 ಮಿ.ಮೀ).',
      hi: 'उत्तर-पूर्व वर्षा + दाना भरते समय 1–2 हल्की रक्षक सिंचाई (प्रत्येक 35 मिमी)।',
      en: 'Northeast showers + 1–2 light protective irrigations (35 mm each) during dry grain-filling weeks.',
    },
    harvestWindow: {
      kn: 'ಡಿಸೆಂಬರ್ ಕೊನೆ – ಜನವರಿ ಮಧ್ಯ',
      hi: 'दिसंबर अंत – जनवरी मध्य',
      en: 'Late December – mid January',
    },
    isIllustrative: true,
    sourceLabel: {
      kn: 'ಮಾದರಿ ಮಾರ್ಗದರ್ಶಿ: VC ಫಾರ್ಮ್ ಮಂಡ್ಯ / UAS ಬೆಂಗಳೂರು ಪ್ಯಾಕೇಜ್ ಆಧಾರಿತ',
      hi: 'नमूना मार्गदर्शिका: VC फार्म मांड्या / UAS बेंगलुरु पैकेज से रूपांतरित',
      en: 'Illustrative guide · Adapted from VC Farm Mandya / UAS Bengaluru Package of Practices',
    },
    reviewStatus: {
      kn: 'ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ: ಪ್ರಾಯೋಗಿಕ ಮಾದರಿ — ಸ್ಥಳೀಯ RSK ಪರಿಶೀಲನೆ ಅಗತ್ಯ',
      hi: 'समीक्षा स्थिति: डेमो संदर्भ — स्थानीय RSK सत्यापन लंबित',
      en: 'Review status: Sample demo reference · Pending local RSK verification',
    },
    seedRateRef: SEED_RATE_REFERENCES['crop-ragi'],
  },
  {
    id: 'guide-mandya-ragi-summer',
    districtId: 'district-mandya',
    district: { kn: 'ಮಂಡ್ಯ', hi: 'मांड्या', en: 'Mandya' },
    seasonId: 'summer',
    season: { kn: 'ಬೇಸಿಗೆ (Summer)', hi: 'जायद / गर्मी (Summer)', en: 'Summer' },
    cropId: 'crop-ragi',
    cropName: { kn: 'ರಾಗಿ', hi: 'रागी (मड़ुआ)', en: 'Ragi (Finger Millet)' },
    recommendedVarieties: {
      kn: 'GPU-28, Indaf-9 (ನೀರಾವರಿ ಸೌಲಭ್ಯವಿರುವ ಕಾಲುವೆ / ಬಾವಿ ಜಮೀನಿಗೆ ಮಾತ್ರ)',
      hi: 'GPU-28, इंडाफ-9 (केवल नहर या कुएं से सुनिश्चित सिंचाई वाले खेतों के लिए)',
      en: 'GPU-28, Indaf-9 (only for irrigated canal or assured open-well plots)',
    },
    sowingWindow: {
      kn: 'ಜನವರಿ ಮಧ್ಯ – ಫೆಬ್ರವರಿ ಮಧ್ಯ (ಬೇಸಿಗೆ ನೀರಾವರಿ ರಾಗಿ)',
      hi: 'जनवरी मध्य – फरवरी मध्य (सिंचित गर्मी रागी)',
      en: 'Mid January – mid February (irrigated summer ragi)',
    },
    growthStages: [
      {
        stageId: 'stage-ragi-tillering',
        name: { kn: 'ಕವಲು ಒಡೆಯುವ ಹಂತ', hi: 'कल्ले फूटने की अवस्था', en: 'Tillering' },
        dayRange: { kn: '18–35 ದಿನಗಳು', hi: '18–35 दिन', en: 'Days 18–35' },
        focus: {
          kn: 'ನಾಟಿ ಅಥವಾ ಸಾಲು ಬಿತ್ತನೆ ನಂತರ 8–10 ದಿನಕ್ಕೊಮ್ಮೆ ಲಘು ನೀರಾವರಿ.',
          hi: 'रोपाई या बुवाई के बाद हर 8–10 दिन में हल्की सिंचाई।',
          en: 'Light irrigation every 8–10 days after establishment and weeding.',
        },
      },
      {
        stageId: 'stage-ragi-booting',
        name: { kn: 'ಗರ್ಭ ಮತ್ತು ಹೂವು ಹಂತ', hi: 'गभोट और फूल अवस्था', en: 'Booting & Flowering' },
        dayRange: { kn: '36–58 ದಿನಗಳು', hi: '36–58 दिन', en: 'Days 36–58' },
        focus: {
          kn: 'ಬಿಸಿಲಿನ ಒತ್ತಡ ತಪ್ಪಿಸಲು 7–8 ದಿನಕ್ಕೊಮ್ಮೆ ನಿಯಮಿತ ನೀರು.',
          hi: 'गर्मी के तनाव से बचने हेतु हर 7–8 दिन में नियमित सिंचाई।',
          en: 'Regular 7–8 day irrigation intervals to prevent heat stress at flowering.',
        },
      },
      {
        stageId: 'stage-ragi-earhead',
        name: { kn: 'ತೆನೆ ಮತ್ತು ಕಾಳು ತುಂಬುವ ಹಂತ', hi: 'बाली व दाना भरने की अवस्था', en: 'Earhead & Grain Filling' },
        dayRange: { kn: '59–85 ದಿನಗಳು', hi: '59–85 दिन', en: 'Days 59–85' },
        focus: {
          kn: 'ಕಾಳು ತೂಕಕ್ಕೆ ಸಮನಾದ ತೇವಾಂಶ ಮತ್ತು ಕಾಂಡ ಕೊರಕ ಹುಳು ಪರಿಶೀಲನೆ.',
          hi: 'दाना भरने हेतु समान नमी और तना छेदक की निगरानी।',
          en: 'Steady moisture for plump grains and border checks for stem borer.',
        },
      },
      {
        stageId: 'stage-ragi-maturity',
        name: { kn: 'ಬಲಿಯುವಿಕೆ ಮತ್ತು ಕಟಾವು', hi: 'परिपक्वता और कटाई', en: 'Maturity & Harvest' },
        dayRange: { kn: '86–105 ದಿನಗಳು', hi: '86–105 दिन', en: 'Days 86–105' },
        focus: {
          kn: 'ಕಟಾವಿಗೂ 10 ದಿನ ಮುನ್ನ ನೀರಾವರಿ ನಿಲ್ಲಿಸಿ; ಒಣ ಹವೆಯಲ್ಲಿ ಒಕ್ಕಣೆ ಸುಲಭ.',
          hi: 'कटाई से 10 दिन पहले सिंचाई बंद करें; शुष्क मौसम में मड़ाई आसान।',
          en: 'Stop irrigation 10 days before harvest; dry weather gives clean threshing.',
        },
      },
    ],
    waterNeeds: {
      kn: 'ಸಂಪೂರ್ಣ ನೀರಾವರಿ ಅಗತ್ಯ: 7–10 ದಿನಕ್ಕೊಮ್ಮೆ 6–8 ಲಘು ನೀರಾವರಿಗಳು (ಸುಮಾರು 350–400 ಮಿ.ಮೀ).',
      hi: 'सुनिश्चित सिंचाई आवश्यक: हर 7–10 दिन में 6–8 हल्की सिंचाई (लगभग 350–400 मिमी)।',
      en: 'Assured irrigation required: 6–8 light irrigations at 7–10 day intervals (approx. 350–400 mm total).',
    },
    harvestWindow: {
      kn: 'ಏಪ್ರಿಲ್ ಅಂತ್ಯ – ಮೇ ಕೊನೆ',
      hi: 'अप्रैल अंत – मई अंत',
      en: 'Late April – late May',
    },
    isIllustrative: true,
    sourceLabel: {
      kn: 'ಮಾದರಿ ಮಾರ್ಗದರ್ಶಿ: VC ಫಾರ್ಮ್ ಮಂಡ್ಯ / UAS ಬೆಂಗಳೂರು ಪ್ಯಾಕೇಜ್ ಆಧಾರಿತ',
      hi: 'नमूना मार्गदर्शिका: VC फार्म मांड्या / UAS बेंगलुरु पैकेज से रूपांतरित',
      en: 'Illustrative guide · Adapted from VC Farm Mandya / UAS Bengaluru Package of Practices',
    },
    reviewStatus: {
      kn: 'ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ: ಪ್ರಾಯೋಗಿಕ ಮಾದರಿ — ಸ್ಥಳೀಯ RSK ಪರಿಶೀಲನೆ ಅಗತ್ಯ',
      hi: 'समीक्षा स्थिति: डेमो संदर्भ — स्थानीय RSK सत्यापन लंबित',
      en: 'Review status: Sample demo reference · Pending local RSK verification',
    },
    seedRateRef: SEED_RATE_REFERENCES['crop-ragi'],
  },
];
