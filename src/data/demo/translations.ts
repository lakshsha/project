import type {
  Language,
  LocalizedText,
  NutrientLevel,
  RiskLevel,
  ScoutingStatus,
  SensorFreshness,
  SensorMeasurementType,
} from './types';

export const DEFAULT_LANGUAGE: Language = 'en';

export const LANGUAGE_OPTIONS: readonly {
  code: Language;
  nativeLabel: string;
}[] = [
  { code: 'en', nativeLabel: 'English' },
  { code: 'kn', nativeLabel: 'ಕನ್ನಡ' },
  { code: 'hi', nativeLabel: 'हिन्दी' },
];

export function pickText(text: LocalizedText, lang: Language): string {
  return text[lang];
}

export const UI_COPY = {
  brandName: {
    kn: 'ನಮ್ಮ ಕೃಷಿ',
    hi: 'नम्मा कृषि',
    en: 'Namma Krishi',
  },
  skipToMain: {
    kn: 'ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ',
    hi: 'मुख्य सामग्री पर जाएं',
    en: 'Skip to main content',
  },
  primaryNavAria: {
    kn: 'ಪ್ರಮುಖ ನ್ಯಾವಿಗೇಷನ್',
    hi: 'मुख्य नेविगेशन',
    en: 'Primary navigation',
  },
  mobileNavAria: {
    kn: 'ಮೊಬೈಲ್ ನ್ಯಾವಿಗೇಷನ್',
    hi: 'मोबाइल नेविगेशन',
    en: 'Mobile navigation',
  },
  switchToRavi: {
    kn: 'ರವಿ ತೋಟ ನೋಡಿ',
    hi: 'रवि का खेत देखें',
    en: 'Switch to Ravi',
  },
  switchToLakshmi: {
    kn: 'ಲಕ್ಷ್ಮಿ ತೋಟ ನೋಡಿ',
    hi: 'लक्ष्मी का खेत देखें',
    en: 'Switch to Lakshmi',
  },
  demoBannerPrefix: {
    kn: 'ಪ್ರಾಯೋಗಿಕ (Demo) ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    hi: 'डेमो डैशबोर्ड',
    en: 'Demo dashboard',
  },
  demoBannerDetail: {
    kn: '4 ಡಿಸೆಂಬರ್ 2026 (IST) ಮಾದರಿ ದಾಖಲೆಗಳು · ನಿಮ್ಮ ಬದಲಾವಣೆಗಳು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತವೆ',
    hi: '4 दिसंबर 2026 (IST) के नमूना रिकॉर्ड · खेत के बदलाव इस ब्राउज़र में सहेजे जाते हैं',
    en: 'Sample Karnataka records fixed to 4 Dec 2026 (IST) · Farm edits save in this browser',
  },
  footerDemoDate: {
    kn: 'ಮಾದರಿ ದಿನಾಂಕ: 4 ಡಿಸೆಂಬರ್ 2026 (IST)',
    hi: 'डेमो तिथि: 4 दिसंबर 2026 (IST)',
    en: 'Demo date: 4 December 2026 (IST)',
  },
  footerDisclaimer: {
    kn: 'ಪ್ರಾಯೋಗಿಕ ಮಾದರಿ ಡೇಟಾ · ಸ್ಥಳೀಯ ಕೃಷಿ ಸಲಹೆಗಾಗಿ RSK / KVK ಸಂಪರ್ಕಿಸಿ',
    hi: 'प्रायोगिक नमूना डेटा · खेत की सलाह के लिए स्थानीय कृषि केंद्र / KVK से संपर्क करें',
    en: 'Sample demonstration records · Consult local RSK / KVK for field prescriptions',
  },
  nav: {
    home: { kn: 'ಮನೆ', hi: 'होम', en: 'Home' },
    markets: { kn: 'ಮಾರುಕಟ್ಟೆ', hi: 'मंडी बाज़ार', en: 'Markets' },
    farm: { kn: 'ತೋಟ', hi: 'खेत', en: 'Farm' },
    cropDoctor: { kn: 'ಬೆಳೆ ವೈದ್ಯ', hi: 'फ़सल डॉक्टर', en: 'Crop Doctor' },
  },
  topControls: {
    sectionAria: {
      kn: 'ತೋಟದ ಆಯ್ಕೆ ಮತ್ತು ಭಾಷಾ ನಿಯಂತ್ರಣ',
      hi: 'सक्रिय खेत प्रोफ़ाइल और भाषा नियंत्रण',
      en: 'Active farm profile and language control',
    },
    activeProfileLabel: {
      kn: 'ಸಕ್ರಿಯ ತೋಟದ ವಿವರ',
      hi: 'सक्रिय खेत प्रोफ़ाइल',
      en: 'Active farm profile',
    },
    languageLabel: {
      kn: 'ಭಾಷೆ',
      hi: 'भाषा',
      en: 'Language',
    },
    savedInBrowser: {
      kn: 'ಬದಲಾವಣೆಗಳು ಉಳಿಸಲಾಗಿದೆ',
      hi: 'बदलाव सहेजे गए',
      en: 'Custom edits saved',
    },
    resetDemo: {
      kn: 'ಮೂಲ ಮಾಹಿತಿಗೆ ಮರಳಿಸಿ',
      hi: 'खेत के बदलाव रीसेट करें',
      en: 'Reset farm edits',
    },
  },
  units: {
    acres: { kn: 'ಎಕರೆ', hi: 'एकड़', en: 'acres' },
    quintals: { kn: 'ಕ್ವಿಂಟಲ್', hi: 'क्विंटल', en: 'quintals' },
    tonnes: { kn: 'ಟನ್', hi: 'टन', en: 'tonnes' },
    km: { kn: 'ಕಿ.ಮೀ', hi: 'किमी', en: 'km' },
    daysDry: { kn: 'ದಿನ ಒಣ', hi: 'दिन सूखा', en: 'd dry' },
  },
  home: {
    overviewAria: {
      kn: 'ಸಕ್ರಿಯ ತೋಟದ ಸಾರಾಂಶ',
      hi: 'सक्रिय खेत का सारांश',
      en: 'Active farm overview',
    },
    todayInIst: {
      kn: 'ಮಾದರಿ ದಿನಾಂಕ · 4 ಡಿಸೆಂಬರ್ 2026 (IST)',
      hi: 'डेमो तिथि · 4 दिसंबर 2026 (IST)',
      en: 'Demo date · 4 December 2026 (IST)',
    },
    dayAfterSowing: { kn: 'ದಿನ', hi: 'दिन', en: 'Day' },
    stageLabel: { kn: 'ಬೆಳೆ ಹಂತ', hi: 'फ़सल अवस्था', en: 'Crop stage' },
    waterSourceLabel: { kn: 'ನೀರಿನ ಮೂಲ', hi: 'जल स्रोत', en: 'Water source' },
    soilReportLabel: { kn: 'ಮಣ್ಣು ವರದಿ', hi: 'मृदा रिपोर्ट', en: 'Soil report' },
    sowingDateLabel: { kn: 'ಬಿತ್ತನೆ / ನಾಟಿ', hi: 'बुवाई / रोपाई', en: 'Sowing / Transplant' },
    actionSummaryHeading: {
      kn: 'ಇಂದಿನ ಪ್ರಮುಖ ಕೃಷಿ ಕಾರ್ಯಗಳು',
      hi: 'आज की प्रमुख खेत प्राथमिकताएं',
      en: 'Today’s farm priorities',
    },
    actionSummaryHint: {
      kn: 'ಪ್ರತಿ ಸಾರಾಂಶವು ಸಂಬಂಧಿತ ವಿವರ ವಿಭಾಗಕ್ಕೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ',
      hi: 'प्रत्येक सारांश सीधे संबंधित विवरण अनुभाग से जुड़ा है',
      en: 'Each summary opens its matching detail section',
    },
    mandiCardTitle: {
      kn: 'ಇತ್ತೀಚಿನ ಮಾರುಕಟ್ಟೆ ದರ',
      hi: 'नवीनतम मंडी भाव',
      en: 'Latest Mandi Price',
    },
    fertilizerCardTitle: {
      kn: 'ಮುಂದಿನ ಗೊಬ್ಬರದ ಕಾರ್ಯ',
      hi: 'अगला उर्वरक कार्य',
      en: 'Next Fertilizer Task',
    },
    irrigationCardTitle: {
      kn: 'ನೀರಾವರಿ ಮತ್ತು ಹೊಲದ ಸ್ಥಿತಿ',
      hi: 'सिंचाई और खेत की स्थिति',
      en: 'Irrigation & Field Condition',
    },
    cropDoctorCardTitle: {
      kn: 'ಬೆಳೆ ವೈದ್ಯರ ಪರಿಶೀಲನೆ',
      hi: 'फ़सल डॉक्टर निरीक्षण',
      en: 'Crop Doctor Scouting',
    },
    whyReasonLabel: { kn: 'ಕಾರಣ', hi: 'कारण', en: 'Why now' },
    fieldConditionLabel: { kn: 'ಹೊಲದ ಸ್ಥಿತಿ', hi: 'खेत की स्थिति', en: 'Field condition' },
    yourTargetLabel: { kn: 'ನಿಮ್ಮ ಗುರಿ ದರ', hi: 'आपका लक्ष्य भाव', en: 'Your target' },
    openMandiDetails: {
      kn: 'ಮಾರುಕಟ್ಟೆ ದರ ಮತ್ತು ವಿವರ ನೋಡಿ',
      hi: 'मंडी भाव और रुझान देखें',
      en: 'View mandi prices & trends',
    },
    openFertilizerDetails: {
      kn: 'ಗೊಬ್ಬರ ಯೋಜನೆ ತೆರೆಯಿರಿ',
      hi: 'उर्वरक योजना खोलें',
      en: 'Open fertilizer plan',
    },
    openIrrigationDetails: {
      kn: 'ನೀರಾವರಿ, ಹವಾಮಾನ ಮತ್ತು ಸೆನ್ಸರ್ ತೆರೆಯಿರಿ',
      hi: 'सिंचाई, मौसम और सेंसर खोलें',
      en: 'Open irrigation, weather & sensors',
    },
    openSoilDetails: {
      kn: 'ಮಣ್ಣು ಪರೀಕ್ಷಾ ವರದಿ ನೋಡಿ',
      hi: 'मृदा रिपोर्ट देखें',
      en: 'View soil report',
    },
    openCropDoctorDetails: {
      kn: 'ಬೆಳೆ ವೈದ್ಯರ ಪರಿಶೀಲನೆ ತೆರೆಯಿರಿ',
      hi: 'फ़सल डॉक्टर जांच खोलें',
      en: 'Open Crop Doctor checks',
    },
    completedLabel: {
      kn: 'ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ',
      hi: 'पूर्ण चिह्नित किया गया',
      en: 'Marked completed',
    },
    highWatchCount: { kn: 'ತಕ್ಷಣದ ಗಮನ', hi: 'तत्काल ध्यान', en: 'action watch' },
    monitoringCount: { kn: 'ನಿಗಾ', hi: 'निगरानी', en: 'monitoring' },
  },
  markets: {
    pageTitle: { kn: 'ಎಪಿಎಂಸಿ ಮಾರುಕಟ್ಟೆ ದರಗಳು', hi: 'एपीएमसी मंडी बाज़ार', en: 'Mandi Markets' },
    pageSubtitle: {
      kn: 'ಇತ್ತೀಚಿನ ದರಗಳು, 7 ದಿನಗಳ ಬದಲಾವಣೆ, ಹತ್ತಿರದ ಮಾರುಕಟ್ಟೆಗಳು ಮತ್ತು ಮಾರಾಟ ಯೋಜನೆ.',
      hi: 'नवीनतम मॉडल भाव, 7 दिनों का रुझान, नज़दीकी मंडियां और आपकी बिक्री योजना।',
      en: 'Latest modal prices, 7-day movement, nearby yards, and your farm sale target.',
    },
    latestSectionTitle: { kn: 'ಇತ್ತೀಚಿನ ಮಂಡಿ ದರ', hi: 'नवीनतम मंडी भाव', en: 'Latest Mandi Price' },
    modalPriceLabel: { kn: 'ಮಾದರಿ ದರ', hi: 'मॉडल भाव', en: 'Modal rate' },
    rangeLabel: { kn: 'ಕನಿಷ್ಠ–ಗರಿಷ್ಠ ದರ', hi: 'दैनिक सीमा (न्यूनतम–अधिकतम)', en: 'Day range (Min–Max)' },
    arrivalsLabel: { kn: 'ದೈನಂದಿನ ಆವಕ', hi: 'दैनिक आवक', en: 'Daily arrivals' },
    referenceBenchmarkLabel: {
      kn: 'ಉಲ್ಲೇಖ ಘಟಕ',
      hi: 'संदर्भ मानक',
      en: 'Reference benchmark',
    },
    vsPreviousDay: {
      kn: 'ಹಿಂದಿನ ದಿನಕ್ಕೆ ಹೋಲಿಸಿದರೆ',
      hi: 'पिछले दिन की तुलना में',
      en: 'vs previous day',
    },
    trendSectionTitle: {
      kn: '7 ದಿನಗಳ ದರದ ಪ್ರವೃತ್ತಿ',
      hi: '7-दिवसीय मॉडल भाव रुझान',
      en: '7-Day Modal Price Trend',
    },
    nearbySectionTitle: {
      kn: 'ಹತ್ತಿರದ ಎಪಿಎಂಸಿ ಮಾರುಕಟ್ಟೆಗಳು',
      hi: 'नज़दीकी एपीएमसी मंडियां',
      en: 'Nearby APMC Mandis',
    },
    mandiCol: { kn: 'ಮಾರುಕಟ್ಟೆ', hi: 'मंडी', en: 'Mandi' },
    distanceCol: { kn: 'ದೂರ', hi: 'दूरी', en: 'Distance' },
    dateCol: { kn: 'ದಿನಾಂಕ', hi: 'रिपोर्ट तिथि', en: 'Report Date' },
    modalCol: { kn: 'ಮಾದರಿ ದರ', hi: 'मॉडल भाव', en: 'Modal Rate' },
    rangeCol: { kn: 'ಕನಿಷ್ಠ – ಗರಿಷ್ಠ', hi: 'न्यूनतम – अधिकतम', en: 'Min – Max' },
    plannerTitle: {
      kn: 'ಮಾರಾಟ ಗುರಿ ಮತ್ತು ಟಿಪ್ಪಣಿ',
      hi: 'बिक्री लक्ष्य और भाव नोट',
      en: 'Sale Target & Quote Note',
    },
    plannerDesc: {
      kn: 'ಈ ತೋಟಕ್ಕಾಗಿ ಮಾತ್ರ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ.',
      hi: 'इस खेत प्रोफ़ाइल के लिए ब्राउज़र स्टोरेज में सहेजा जाता है।',
      en: 'Saved specifically for this farm profile in browser storage.',
    },
    targetPriceInput: {
      kn: 'ಗುರಿ ಮಾರಾಟ ದರ (₹ / ಕ್ವಿಂಟಲ್)',
      hi: 'लक्ष्य बिक्री भाव (₹ / क्विंटल)',
      en: 'Target selling price (₹ / quintal)',
    },
    plannedQtyInput: {
      kn: 'ಮಾರಾಟ ಮಾಡುವ ಪ್ರಮಾಣ (ಕ್ವಿಂಟಲ್)',
      hi: 'योजनाबद्ध मात्रा (क्विंटल)',
      en: 'Planned lot quantity (quintals)',
    },
    marketNoteInput: {
      kn: 'ದಲ್ಲಾಳಿ ಅಥವಾ ಸಾಗಾಟ ಟಿಪ್ಪಣಿ',
      hi: 'व्यापारी या परिवहन नोट',
      en: 'Broker or transport note',
    },
    marketNotePlaceholder: {
      kn: 'ಉದಾ: ಬೆಳಿಗ್ಗೆ 5ಕ್ಕೆ ಸಾಗಾಟ ವಾಹನಕ್ಕೆ ಕರೆ ಮಾಡಿ',
      hi: 'उदा., सुबह 5 बजे परिवहन गाड़ी को कॉल करें',
      en: 'e.g., Call Kolar crate transport by 5 AM',
    },
    estGrossValue: {
      kn: 'ಇಂದಿನ ದರದಲ್ಲಿ ಅಂದಾಜು ಮೌಲ್ಯ',
      hi: 'वर्तमान मॉडल भाव पर अनुमानित कुल मूल्य',
      en: 'Estimated lot value at current modal rate',
    },
    targetGapAbove: {
      kn: 'ಇಂದಿನ ದರಕ್ಕಿಂತ ಹೆಚ್ಚು',
      hi: 'वर्तमान मॉडल भाव से ऊपर',
      en: 'above current modal rate',
    },
    targetGapMet: {
      kn: 'ನಿಮ್ಮ ಗುರಿ ದರ ಇಂದು ತಲುಪಿದೆ',
      hi: 'आज आपका लक्ष्य भाव पूरा हो गया है',
      en: 'Target met or exceeded today',
    },
    saveButton: { kn: 'ಗುರಿ ಉಳಿಸಿ', hi: 'लक्ष्य सहेजें', en: 'Save target' },
    savedFeedback: { kn: 'ಈ ತೋಟಕ್ಕೆ ಉಳಿಸಲಾಗಿದೆ', hi: 'इस खेत के लिए सहेजा गया', en: 'Saved for this farm' },
    modalExplanationTitle: {
      kn: 'ಮಾದರಿ ದರ (Modal price) ಎಂದರೇನು?',
      hi: 'मॉडल भाव (Modal price) क्या है?',
      en: 'What is modal price?',
    },
    modalExplanationBody: {
      kn: 'ಮಾದರಿ ದರ ಎಂದರೆ ಆ ದಿನದ ಮಾರುಕಟ್ಟೆ ವಹಿವಾಟಿನಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ಬಾರಿ ವರದಿಯಾದ ಸಾಮಾನ್ಯ ದರ.',
      hi: 'मॉडल भाव वह कीमत है जो उस दिन मंडी के सौदों में सबसे अधिक बार दर्ज की गई हो।',
      en: 'Modal price is the most commonly reported price across the day’s trades.',
    },
    filtersSectionTitle: {
      kn: 'ಬೆಳೆ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಫಿಲ್ಟರ್',
      hi: 'फ़सल और मंडी फ़िल्टर',
      en: 'Filter mandi prices',
    },
    cropFilterLabel: { kn: 'ಬೆಳೆ ಆಯ್ಕೆ', hi: 'फ़सल चुनें', en: 'Crop' },
    marketFilterLabel: { kn: 'ಮಾರುಕಟ್ಟೆ ಆಯ್ಕೆ', hi: 'मंडी चुनें', en: 'Market' },
    allCropsOption: { kn: 'ಎಲ್ಲಾ ಬೆಳೆಗಳು', hi: 'सभी फ़सलें', en: 'All crops' },
    allMarketsOption: { kn: 'ಎಲ್ಲಾ ಮಾರುಕಟ್ಟೆಗಳು', hi: 'सभी मंडियां', en: 'All markets' },
    dailyHistoryTitle: {
      kn: 'ದೈನಂದಿನ ಮಂಡಿ ದರ ಇತಿಹಾಸ (28 ನವೆಂ – 4 ಡಿಸೆಂ 2026)',
      hi: 'दैनिक मंडी भाव इतिहास (28 नवं – 4 दिसं 2026)',
      en: 'Daily Mandi Price History (28 Nov – 4 Dec 2026)',
    },
    comparisonRuleNote: {
      kn: 'ದರ ಬದಲಾವಣೆಯನ್ನು ಒಂದೇ ಬೆಳೆ, ಒಂದೇ ತಳಿ, ಒಂದೇ ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಒಂದೇ ಘಟಕದ ಹಿಂದಿನ ವರದಿಯಾದ ದಿನದೊಂದಿಗೆ ಮಾತ್ರ ಹೋಲಿಸಲಾಗುತ್ತದೆ.',
      hi: 'भाव में बदलाव की तुलना केवल समान फ़सल, समान किस्म, समान मंडी और समान इकाई वाले पिछले रिपोर्ट किए गए दिन से की जाती है।',
      en: 'Price changes are compared only across matching crops, varieties, markets, and units.',
    },
    varietyCol: { kn: 'ತಳಿ', hi: 'किस्म', en: 'Variety' },
    cropCol: { kn: 'ಬೆಳೆ', hi: 'फ़सल', en: 'Crop' },
    unitCol: { kn: 'ಘಟಕ', hi: 'इकाई', en: 'Unit' },
    minCol: { kn: 'ಕನಿಷ್ಠ', hi: 'न्यूनतम', en: 'Min' },
    maxCol: { kn: 'ಗರಿಷ್ಠ', hi: 'अधिकतम', en: 'Max' },
    changeCol: { kn: 'ಬದಲಾವಣೆ', hi: 'बदलाव', en: 'Change' },
    missingDayLabel: {
      kn: 'ವರದಿ ಲಭ್ಯವಿಲ್ಲ (ಮಾರುಕಟ್ಟೆ ವರದಿ ಇಲ್ಲದ ದಿನ)',
      hi: 'कोई भाव रिपोर्ट नहीं (मिसिंग रिपोर्टिंग दिन)',
      en: 'No price reported (missing reporting day)',
    },
    missingDayShort: { kn: 'ವರದಿ ಇಲ್ಲ', hi: 'रिपोर्ट नहीं', en: 'No report' },
    noPriorMatch: {
      kn: 'ಹಿಂದಿನ ಹೊಂದಾಣಿಕೆಯ ದಿನ ಇಲ್ಲ',
      hi: 'पिछला मिलान दिन नहीं',
      en: 'No prior matching day',
    },
    comparedWithDate: { kn: 'ಹೋಲಿಕೆ:', hi: 'तुलना:', en: 'vs' },
    latestAvailableNote: {
      kn: '4 ಡಿಸೆಂ 2026 ಅಥವಾ ಅದಕ್ಕೂ ಮುನ್ನ ಲಭ್ಯವಿರುವ ಇತ್ತೀಚಿನ ಮಾದರಿ ದರ',
      hi: '4 दिसं 2026 या उससे पहले उपलब्ध नवीनतम मॉडल भाव',
      en: 'Latest available modal price on or before 4 Dec 2026',
    },
    buyerSectionTitle: {
      kn: 'ಮಾದರಿ ಖರೀದಿದಾರರು ಮತ್ತು ದಲ್ಲಾಳಿಗಳ ದರ ಉಲ್ಲೇಖಗಳು',
      hi: 'नमूना खरीदार और बिचौलिया भाव उद्धरण',
      en: 'Sample Buyer & Middleman Quotes',
    },
    buyerSectionSeparationNotice: {
      kn: 'ಈ ಕಾಲ್ಪನಿಕ ಖರೀದಿದಾರರ ಮತ್ತು ದಲ್ಲಾಳಿಗಳ ಉಲ್ಲೇಖಗಳು ಅಧಿಕೃತ ಎಪಿಎಂಸಿ ಮಂಡಿ ದರಗಳಿಂದ ಪ್ರತ್ಯೇಕವಾಗಿವೆ. ಎಲ್ಲಾ ಫೋನ್ ಸಂಖ್ಯೆಗಳು ಮರೆಮಾಡಿದ ಮಾದರಿ ಸಂಖ್ಯೆಗಳಾಗಿವೆ.',
      hi: 'ये काल्पनिक खरीदार और बिचौलिया उद्धरण आधिकारिक एपीएमसी मंडी भावों से अलग हैं। सभी फ़ोन नंबर छिपाए गए नमूना संपर्क हैं।',
      en: 'These fictional buyer and middleman records are kept separate from APMC mandi prices. All contact details use masked sample phone numbers.',
    },
    buyerQuoteLabel: { kn: 'ಖರೀದಿದಾರರ ಉಲ್ಲೇಖ', hi: 'खरीदार भाव उद्धरण', en: 'Buyer quote' },
    buyerRoleLabel: { kn: 'ಪಾತ್ರ', hi: 'भूमिका', en: 'Role' },
    buyerMarketServedLabel: { kn: 'ಸೇವೆ ನೀಡುವ ಮಾರುಕಟ್ಟೆ', hi: 'सेवा मंडी क्षेत्र', en: 'Market served' },
    buyerCropsPurchasedLabel: { kn: 'ಖರೀದಿಸುವ ಬೆಳೆಗಳು', hi: 'खरीदी जाने वाली फ़सलें', en: 'Crops purchased' },
    buyerSampleContactLabel: { kn: 'ಮಾದರಿ ಸಂಪರ್ಕ', hi: 'नमूना संपर्क', en: 'Sample contact' },
    buyerQuoteDateLabel: { kn: 'ಉಲ್ಲೇಖ ದಿನಾಂಕ', hi: 'उद्धरण तिथि', en: 'Quote date' },
    buyerFilterAll: { kn: 'ಎಲ್ಲಾ ಮಾದರಿ ಖರೀದಿದಾರರು', hi: 'सभी नमूना खरीदार', en: 'All sample buyers' },
    buyerFilterCrop: { kn: 'ಆಯ್ಕೆಮಾಡಿದ ಬೆಳೆಗೆ ಮಾತ್ರ', hi: 'चयनित फ़सल के लिए', en: 'Matching selected crop' },
  },
  farm: {
    pageTitle: {
      kn: 'ತೋಟದ ಯೋಜನೆ ಮತ್ತು ಮಣ್ಣಿನ ಆರೋಗ್ಯ',
      hi: 'खेत योजना और मृदा स्वास्थ्य',
      en: 'Farm Plan & Soil Health',
    },
    pageSubtitle: {
      kn: 'ತೋಟದ ವಿವರ, ಗೊಬ್ಬರ ವೇಳಾಪಟ್ಟಿ, ನೀರಾವರಿ ದಾಖಲೆ ಮತ್ತು ಮಣ್ಣು ಪರೀಕ್ಷಾ ವರದಿ.',
      hi: 'खेत का विवरण, उर्वरक समय-सारणी, सिंचाई लॉग और प्रयोगशाला मृदा रिपोर्ट प्रबंधित करें।',
      en: 'Manage profile details, fertilizer schedule, irrigation logs, and lab soil test results.',
    },
    sectionsNavAria: { kn: 'ತೋಟದ ವಿಭಾಗಗಳು', hi: 'खेत अनुभाग', en: 'Farm sections' },
    profileSectionTitle: {
      kn: 'ತೋಟದ ವಿವರ ಮತ್ತು ಬೆಳೆ ಹಂತ',
      hi: 'खेत प्रोफ़ाइल और फ़सल अवस्था',
      en: 'Farm Profile & Crop Stage',
    },
    fertilizerSectionTitle: {
      kn: 'ಗೊಬ್ಬರದ ವೇಳಾಪಟ್ಟಿ',
      hi: 'उर्वरक समय-सारणी',
      en: 'Fertilizer Schedule',
    },
    fertilizerAnchorNote: {
      kn: 'ಮಣ್ಣು ಪರೀಕ್ಷಾ ವರದಿ ಮತ್ತು ಪ್ರಸ್ತುತ ಬೆಳೆ ಹಂತಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಶಿಫಾರಸು (4 ಡಿಸೆಂಬರ್ 2026 IST)',
      hi: 'आपकी मृदा स्वास्थ्य रिपोर्ट और वर्तमान फ़सल अवस्था के आधार पर (डेमो तिथि 4 दिसंबर 2026 IST)',
      en: 'Anchored to your soil health report and current crop stage (demo date 4 Dec 2026 IST)',
    },
    irrigationSectionTitle: {
      kn: 'ನೀರಾವರಿ ಮತ್ತು ಹೊಲದ ಸ್ಥಿತಿ',
      hi: 'सिंचाई और खेत की स्थिति',
      en: 'Irrigation & Field Condition',
    },
    soilSectionTitle: {
      kn: 'ಮಣ್ಣು ಆರೋಗ್ಯ ವರದಿ',
      hi: 'मृदा स्वास्थ्य रिपोर्ट',
      en: 'Soil Health Report',
    },
    editStageLabel: { kn: 'ಪ್ರಸ್ತುತ ಬೆಳೆ ಹಂತ', hi: 'वर्तमान फ़सल अवस्था', en: 'Current crop stage' },
    editSowingDateLabel: {
      kn: 'ಬಿತ್ತನೆ / ನಾಟಿ ದಿನಾಂಕ',
      hi: 'बुवाई / रोपाई की तिथि',
      en: 'Sowing / transplanting date',
    },
    editAcresLabel: {
      kn: 'ಸಾಗುವಳಿ ವಿಸ್ತೀರ್ಣ (ಎಕರೆ)',
      hi: 'खेती का क्षेत्रफल (एकड़)',
      en: 'Cultivated area (acres)',
    },
    farmerNoteLabel: {
      kn: 'ತೋಟದ ಟಿಪ್ಪಣಿ (ಪ್ರತಿ ತೋಟಕ್ಕೆ ಉಳಿಯುತ್ತದೆ)',
      hi: 'खेत की नोटबुक (प्रति खेत सहेजी जाती है)',
      en: 'Farm notebook (saved per farm)',
    },
    farmerNotePlaceholder: {
      kn: 'ಕಳೆ, ಕೂಲಿ ಅಥವಾ ಬೆಳೆ ಟಿಪ್ಪಣಿ ಬರೆಯಿರಿ...',
      hi: 'निराई, सहारा देने या मजदूरी के नोट लिखें...',
      en: 'Add staking, weeding, or labour notes...',
    },
    saveProfileBtn: { kn: 'ವಿವರ ಉಳಿಸಿ', hi: 'खेत विवरण सहेजें', en: 'Save farm details' },
    saveNoteBtn: { kn: 'ಟಿಪ್ಪಣಿ ಉಳಿಸಿ', hi: 'नोट सहेजें', en: 'Save note' },
    markDone: { kn: 'ಪೂರ್ಣಗೊಂಡಿದೆ', hi: 'पूर्ण चिह्नित करें', en: 'Mark completed' },
    markPending: { kn: 'ಬಾಕಿ ಎಂದು ಗುರುತಿಸಿ', hi: 'पूर्ण हटाएं', en: 'Undo completed' },
    dosePerAcreLabel: { kn: 'ಪ್ರತಿ ಎಕರೆಗೆ ಪ್ರಮಾಣ', hi: 'प्रति एकड़ मात्रा', en: 'Dose per acre' },
    totalFarmDoseLabel: { kn: 'ಒಟ್ಟು ಪ್ರಮಾಣ', hi: 'खेत की कुल मात्रा', en: 'Total for farm' },
    methodLabel: { kn: 'ಬಳಸುವ ವಿಧಾನ', hi: 'प्रयोग की विधि', en: 'Application method' },
    customFertNoteLabel: {
      kn: 'ಗೊಬ್ಬರ ದಾಸ್ತಾನು ಟಿಪ್ಪಣಿ',
      hi: 'उर्वरक स्टॉक / डीलर नोट',
      en: 'Fertilizer stock / dealer note',
    },
    customFertNotePlaceholder: {
      kn: 'ಉದಾ: ಶೆಡ್‌ನಲ್ಲಿ 2 ಚೀಲ SOP ಇದೆ',
      hi: 'उदा., शेड में 2 बैग SOP तैयार हैं',
      en: 'e.g., 2 bags SOP ready in shed',
    },
    fieldConditionEditLabel: {
      kn: 'ಇಂದಿನ ಹೊಲದ ಸ್ಥಿತಿ ನವೀಕರಿಸಿ',
      hi: 'आज की खेत की स्थिति अपडेट करें',
      en: 'Update today’s field condition note',
    },
    fieldConditionPlaceholder: {
      kn: 'ಇಂದಿನ ಮಣ್ಣಿನ ತೇವಾಂಶ ಅಥವಾ ಹವಾಮಾನದ ಗಮನಿಸಿದ ಅಂಶ ಬರೆಯಿರಿ',
      hi: 'आज की मिट्टी की नमी या मौसम का अवलोकन लिखें',
      en: 'Enter today’s soil moisture or weather observation',
    },
    logIrrigationTitle: { kn: 'ನೀರಾವರಿ ದಾಖಲಿಸಿ', hi: 'सिंचाई लॉग जोड़ें', en: 'Log an irrigation run' },
    durationInputLabel: { kn: 'ಸಮಯ ಅಥವಾ ಆಳ', hi: 'अवधि या गहराई', en: 'Duration or depth' },
    durationPlaceholder: {
      kn: 'ಉದಾ: 45 ನಿಮಿಷ ಹನಿ ಅಥವಾ 35 ಮಿ.ಮೀ ನೀರು',
      hi: 'उदा., 45 मिनट ड्रिप या 35 मिमी रक्षक सिंचाई',
      en: 'e.g., 45 min drip or 35 mm protective',
    },
    irrigationNoteLabel: {
      kn: 'ಗಮನಿಸಿದ ಅಂಶ (ಐಚ್ಛಿಕ)',
      hi: 'अवलोकन (वैकल्पिक)',
      en: 'Observation (optional)',
    },
    addLogBtn: { kn: 'ದಾಖಲೆ ಸೇರಿಸಿ', hi: 'लॉग जोड़ें', en: 'Add log entry' },
    removeBtn: { kn: 'ತೆಗೆಯಿರಿ', hi: 'हटाएं', en: 'Remove' },
    recentRunsLabel: { kn: 'ಉಳಿಸಿದ ನೀರಾವರಿ ದಾಖಲೆಗಳು', hi: 'सहेजे गए सिंचाई लॉग', en: 'Saved irrigation runs' },
    noRunsYet: {
      kn: 'ಈ ತೋಟಕ್ಕೆ ಇನ್ನೂ ಹೆಚ್ಚುವರಿ ನೀರಾವರಿ ದಾಖಲಿಸಿಲ್ಲ.',
      hi: 'इस खेत के लिए अभी तक कोई सिंचाई लॉग दर्ज नहीं किया गया है।',
      en: 'No custom irrigation runs logged yet for this farm.',
    },
    lastRainLabel: { kn: 'ಕೊನೆಯ ಮಳೆ', hi: 'अंतिम वर्षा', en: 'Last rainfall' },
    lastIrrigatedLabel: { kn: 'ಕೊನೆಯ ನೀರಾವರಿ', hi: 'अंतिम सिंचाई', en: 'Last irrigated' },
    nextRecommendedLabel: {
      kn: 'ಮುಂದಿನ ಶಿಫಾರಸು',
      hi: 'अनुशंसित अगला कदम',
      en: 'Recommended next action',
    },
    labLabel: { kn: 'ಪ್ರಯೋಗಾಲಯ', hi: 'परीक्षण प्रयोगशाला', en: 'Testing lab' },
    soilTypeLabel: { kn: 'ಮಣ್ಣಿನ ವಿಧ', hi: 'मिट्टी का प्रकार', en: 'Soil type' },
    sampleDepthLabel: { kn: 'ಮಾದರಿ ಆಳ', hi: 'नमूने की गहराई', en: 'Sample depth' },
    optimalRangeLabel: { kn: 'ಸೂಕ್ತ ಮಿತಿ', hi: 'आदर्श सीमा', en: 'Optimal range' },
    editIrrigationMethodLabel: {
      kn: 'ನೀರಾವರಿ ವಿಧಾನ',
      hi: 'सिंचाई विधि',
      en: 'Irrigation method',
    },
    notProvidedOption: {
      kn: '— ಆಯ್ಕೆ ಮಾಡಿಲ್ಲ (ಖಾಲಿ ಬಿಡಿ) —',
      hi: '— नहीं चुना गया (खाली छोड़ें) —',
      en: '— Not set (leave blank) —',
    },
    restoreFarmerDemoBtn: {
      kn: 'ಈ ರೈತರ ಮಾದರಿ ಮೌಲ್ಯಗಳನ್ನು ಮರುಸ್ಥಾಪಿಸಿ',
      hi: 'इस किसान के डेमो मान पुनर्स्थापित करें',
      en: 'Restore demo values for this farmer',
    },
    restoredFeedback: {
      kn: 'ಮಾದರಿ ಮೌಲ್ಯಗಳನ್ನು ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ',
      hi: 'डेमो मान पुनर्स्थापित किए गए',
      en: 'Demo values restored',
    },
    seedPlannerTitle: {
      kn: 'ಬೀಜ ಯೋಜನೆ ಲೆಕ್ಕಾಚಾರ (ಮಾದರಿ ದರ)',
      hi: 'बीज योजना गणना (उदाहरण दर)',
      en: 'Seed Rate & Total Calculator',
    },
    illustrativeNoticeLabel: {
      kn: 'ಪ್ರಾಯೋಗಿಕ ಮಾದರಿ ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು ಯೋಜನಾ ದರಗಳು (Illustrative)',
      hi: 'उदाहरण मार्गदर्शिका और योजना दरें (Illustrative)',
      en: 'Illustrative guide & planning rates',
    },
    sampleRatePerAcreLabel: {
      kn: 'ಪ್ರತಿ ಎಕರೆಗೆ ಮಾದರಿ ಬೀಜ ದರ',
      hi: 'प्रति एकड़ नमूना बीज दर',
      en: 'Sample rate per acre',
    },
    areaUsedLabel: {
      kn: 'ಲೆಕ್ಕಾಚಾರದ ವಿಸ್ತೀರ್ಣ',
      hi: 'गणना क्षेत्रफल',
      en: 'Area used',
    },
    calculatedTotalLabel: {
      kn: 'ಲೆಕ್ಕಿಸಿದ ಒಟ್ಟು ಪ್ರಮಾಣ',
      hi: 'कुल अनुमानित मात्रा',
      en: 'Calculated total',
    },
    quantityWithheldLabel: {
      kn: 'ಪ್ರಮಾಣ ತೋರಿಸಲಾಗಿಲ್ಲ — ಅಗತ್ಯ ಮಾಹಿತಿ ಕೊರತೆಯಿದೆ',
      hi: 'मात्रा नहीं दिखाई गई — आवश्यक इनपुट अधूरे हैं',
      en: 'Quantity withheld — missing required inputs',
    },
    missingInputsPrefix: {
      kn: 'ಕೊರತೆಯಿರುವ ಮಾಹಿತಿ',
      hi: 'अधूरे इनपुट',
      en: 'Missing inputs',
    },
    matchedRuleHeading: {
      kn: 'ಸ್ಥಳೀಯ ನಿಯಮಕ್ಕೆ ಹೊಂದಿಕೆಯಾದ ಮುಂದಿನ ಗೊಬ್ಬರ ಕಾರ್ಯ',
      hi: 'स्थानीय नियम से मेल खाने वाला अगला उर्वरक कार्य',
      en: 'Rule-Matched Next Fertilizer Task',
    },
    matchedSoilFindingLabel: {
      kn: 'ಮಣ್ಣು ಪರೀಕ್ಷೆಯ ಫಲಿತಾಂಶ',
      hi: 'मृदा परीक्षण निष्कर्ष',
      en: 'Matched soil finding',
    },
    editSoilInputsTitle: {
      kn: 'ಮಣ್ಣು ಪರೀಕ್ಷೆಯ ಮೌಲ್ಯಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಿ',
      hi: 'मृदा परीक्षण इनपुट संपादित करें',
      en: 'Edit soil-test inputs',
    },
    editSoilInputsHint: {
      kn: 'ಯಾವುದೇ ಮೌಲ್ಯವನ್ನು ಬದಲಾಯಿಸಿದರೆ ಗೊಬ್ಬರ ನಿಯಮ ತಕ್ಷಣ ನವೀಕರಿಸುತ್ತದೆ; ಖಾಲಿ ಬಿಟ್ಟರೆ ಕೊರತೆಯಿರುವ ಇನ್‌ಪುಟ್ ಹೆಸರು ತೋರಿಸುತ್ತದೆ.',
      hi: 'मान बदलने पर उर्वरक नियम तुरंत अपडेट होता है; खाली छोड़ने पर अधूरे इनपुट का नाम दिखेगा।',
      en: 'Updating values recalculates the matched fertilizer rule live; clearing a value tests missing-input checks.',
    },
    saveSoilInputsBtn: {
      kn: 'ಮಣ್ಣು ಮೌಲ್ಯಗಳನ್ನು ಉಳಿಸಿ',
      hi: 'मृदा इनपुट सहेजें',
      en: 'Save soil inputs',
    },
    soilValueMissing: {
      kn: 'ನಮೂದಿಸಿಲ್ಲ',
      hi: 'दर्ज नहीं',
      en: 'Not provided',
    },
    guidesSectionTitle: {
      kn: 'ಜಿಲ್ಲೆ ಮತ್ತು ಹಂಗಾಮು ಆಧಾರಿತ ಸ್ಥಳೀಯ ಬೆಳೆ ಮಾರ್ಗದರ್ಶಿಗಳು',
      hi: 'ज़िला और मौसम के अनुसार स्थानीय फ़सल मार्गदर्शिकाएं',
      en: 'Local Crop Guides by District & Season',
    },
    guidesDistrictLabel: { kn: 'ಜಿಲ್ಲೆ', hi: 'ज़िला', en: 'District' },
    guidesSeasonLabel: { kn: 'ಹಂಗಾಮು', hi: 'मौसम', en: 'Season' },
    guidesAllSeasons: { kn: 'ಎಲ್ಲಾ ಹಂಗಾಮುಗಳು', hi: 'सभी मौसम', en: 'All seasons' },
    guideSowingWindow: { kn: 'ಬಿತ್ತನೆ / ನಾಟಿ ಅವಧಿ', hi: 'बुवाई / रोपाई समय', en: 'Sowing window' },
    guideGrowthStages: { kn: 'ಬೆಳವಣಿಗೆಯ ಹಂತಗಳು', hi: 'विकास अवस्थाएं', en: 'Growth stages' },
    guideWaterNeeds: { kn: 'ನೀರಿನ ಅಗತ್ಯತೆ', hi: 'जल आवश्यकता', en: 'Water needs' },
    guideHarvestWindow: { kn: 'ಕಟಾವು ಅವಧಿ', hi: 'कटाई समय', en: 'Harvest window' },
    guideVarieties: { kn: 'ಮಾದರಿ ತಳಿಗಳು', hi: 'उदाहरण किस्में', en: 'Sample varieties' },
    guideSeedRate: { kn: 'ಮಾದರಿ ಬೀಜ ದರ', hi: 'उदाहरण बीज दर', en: 'Illustrative seed rate' },
    weatherSectionTitle: {
      kn: 'ಮಾದರಿ ಹವಾಮಾನ ವರದಿ ಮತ್ತು ಸೆನ್ಸರ್ ರೀಡಿಂಗ್‌ಗಳು',
      hi: 'नमूना मौसम रिपोर्ट और सेंसर रीडिंग',
      en: 'Sample Weather Report & Sensor Readings',
    },
    weatherReportHeading: {
      kn: 'ದಿನಾಂಕಿತ ಮಾದರಿ ಹವಾಮಾನ ವರದಿ',
      hi: 'तिथियुक्त नमूना मौसम रिपोर्ट',
      en: 'Dated Sample Weather Report',
    },
    weatherLocationLabel: { kn: 'ಸ್ಥಳ', hi: 'स्थान', en: 'Location' },
    weatherDateLabel: { kn: 'ವರದಿ ದಿನಾಂಕ', hi: 'रिपोर्ट तिथि', en: 'Report date' },
    weatherTempLabel: { kn: 'ತಾಪಮಾನ (ಕನಿಷ್ಠ / ಗರಿಷ್ಠ)', hi: 'तापमान (न्यूनतम / अधिकतम)', en: 'Temperature (Min / Max)' },
    weatherCurrentLabel: { kn: 'ಪ್ರಸ್ತುತ', hi: 'वर्तमान', en: 'Current' },
    weatherRainLabel: { kn: 'ನಿರೀಕ್ಷಿತ ಮಳೆ', hi: 'अनुमानित वर्षा', en: 'Expected rainfall' },
    weatherHumidityLabel: { kn: 'ಆರ್ದ್ರತೆ', hi: 'नमी (आर्द्रता)', en: 'Humidity' },
    sensorReadingsHeading: {
      kn: 'ಹೊಲದ ಸೆನ್ಸರ್ ರೀಡಿಂಗ್‌ಗಳು',
      hi: 'खेत सेंसर रीडिंग',
      en: 'Field Sensor Readings',
    },
    sensorFreshnessNote: {
      kn: '4 ಡಿಸೆಂಬರ್ 2026, ಬೆಳಿಗ್ಗೆ 9:30 (IST) ಗೆ ಹೋಲಿಸಿ ತಾಜಾ (≤6 ಗಂಟೆ), ಹಳೆಯದು (>6 ಗಂಟೆ) ಅಥವಾ ಲಭ್ಯವಿಲ್ಲ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ.',
      hi: '4 दिसंबर 2026, सुबह 9:30 (IST) के सापेक्ष ताज़ा (≤6 घंटे), पुरानी (>6 घंटे) या उपलब्ध नहीं चिह्नित की गई है।',
      en: 'Freshness calculated against 4 Dec 2026, 9:30 AM IST (Fresh ≤ 6 hrs · Stale > 6 hrs · Unavailable when missing).',
    },
    sensorIdLabel: { kn: 'ಸೆನ್ಸರ್ ID', hi: 'सेंसर ID', en: 'Sensor ID' },
    farmIdLabel: { kn: 'ತೋಟದ ID', hi: 'खेत ID', en: 'Farm ID' },
    latestReadingTimeLabel: {
      kn: 'ಇತ್ತೀಚಿನ ರೀಡಿಂಗ್ ಸಮಯ',
      hi: 'नवीनतम रीडिंग समय',
      en: 'Latest reading time',
    },
    sensorUnavailableValue: { kn: 'ಲಭ್ಯವಿಲ್ಲ', hi: 'उपलब्ध नहीं', en: 'Unavailable' },
    staleCheckLabel: {
      kn: 'ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ',
      hi: 'कार्रवाई से पहले यह जांचें',
      en: 'Check before acting',
    },
    irrigationRuleHeading: {
      kn: 'ಸ್ಥಳೀಯ ನೀರಾವರಿ ನಿಯಮ ಸಲಹೆ',
      hi: 'स्थानीय सिंचाई नियम सलाह',
      en: 'Local Irrigation Rule Action',
    },
    irrigationRuleInputsNote: {
      kn: 'ನೀರಾವರಿ ವಿಧಾನ + ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ + ಮಣ್ಣಿನ ತೇವಾಂಶ + ನೀರಿನ ಲಭ್ಯತೆ ಆಧಾರಿತ',
      hi: 'सिंचाई विधि + मौसम पूर्वानुमान + मिट्टी की नमी + जल उपलब्धता पर आधारित',
      en: 'Combines irrigation method, weather forecast, soil moisture, and water availability',
    },
    soilReportSeparateNote: {
      kn: 'ಮಣ್ಣು ಪರೀಕ್ಷಾ ವರದಿಯನ್ನು ಹವಾಮಾನ ಮತ್ತು ಸೆನ್ಸರ್ ವರದಿಗಳಿಂದ ಪ್ರತ್ಯೇಕವಾಗಿ ತೋರಿಸಲಾಗಿದೆ.',
      hi: 'मृदा परीक्षण रिपोर्ट मौसम और सेंसर रीडिंग से अलग दिखाई गई है।',
      en: 'Laboratory soil report is displayed separately from weather and live sensor readings.',
    },
  },
  cropDoctor: {
    pageTitle: { kn: 'ಬೆಳೆ ವೈದ್ಯ', hi: 'फ़सल डॉक्टर', en: 'Crop Doctor' },
    pageSubtitle: {
      kn: 'ನಿಮ್ಮ ಬೆಳೆಗೆ ಸಂಬಂಧಿಸಿದ ರೋಗ-ಕೀಟ ಲಕ್ಷಣಗಳು, ಪರಿಶೀಲನಾ ಪಟ್ಟಿ ಮತ್ತು ಕ್ಷೇತ್ರ ಟಿಪ್ಪಣಿಗಳು.',
      hi: 'आपकी सक्रिय फ़सल के लिए रोग-कीट संदर्भ, लक्षण जांच सूची और खेत निरीक्षण नोट्स।',
      en: 'Visual field reference, symptom checklist, and scouting notes tailored to your active crop.',
    },
    checksSectionTitle: {
      kn: 'ಬೆಳೆ ಕ್ಷೇತ್ರ ಪರಿಶೀಲನೆಗಳು',
      hi: 'सक्रिय फ़सल खेत जांच',
      en: 'Active Crop Field Checks',
    },
    filterGroupAria: {
      kn: 'ಪರಿಶೀಲನಾ ಫಿಲ್ಟರ್',
      hi: 'खेत जांच फ़िल्टर करें',
      en: 'Filter field checks',
    },
    filterAll: { kn: 'ಎಲ್ಲಾ', hi: 'सभी जांच', en: 'All checks' },
    filterAction: { kn: 'ತಕ್ಷಣದ ಕ್ರಮ', hi: 'तत्काल कार्रवाई', en: 'Action needed' },
    filterMonitoring: { kn: 'ನಿಗಾ', hi: 'निगरानी', en: 'Monitoring' },
    filterChecked: { kn: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ', hi: 'जांचा गया', en: 'Checked' },
    noFilterMatches: {
      kn: 'ಈ ಫಿಲ್ಟರ್‌ನಲ್ಲಿ ಯಾವುದೇ ಪರಿಶೀಲನೆಗಳಿಲ್ಲ.',
      hi: 'इस स्थिति फ़िल्टर से कोई फ़सल जांच मेल नहीं खाती।',
      en: 'No crop checks match this status filter.',
    },
    symptomChecklistTitle: {
      kn: 'ಹೊಲದ ಲಕ್ಷಣಗಳ ಪಟ್ಟಿ (ನೀವು ಕಂಡಿದ್ದನ್ನು ಗುರುತಿಸಿ)',
      hi: 'खेत के लक्षणों की सूची (जो दिखे उस पर टैप करें)',
      en: 'Field symptom checklist (tap what you see)',
    },
    actionsTitle: {
      kn: 'ಶಿಫಾರಸು ಮಾಡಿದ ಕ್ರಮಗಳು',
      hi: 'अनुशंसित खेत उपाय',
      en: 'Recommended field steps',
    },
    preventiveLabel: { kn: 'ಮುನ್ನೆಚ್ಚರಿಕೆ ಸಲಹೆ', hi: 'रोकथाम सुझाव', en: 'Preventive tip' },
    statusControlLabel: {
      kn: 'ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ ಬದಲಿಸಿ',
      hi: 'जांच स्थिति बदलें',
      en: 'Update check status',
    },
    logSectionTitle: {
      kn: 'ಕ್ಷೇತ್ರ ಪರಿಶೀಲನಾ ಟಿಪ್ಪಣಿ ಪುಸ್ತಕ',
      hi: 'खेत निरीक्षण नोटबुक',
      en: 'Field Scouting Notebook',
    },
    logDesc: {
      kn: '4 ಡಿಸೆಂಬರ್ 2026ರಂದು ಹೊಲದಲ್ಲಿ ಕಂಡ ಅಂಶಗಳನ್ನು ದಾಖಲಿಸಿ (ಈ ತೋಟಕ್ಕೆ ಉಳಿಯುತ್ತದೆ).',
      hi: '4 दिसंबर 2026 को खेत में देखे गए लक्षण दर्ज करें (इस खेत के लिए ब्राउज़र में सहेजा जाता है)।',
      en: 'Log what you observed on 4 Dec 2026 (saved per farm in browser storage).',
    },
    observationInputLabel: { kn: 'ಪರಿಶೀಲನಾ ಟಿಪ್ಪಣಿ', hi: 'निरीक्षण नोट', en: 'Observation note' },
    observationPlaceholder: {
      kn: 'ಉದಾ: ಉತ್ತರ ಸಾಲಿನ 15 ಗಿಡ ಪರಿಶೀಲಿಸಿದೆ; 2 ಎಲೆಗಳಲ್ಲಿ ಚುಕ್ಕೆ ಕಂಡಿದೆ',
      hi: 'उदा., उत्तरी प्लॉट के 15 पौधों की जांच की; 2 निचली पत्तियों पर धब्बे दिखे',
      en: 'e.g., Checked 15 plants in north plot; 2 lower leaves spotted',
    },
    severityLabel: { kn: 'ತೀವ್ರತೆ', hi: 'चिंता स्तर', en: 'Concern level' },
    addObservationBtn: { kn: 'ಟಿಪ್ಪಣಿ ಉಳಿಸಿ', hi: 'निरीक्षण सहेजें', en: 'Save observation' },
    emptyObservations: {
      kn: 'ಈ ತೋಟಕ್ಕೆ ಇನ್ನೂ ಕ್ಷೇತ್ರ ಟಿಪ್ಪಣಿಗಳನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ.',
      hi: 'इस खेत के लिए अभी तक कोई खेत निरीक्षण दर्ज नहीं किया गया है।',
      en: 'No custom field observations recorded yet for this farm.',
    },
    demoAdvisoryDisclaimer: {
      kn: 'ಇದು ಪ್ರಾಯೋಗಿಕ ಮಾರ್ಗದರ್ಶಿ ಮಾತ್ರ. ರಾಸಾಯನಿಕ ಪ್ರಮಾಣವನ್ನು ಸ್ಥಳೀಯ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ (RSK) ಅಥವಾ ಕೆವಿಕೆ ತಜ್ಞರಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      hi: 'यह केवल डेमो खेत मार्गदर्शिका है। रासायनिक मात्रा की पुष्टि हमेशा स्थानीय कृषि केंद्र (RSK) या केवीके विशेषज्ञ से करें।',
      en: 'Demo field guide only. Always confirm chemical dosages with your local Raitha Samparka Kendra (RSK) or KVK agronomist.',
    },
    simSectionTitle: {
      kn: 'ಪ್ರಾಯೋಗಿಕ ಬೆಳೆ ವೈದ್ಯ (Simulated Crop Doctor)',
      hi: 'सिमुलेटेड फ़सल डॉक्टर (डेमो जांच)',
      en: 'Simulated Crop Doctor',
    },
    simSectionSubtitle: {
      kn: 'ಸ್ಥಳೀಯ ಬೆಳೆ ಫೋಟೋವನ್ನು ಪೂರ್ವವೀಕ್ಷಣೆ ಮಾಡಿ, ಬೆಳೆಯನ್ನು ದೃಢೀಕರಿಸಿ ಮತ್ತು ಕೆಳಗಿನ ಮಾದರಿ ಪ್ರಕರಣವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      hi: 'स्थानीय फ़सल फ़ोटो का पूर्वावलोकन देखें, फ़सल की पुष्टि करें और नीचे डेमो मामला चुनें।',
      en: 'Preview a local crop photo in your browser, confirm the crop, and choose a demo case to review sample guidance.',
    },
    simLocalMemoryNotice: {
      kn: 'ಫೋಟೋ ನಿಮ್ಮ ಬ್ರೌಸರ್ ಮೆಮೊರಿಯಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ — ಯಾವುದೇ ಅಪ್‌ಲೋಡ್ ನಡೆಯುವುದಿಲ್ಲ. ಫೋಟೋ ಪೂರ್ವವೀಕ್ಷಣೆಗೆ ಮಾತ್ರ; ಆಯ್ಕೆಮಾಡಿದ ಮಾದರಿ ಪ್ರಕರಣವೇ (Demo case) ಫಲಿತಾಂಶವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.',
      hi: 'फ़ोटो केवल आपके ब्राउज़र मेमोरी में रहती है — कोई अपलोड नहीं होता। फ़ोटो केवल पूर्वावलोकन के लिए है; चुना गया डेमो मामला ही परिणाम तय करता है।',
      en: 'Photos stay in browser memory only — nothing is uploaded. The photo is only a preview; the selected demo case determines the sample result.',
    },
    simChoosePhotoBtn: {
      kn: 'ಸ್ಥಳೀಯ ಬೆಳೆ ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ',
      hi: 'स्थानीय फ़सल फ़ोटो चुनें',
      en: 'Choose local crop photo',
    },
    simBundledExamplesLabel: {
      kn: 'ಅಥವಾ ಸಿದ್ಧ ಮಾದರಿ ಫೋಟೋ ಪ್ರಯತ್ನಿಸಿ (ಫೋನ್ ಫೋಟೋ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ)',
      hi: 'या शामिल नमूना फ़ोटो आज़माएं (फ़ोन फ़ोटो के बिना काम करता है)',
      en: 'Or try a bundled example photo (works without a phone photo)',
    },
    simPreviewTitle: {
      kn: 'ಫೋಟೋ ಪೂರ್ವವೀಕ್ಷಣೆ (ಪೂರ್ವವೀಕ್ಷಣೆ ಮಾತ್ರ — ಅಪ್‌ಲೋಡ್ ಇಲ್ಲ)',
      hi: 'फ़ोटो पूर्वावलोकन (केवल प्रीव्यू — कोई अपलोड नहीं)',
      en: 'Photo preview (preview only — no upload)',
    },
    simLocalFileTag: {
      kn: 'ನಿಮ್ಮ ಸಾಧನದಿಂದ ಆಯ್ಕೆಮಾಡಿದ ಫೋಟೋ (ಬ್ರೌಸರ್ ಮೆಮೊರಿಯಲ್ಲಿ)',
      hi: 'आपके डिवाइस से चुनी गई फ़ोटो (ब्राउज़र मेमोरी में)',
      en: 'Local device photo (browser memory only)',
    },
    simBundledFileTag: {
      kn: 'ಸಿದ್ಧ ಮಾದರಿ ಚಿತ್ರ',
      hi: 'शामिल नमूना छवि',
      en: 'Bundled example image',
    },
    simClearLocalPhotoBtn: {
      kn: 'ಸ್ಥಳೀಯ ಫೋಟೋ ತೆಗೆಯಿರಿ',
      hi: 'स्थानीय फ़ोटो हटाएं',
      en: 'Clear local photo',
    },
    simConfirmCropLabel: {
      kn: 'ಬೆಳೆಯನ್ನು ದೃಢೀಕರಿಸಿ',
      hi: 'फ़सल की पुष्टि करें',
      en: 'Confirm crop',
    },
    simCaseSelectorLabel: {
      kn: 'ಮಾದರಿ ಪ್ರಕರಣ ಆಯ್ಕೆಮಾಡಿ (ಇದೇ ಫಲಿತಾಂಶವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ)',
      hi: 'डेमो मामला चुनें (यही परिणाम तय करता है)',
      en: 'Demo case selector (determines the result below)',
    },
    simSampleResultLabel: {
      kn: 'ಮಾದರಿ ಫಲಿತಾಂಶ (Sample result)',
      hi: 'नमूना परिणाम (Sample result)',
      en: 'Sample result',
    },
    simPreviewOnlyResultNote: {
      kn: 'ಗಮನಿಸಿ: ಮೇಲಿನ ಫೋಟೋ ಪೂರ್ವವೀಕ್ಷಣೆಗೆ ಮಾತ್ರ. ಈ ಮಾದರಿ ಫಲಿತಾಂಶವು ನೀವು ಆಯ್ಕೆಮಾಡಿದ ಮಾದರಿ ಪ್ರಕರಣದಿಂದ ಬರುತ್ತದೆ.',
      hi: 'नोट: ऊपर की तस्वीर केवल पूर्वावलोकन है। यह नमूना परिणाम आपके चुने गए डेमो मामले से तय होता है।',
      en: 'Note: The photo above is only a preview. This sample result is determined by the selected demo case.',
    },
    simObservationsLabel: {
      kn: 'ಮಾದರಿ ವೀಕ್ಷಣೆಗಳು',
      hi: 'उदाहरण अवलोकन',
      en: 'Example observations',
    },
    simPossibleCauseLabel: {
      kn: 'ಸಂಭವನೀಯ ಕಾರಣ',
      hi: 'संभावित कारण',
      en: 'Possible cause',
    },
    simUncertaintyLabel: {
      kn: 'ಅನಿಶ್ಚಿತತೆ',
      hi: 'अनिश्चितता',
      en: 'Uncertainty',
    },
    simNextStepLabel: {
      kn: 'ಮುಂದಿನ ಕ್ರಮ',
      hi: 'अगला कदम',
      en: 'Next step',
    },
    simManagementGuidanceLabel: {
      kn: 'ಪ್ರಾಯೋಗಿಕ ನಿರ್ವಹಣಾ ಮಾರ್ಗದರ್ಶನ (Illustrative)',
      hi: 'उदाहरण प्रबंधन मार्गदर्शन (Illustrative)',
      en: 'Illustrative management guidance',
    },
    simRetakeChecklistLabel: {
      kn: 'ಸ್ಪಷ್ಟ ಫೋಟೋ ತೆಗೆಯುವ ಸೂಚನೆಗಳು',
      hi: 'स्पष्ट फ़ोटो लेने के निर्देश',
      en: 'How to retake a clear photo',
    },
    simNutritionBoxTitle: {
      kn: 'ತೋಟದ ಮಣ್ಣು ವರದಿ ಮತ್ತು ಬೆಳೆ ಹಂತದ ಆಧಾರಿತ ಗೊಬ್ಬರ ಸಲಹೆ',
      hi: 'सहेजी गई मृदा रिपोर्ट और फ़सल अवस्था पर आधारित उर्वरक सुझाव',
      en: 'Fertilizer suggestion from stored soil report & crop stage',
    },
    simNutritionFarmContext: {
      kn: 'ಉಲ್ಲೇಖಿತ ತೋಟದ ದಾಖಲೆ',
      hi: 'संदर्भित खेत रिकॉर्ड',
      en: 'Based on stored record for',
    },
    simOpenNutritionPlanLink: {
      kn: 'ತೋಟದ ಪೋಷಣಾ ಮತ್ತು ಗೊಬ್ಬರ ಯೋಜನೆ ತೆರೆಯಿರಿ',
      hi: 'खेत की पोषण और उर्वरक योजना खोलें',
      en: 'Open farm nutrition & fertilizer plan',
    },
    simCropMismatchNote: {
      kn: 'ನೀವು ದೃಢೀಕರಿಸಿದ ಬೆಳೆ ಮತ್ತು ಆಯ್ಕೆಮಾಡಿದ ಮಾದರಿ ಪ್ರಕರಣ ಬೇರೆಬೇರೆಯಾಗಿವೆ; ಆದರೂ ಆಯ್ಕೆಮಾಡಿದ ಮಾದರಿ ಪ್ರಕರಣವೇ ಕೆಳಗಿನ ಫಲಿತಾಂಶವನ್ನು ತೋರಿಸುತ್ತದೆ.',
      hi: 'आपकी पुष्ट फ़सल और चुना गया डेमो मामला अलग हैं; फिर भी नीचे का परिणाम चुने गए डेमो मामले के अनुसार दिखाया जा रहा है।',
      en: 'Your confirmed crop differs from this demo case, and as a simulation the selected demo case still determines the sample result below.',
    },
  },
  errors: {
    storageUnavailable: {
      kn: 'ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆ ಲಭ್ಯವಿಲ್ಲ; ನಿಮ್ಮ ಬದಲಾವಣೆಗಳು ಈ ಪುಟವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿದಾಗ ಉಳಿಯದಿರಬಹುದು.',
      hi: 'ब्राउज़र स्टोरेज उपलब्ध नहीं है; रीफ़्रेश करने पर आपके बदलाव सहेजे नहीं जा सकते।',
      en: 'Browser storage is unavailable; your edits may not persist after a refresh.',
    },
    invalidTargetPrice: {
      kn: 'ದಯವಿಟ್ಟು ₹500 ರಿಂದ ₹20,000 ಒಳಗಿನ ಮಾನ್ಯ ಗುರಿ ದರವನ್ನು ನಮೂದಿಸಿ.',
      hi: 'कृपया ₹500 से ₹20,000 के बीच वैध लक्ष्य बिक्री भाव दर्ज करें।',
      en: 'Please enter a valid target selling price between ₹500 and ₹20,000.',
    },
    invalidPlannedQty: {
      kn: 'ದಯವಿಟ್ಟು 1 ರಿಂದ 1,000 ಕ್ವಿಂಟಲ್ ಒಳಗಿನ ಮಾನ್ಯ ಪ್ರಮಾಣವನ್ನು ನಮೂದಿಸಿ.',
      hi: 'कृपया 1 से 1,000 क्विंटल के बीच वैध मात्रा दर्ज करें।',
      en: 'Please enter a valid planned quantity between 1 and 1,000 quintals.',
    },
    invalidSowingDate: {
      kn: 'ದಯವಿಟ್ಟು 4 ಡಿಸೆಂಬರ್ 2026 ಅಥವಾ ಅದಕ್ಕೂ ಹಿಂದಿನ ಮಾನ್ಯ ಬಿತ್ತನೆ ದಿನಾಂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      hi: 'कृपया 4 दिसंबर 2026 या उससे पहले की वैध बुवाई तिथि चुनें।',
      en: 'Please choose a valid sowing date on or before 4 December 2026.',
    },
    invalidAcres: {
      kn: 'ದಯವಿಟ್ಟು 0.25 ರಿಂದ 50 ಎಕರೆ ಒಳಗಿನ ಮಾನ್ಯ ವಿಸ್ತೀರ್ಣವನ್ನು ನಮೂದಿಸಿ (ಅಥವಾ ಖಾಲಿ ಬಿಡಿ).',
      hi: 'कृपया 0.25 से 50 एकड़ के बीच वैध क्षेत्रफल दर्ज करें (या खाली छोड़ें)।',
      en: 'Please enter a valid area between 0.25 and 50 acres (or leave blank).',
    },
    invalidSoilValue: {
      kn: 'ದಯವಿಟ್ಟು ಧನಾತ್ಮಕ ಸಂಖ್ಯೆಯ ಮಣ್ಣು ಪರೀಕ್ಷಾ ಮೌಲ್ಯವನ್ನು ನಮೂದಿಸಿ (pH 3–10 ಒಳಗಿರಬೇಕು).',
      hi: 'कृपया वैध धनात्मक मृदा मान दर्ज करें (pH 3 से 10 के बीच होना चाहिए)।',
      en: 'Please enter valid non-negative soil values (Soil pH must be between 3 and 10).',
    },
    emptyIrrigationDuration: {
      kn: 'ನೀರಾವರಿ ದಾಖಲೆ ಸೇರಿಸಲು ಸಮಯ ಅಥವಾ ಆಳವನ್ನು ನಮೂದಿಸಿ.',
      hi: 'सिंचाई लॉग जोड़ने के लिए कृपया अवधि या गहराई दर्ज करें।',
      en: 'Please enter a duration or depth before adding an irrigation log.',
    },
    emptyObservationNote: {
      kn: 'ಉಳಿಸುವ ಮೊದಲು ಹೊಲದಲ್ಲಿ ಗಮನಿಸಿದ ಟಿಪ್ಪಣಿಯನ್ನು ಬರೆಯಿರಿ.',
      hi: 'सहेजने से पहले कृपया खेत का निरीक्षण नोट लिखें।',
      en: 'Please write a field observation note before saving.',
    },
    imageUnavailable: {
      kn: 'ಚಿತ್ರ ಲಭ್ಯವಿಲ್ಲ',
      hi: 'छवि उपलब्ध नहीं है',
      en: 'Image unavailable',
    },
    unsupportedPhotoFileType: {
      kn: 'ಈ ಫೈಲ್ ಪ್ರಕಾರಕ್ಕೆ ಬೆಂಬಲವಿಲ್ಲ. ದಯವಿಟ್ಟು JPG, PNG, WebP ಅಥವಾ GIF ಬೆಳೆ ಫೋಟೋವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      hi: 'यह फ़ाइल प्रकार समर्थित नहीं है। कृपया JPG, PNG, WebP या GIF फ़सल फ़ोटो चुनें।',
      en: 'Unsupported file type. Please choose a JPG, PNG, WebP, or GIF image file.',
    },
    photoSelectionCanceled: {
      kn: 'ಫೋಟೋ ಆಯ್ಕೆಯನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ಹಿಂದಿನ ಪೂರ್ವವೀಕ್ಷಣೆ ಹಾಗೆಯೇ ಉಳಿದಿದೆ.',
      hi: 'फ़ोटो चयन रद्द कर दिया गया। आपका पिछला पूर्वावलोकन सुरक्षित है।',
      en: 'Photo selection was canceled. Your current preview is unchanged.',
    },
    pageNotFoundTitle: {
      kn: 'ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ',
      hi: 'पृष्ठ नहीं मिला',
      en: 'Page not found',
    },
    pageNotFoundBody: {
      kn: 'ನೀವು ಹುಡುಕುತ್ತಿರುವ ಕೃಷಿ ವಿಭಾಗವು ಇಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ. ಮನೆ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ.',
      hi: 'आप जिस खेत अनुभाग को खोज रहे हैं वह उपलब्ध नहीं है। कृपया होम पृष्ठ पर लौटें।',
      en: 'The farm section you requested is not available. Return to the Home dashboard.',
    },
    unexpectedErrorTitle: {
      kn: 'ಏನೋ ದೋಷ ಸಂಭವಿಸಿದೆ',
      hi: 'कुछ गड़बड़ हो गई',
      en: 'Something went wrong',
    },
    unexpectedErrorBody: {
      kn: 'ಈ ವಿಭಾಗವನ್ನು ಲೋಡ್ ಮಾಡುವಾಗ ತಾತ್ಕಾಲಿಕ ದೋಷ ಉಂಟಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      hi: 'इस अनुभाग को लोड करते समय अस्थायी त्रुटि हुई। कृपया पुनः प्रयास करें।',
      en: 'A temporary error occurred while loading this section. Please try again.',
    },
    tryAgainBtn: {
      kn: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      hi: 'पुनः प्रयास करें',
      en: 'Try again',
    },
    backToHomeBtn: {
      kn: 'ಮನೆ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
      hi: 'होम पर वापस जाएं',
      en: 'Back to Home',
    },
  },
} as const;

export function getNutrientLevelLabel(level: NutrientLevel, lang: Language): string {
  const map: Record<NutrientLevel, LocalizedText> = {
    low: { kn: 'ಕಡಿಮೆ', hi: 'कम', en: 'Low' },
    marginal: { kn: 'ಅಂಚಿನಲ್ಲಿ', hi: 'सीमांत', en: 'Marginal' },
    medium: { kn: 'ಮಧ್ಯಮ', hi: 'मध्यम', en: 'Medium' },
    optimal: { kn: 'ಸೂಕ್ತ', hi: 'आदर्श', en: 'Optimal' },
    high: { kn: 'ಹೆಚ್ಚು', hi: 'अधिक', en: 'High' },
  };
  return pickText(map[level], lang);
}

export function getRiskLevelLabel(level: RiskLevel, lang: Language): string {
  const map: Record<RiskLevel, LocalizedText> = {
    low: { kn: 'ಕಡಿಮೆ ಅಪಾಯ', hi: 'कम जोखिम', en: 'Low risk' },
    moderate: { kn: 'ಮಧ್ಯಮ ನಿಗಾ', hi: 'मध्यम निगरानी', en: 'Moderate watch' },
    high: { kn: 'ಹೆಚ್ಚಿನ ಗಮನ', hi: 'उच्च ध्यान', en: 'High attention' },
  };
  return pickText(map[level], lang);
}

export function getScoutingStatusLabel(status: ScoutingStatus, lang: Language): string {
  const map: Record<ScoutingStatus, LocalizedText> = {
    'action-needed': { kn: 'ತಕ್ಷಣದ ಕ್ರಮ', hi: 'तत्काल कार्रवाई', en: 'Action needed' },
    monitoring: { kn: 'ನಿಗಾದಲ್ಲಿದೆ', hi: 'निगरानी में', en: 'Monitoring' },
    checked: { kn: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ', hi: 'जांचा गया', en: 'Checked' },
  };
  return pickText(map[status], lang);
}

export function getCategoryLabel(
  category: 'disease' | 'nutrient' | 'pest',
  lang: Language,
): string {
  const map: Record<'disease' | 'nutrient' | 'pest', LocalizedText> = {
    disease: { kn: 'ರೋಗ', hi: 'रोग', en: 'Disease' },
    nutrient: { kn: 'ಪೋಷಕಾಂಶ', hi: 'पोषक तत्व', en: 'Nutrient' },
    pest: { kn: 'ಕೀಟ', hi: 'कीट', en: 'Pest' },
  };
  return pickText(map[category], lang);
}

export function getSensorFreshnessLabel(freshness: SensorFreshness, lang: Language): string {
  const map: Record<SensorFreshness, LocalizedText> = {
    fresh: { kn: 'ತಾಜಾ', hi: 'ताज़ा', en: 'Fresh' },
    stale: { kn: 'ಹಳೆಯದು (Stale)', hi: 'पुरानी (Stale)', en: 'Stale' },
    unavailable: { kn: 'ಲಭ್ಯವಿಲ್ಲ', hi: 'उपलब्ध नहीं', en: 'Unavailable' },
  };
  return pickText(map[freshness], lang);
}

export function getSensorMeasurementTypeLabel(
  type: SensorMeasurementType,
  lang: Language,
): string {
  const map: Record<SensorMeasurementType, LocalizedText> = {
    'soil-moisture': {
      kn: 'ಮಣ್ಣಿನ ತೇವಾಂಶ',
      hi: 'मिट्टी की नमी',
      en: 'Soil moisture',
    },
    'tank-level': {
      kn: 'ತೊಟ್ಟಿ ನೀರಿನ ಮಟ್ಟ',
      hi: 'टैंक जल स्तर',
      en: 'Tank level',
    },
  };
  return pickText(map[type], lang);
}
