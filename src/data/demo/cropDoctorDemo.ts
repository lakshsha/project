import type {
  ConfirmedCropOption,
  CropDoctorDemoCase,
  CropDoctorDemoCaseId,
  LocalizedText,
} from './types';

export const CONFIRMED_CROP_OPTIONS: readonly {
  id: ConfirmedCropOption;
  label: LocalizedText;
}[] = [
  {
    id: 'crop-tomato',
    label: { kn: 'ಟೊಮೇಟೊ', hi: 'टमाटर', en: 'Tomato' },
  },
  {
    id: 'crop-ragi',
    label: { kn: 'ರಾಗಿ', hi: 'रागी', en: 'Ragi (Finger Millet)' },
  },
  {
    id: 'crop-other',
    label: { kn: 'ಇತರೆ / ಖಚಿತವಿಲ್ಲ', hi: 'अन्य / निश्चित नहीं', en: 'Other / Not sure' },
  },
];

export const CROP_DOCTOR_DEMO_CASES: readonly CropDoctorDemoCase[] = [
  {
    id: 'case-tomato-leaf-spot',
    selectorLabel: {
      kn: 'ಟೊಮೇಟೊ ಎಲೆ ಚುಕ್ಕೆ ಮಾದರಿ',
      hi: 'टमाटर पत्ती धब्बा उदाहरण',
      en: 'Tomato leaf-spot example',
    },
    bundledImageSrc: '/images/tomato-early-blight.jpg',
    bundledImageAlt: {
      kn: 'ಕೆಳಗಿನ ಟೊಮೇಟೊ ಎಲೆಗಳ ಮೇಲೆ ಗಾಢ ಕಂದು ವೃತ್ತಾಕಾರದ ಚುಕ್ಕೆಗಳು ಮತ್ತು ಹಳದಿ ಅಂಚು',
      hi: 'टमाटर की निचली पत्तियों पर गहरे भूरे गोल धब्बे और पीला किनारा',
      en: 'Bundled sample photo of tomato leaves showing dark brown concentric leaf spots with yellow halos',
    },
    defaultConfirmedCrop: 'crop-tomato',
    statusTone: 'attention',
    title: {
      kn: 'ಟೊಮೇಟೊ ಎಲೆ ಚುಕ್ಕೆ (ಆರಂಭಿಕ ಅಂಗಮಾರಿ ಮಾದರಿ)',
      hi: 'टमाटर पत्ती धब्बा (अर्ली ब्लाइट उदाहरण)',
      en: 'Tomato Leaf Spot (Early Blight Pattern)',
    },
    observations: [
      {
        kn: 'ಹಳೆಯ ಕೆಳಗಿನ ಎಲೆಗಳ ಮೇಲೆ ಕೇಂದ್ರೀಕೃತ ಉಂಗುರಗಳಿರುವ ಗಾಢ ಕಂದು ಚುಕ್ಕೆಗಳು ಕಾಣಿಸುತ್ತಿವೆ.',
        hi: 'पुरानी निचली पत्तियों पर गोल छल्लों जैसे गहरे भूरे धब्बे दिखाई दे रहे हैं।',
        en: 'Dark brown lesions with target-like concentric rings appear on older lower leaves.',
      },
      {
        kn: 'ಚುಕ್ಕೆಗಳ ಸುತ್ತ ಹಳದಿ ಅಂಚು (ಹ್ಯಾಲೋ) ಇದ್ದು, ಮುಂಜಾನೆಯ ಇಬ್ಬನಿ ಇರುವ ಸಾಲುಗಳಲ್ಲಿ ವೇಗವಾಗಿ ಹರಡಬಹುದು.',
        hi: 'धब्बों के चारों ओर पीला घेरा है, जो सुबह की ओस वाली कतारों में फैल सकता है।',
        en: 'Yellow halos surround several spots, typical of fungal leaf spot spread during morning dew.',
      },
      {
        kn: 'ಮೇಲಿನ ಹೊಸ ಎಲೆಗಳು ಮತ್ತು ಕಾಂಡಗಳು ಇನ್ನೂ ಹೆಚ್ಚಾಗಿ ಹಸಿರಾಗಿವೆ.',
        hi: 'ऊपरी नई पत्तियां और तने अभी अधिकतर हरे दिखाई दे रहे हैं।',
        en: 'Upper new shoots remain mostly green, suggesting early-stage lower canopy onset.',
      },
    ],
    possibleCause: {
      kn: 'ಆಲ್ಟರ್ನೇರಿಯಾ (Early Blight) ಅಥವಾ ಸೆಪ್ಟೋರಿಯಾ ಶಿಲೀಂಧ್ರ ಎಲೆ ಚುಕ್ಕೆ — ತಂಪಾದ ಬೆಳಗಿನ ಇಬ್ಬನಿ ಮತ್ತು ಕಡಿಮೆ ಪೊಟ್ಯಾಶ್ ಮಟ್ಟದಲ್ಲಿ ಇದು ಹೆಚ್ಚಾಗಬಹುದು.',
      hi: 'अल्टरनेरिया (अर्ली ब्लाइट) या सेप्टोरिया फफूंद पत्ती धब्बा — सुबह की ओस और कम पोटाश स्तर में यह बढ़ सकता है।',
      en: 'Possible fungal leaf spot such as Alternaria early blight or Septoria, often favored by morning dew and stressed lower foliage.',
    },
    uncertainty: {
      kn: 'ಮಧ್ಯಮದಿಂದ ಹೆಚ್ಚಿನ ಅನಿಶ್ಚಿತತೆ: ಫೋಟೋ ಒಂದರಿಂದಲೇ ಶಿಲೀಂಧ್ರ ಎಲೆ ಚುಕ್ಕೆ ಮತ್ತು ಬ್ಯಾಕ್ಟೀರಿಯಾ ಚುಕ್ಕೆ ಅಥವಾ ಪೋಷಕಾಂಶ ಒತ್ತಡವನ್ನು ಖಚಿತವಾಗಿ ಬೇರ್ಪಡಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಇದೊಂದು ಪ್ರಾಯೋಗಿಕ ಮಾದರಿ ಫಲಿತಾಂಶ ಮಾತ್ರ.',
      hi: 'मध्यम से अधिक अनिश्चितता: केवल एक तस्वीर से फफूंद धब्बे, जीवाणु धब्बे या पोषक तनाव में पक्का अंतर नहीं किया जा सकता। यह केवल नमूना परिणाम है।',
      en: 'Moderate to high uncertainty: a single photo cannot definitively separate fungal leaf spot from bacterial speck or nutrient stress. This is a simulated sample result only.',
    },
    nextStep: {
      kn: 'ಹೊಲದಲ್ಲಿ 15–20 ಗಿಡಗಳ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ತೀವ್ರವಾಗಿ ಬಾಧಿತವಾದ ಕೆಳ ಎಲೆಗಳನ್ನು ತೆಗೆದು ಹೊಲದಿಂದ ದೂರ ವಿಲೇವಾರಿ ಮಾಡಿ ಮತ್ತು ರಾಸಾಯನಿಕ ಸಿಂಪಡಣೆಗೆ ಮುನ್ನ ಸ್ಥಳೀಯ RSK / KVK ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      hi: 'खेत में 15–20 पौधों की निचली पत्तियां जांचें, अत्यधिक प्रभावित निचली पत्तियां हटाकर खेत से दूर नष्ट करें, और किसी भी छिड़काव से पहले स्थानीय RSK / KVK विशेषज्ञ से पुष्टि करें।',
      en: 'Scout 15–20 plants across the plot, remove heavily spotted lower leaves away from the beds, and confirm any spray choice with your local RSK / KVK agronomist.',
    },
    managementGuidance: [
      {
        kn: 'ಗಾಳಿಯಾಡುವಿಕೆ ಸುಧಾರಿಸಲು ನೆಲಕ್ಕೆ ತಾಗುವ ಹಳೆಯ, ಚುಕ್ಕೆ ಇರುವ ಕೆಳ ಎಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ ಹೊಲದಿಂದ ಹೊರಗೆ ಹಾಕಿ.',
        hi: 'हवा का प्रवाह बढ़ाने के लिए मिट्टी को छूने वाली पुरानी धब्बेदार निचली पत्तियां हटाकर खेत से बाहर ले जाएं।',
        en: 'Prune and remove spotted lower leaves touching the mulch to improve airflow and reduce splash spread.',
      },
      {
        kn: 'ಸಂಜೆಯ ವೇಳೆ ಎಲೆಗಳು ಒದ್ದೆಯಾಗದಂತೆ ಬೆಳಗಿನ ಸಮಯದಲ್ಲಿ ಮಾತ್ರ ಹನಿ ನೀರಾವರಿ ನಡೆಸಿ.',
        hi: 'शाम के समय पत्तियों को गीला होने से बचाने के लिए सुबह के समय ही ड्रिप सिंचाई करें।',
        en: 'Irrigate in the morning via drip so foliage stays dry overnight.',
      },
      {
        kn: 'ಸಮತೋಲಿತ ಪೊಟ್ಯಾಶ್ ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ಪೋಷಣೆಯನ್ನು ನಿರ್ವಹಿಸಿ — ಹೆಚ್ಚುವರಿ ಸಾರಜನಕ ತಪ್ಪಿಸಿ (ಕೆಳಗಿನ ತೋಟದ ಪೋಷಣಾ ಯೋಜನೆ ನೋಡಿ).',
        hi: 'संतुलित पोटाश और कैल्शियम पोषण बनाए रखें और अत्यधिक नाइट्रोजन से बचें (नीचे खेत की पोषण योजना देखें)।',
        en: 'Keep Potassium and Calcium nutrition balanced and avoid excess Nitrogen that softens leaves (see stored farm nutrition guidance below).',
      },
    ],
    showNutritionLink: true,
  },
  {
    id: 'case-ragi-healthy',
    selectorLabel: {
      kn: 'ಆರೋಗ್ಯಕರ ರಾಗಿ ಮಾದರಿ',
      hi: 'स्वस्थ दिखने वाली रागी उदाहरण',
      en: 'Healthy-looking ragi example',
    },
    bundledImageSrc: '/images/demo-ragi-healthy.jpg',
    bundledImageAlt: {
      kn: 'ಹಸಿರು ಎಲೆಗಳು ಮತ್ತು ತುಂಬುತ್ತಿರುವ ಬೆರಳು ತೆನೆಗಳೊಂದಿಗೆ ಆರೋಗ್ಯಕರವಾಗಿ ಕಾಣುವ ರಾಗಿ ಬೆಳೆ',
      hi: 'हरी पत्तियों और भरती हुई बालियों के साथ स्वस्थ दिखने वाली रागी की फ़सल',
      en: 'Bundled sample photo of healthy-looking Mandya ragi leaves and developing finger earheads',
    },
    defaultConfirmedCrop: 'crop-ragi',
    statusTone: 'healthy',
    title: {
      kn: 'ಆರೋಗ್ಯಕರವಾಗಿ ಕಾಣುವ ರಾಗಿ ಗಿಡ',
      hi: 'स्वस्थ दिखने वाली रागी फ़सल',
      en: 'Healthy-Looking Ragi Canopy',
    },
    observations: [
      {
        kn: 'ಎಲೆಗಳು ಸಮನಾದ ಗಾಢ ಹಸಿರು ಬಣ್ಣದಲ್ಲಿದ್ದು, ಕಂದು ಕುತ್ತಿಗೆ ಕೊಳೆ ಅಥವಾ ವಜ್ರಾಕಾರದ ಚುಕ್ಕೆಗಳು ಕಾಣಿಸುತ್ತಿಲ್ಲ.',
        hi: 'पत्तियां समान गहरे हरे रंग की हैं और गर्दन सड़न या हीरे के आकार के धब्बे दिखाई नहीं दे रहे हैं।',
        en: 'Leaves show uniform deep green color with no visible diamond-shaped blast lesions or neck browning.',
      },
      {
        kn: 'ರಾಗಿ ತೆನೆಗಳು ನೇರವಾಗಿ ಮತ್ತು ಸಮನಾಗಿ ಕಾಳು ತುಂಬುವ ಹಂತದಲ್ಲಿವೆ.',
        hi: 'रागी की बालियां सीधी हैं और समान रूप से दाने भर रहे हैं।',
        en: 'Finger earheads appear upright and evenly formed during grain filling.',
      },
    ],
    possibleCause: {
      kn: 'ಈ ಮಾದರಿ ನೋಟದಲ್ಲಿ ಯಾವುದೇ ಸ್ಪಷ್ಟ ರೋಗ ಅಥವಾ ಕೀಟದ ಲಕ್ಷಣ ಕಂಡುಬಂದಿಲ್ಲ.',
      hi: 'इस नमूना दृश्य में किसी स्पष्ट रोग या कीट प्रकोप के लक्षण नहीं दिख रहे हैं।',
      en: 'No obvious disease or pest damage is visible in this sample view.',
    },
    uncertainty: {
      kn: 'ಮಧ್ಯಮ ಅನಿಶ್ಚಿತತೆ: ಒಂದು ಫೋಟೋ ಹೊಲದ ಒಳಭಾಗದ ತೆನೆ ಕುತ್ತಿಗೆ ಕೊಳೆ, ಬೇರು ಸಮಸ್ಯೆ ಅಥವಾ ಸಣ್ಣ ಕೀಟಗಳನ್ನು ತೋರಿಸದಿರಬಹುದು. ನಿಯಮಿತ ಕ್ಷೇತ್ರ ವೀಕ್ಷಣೆ ಮುಂದುವರಿಸಿ.',
      hi: 'मध्यम अनिश्चितता: एक तस्वीर में खेत के भीतर की गर्दन झुलसा, जड़ की समस्या या छिपे कीट नहीं दिख सकते। नियमित खेत निरीक्षण जारी रखें।',
      en: 'Moderate uncertainty: a single view can miss hidden neck blast inside dense rows, root stress, or early insect activity elsewhere in the field.',
    },
    nextStep: {
      kn: 'ಯಾವುದೇ ತುರ್ತು ಸಿಂಪಡಣೆ ಅಗತ್ಯವಿಲ್ಲ. ಹೊಲದ ನಾಲ್ಕು ಮೂಲೆಗಳಲ್ಲಿ ತೆನೆ ಕುತ್ತಿಗೆ ಮತ್ತು ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ವಾರಕ್ಕೊಮ್ಮೆ ಪರಿಶೀಲಿಸುತ್ತಿರಿ.',
      hi: 'अभी किसी छिड़काव की आवश्यकता नहीं है। सप्ताह में एक बार खेत के चारों कोनों में बालियों की गर्दन और मिट्टी की नमी जांचते रहें।',
      en: 'No immediate spray needed. Continue weekly checks across all four corners of the plot, especially earhead necks and root-zone moisture.',
    },
  },
  {
    id: 'case-unclear-photo',
    selectorLabel: {
      kn: 'ಅಸ್ಪಷ್ಟ ಫೋಟೋ ಮಾದರಿ',
      hi: 'अस्पष्ट फ़ोटो उदाहरण',
      en: 'Unclear photo',
    },
    bundledImageSrc: '/images/demo-unclear-crop.jpg',
    bundledImageAlt: {
      kn: 'ಮಸುಕಾದ ಮತ್ತು ಹೆಚ್ಚಿನ ಬೆಳಕಿನಿಂದ ಎಲೆಗಳ ವಿವರ ಕಾಣದ ಅಸ್ಪಷ್ಟ ಬೆಳೆ ಫೋಟೋ',
      hi: 'धुंधली और तेज रोशनी वाली अस्पष्ट फ़सल तस्वीर जिसमें पत्तियों के लक्षण नहीं दिखते',
      en: 'Bundled sample photo showing a blurry, backlit crop leaf where details cannot be read',
    },
    defaultConfirmedCrop: 'crop-tomato',
    statusTone: 'retake',
    title: {
      kn: 'ಫೋಟೋ ಅಸ್ಪಷ್ಟವಾಗಿದೆ — ಸ್ಪಷ್ಟ ಚಿತ್ರಗಳನ್ನು ಮತ್ತೆ ತೆಗೆಯಿರಿ',
      hi: 'तस्वीर अस्पष्ट है — स्पष्ट फ़ोटो दोबारा लें',
      en: 'Photo Too Unclear to Review — Please Retake',
    },
    observations: [
      {
        kn: 'ಚಿತ್ರವು ಮಸುಕಾಗಿದ್ದು (out of focus) ಮತ್ತು ಹಿಂದಿನ ಬೆಳಕಿನ ಪ್ರಖರತೆಯಿಂದ ಎಲೆ ಮೇಲಿನ ಚುಕ್ಕೆಗಳು ಅಥವಾ ಕೀಟಗಳನ್ನು ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ.',
        hi: 'तस्वीर धुंधली है और पीछे की तेज रोशनी के कारण पत्तियों के धब्बे या कीट स्पष्ट नहीं दिख रहे हैं।',
        en: 'Motion blur and harsh backlighting obscure leaf surfaces, making spots, edges, or insects unreadable.',
      },
      {
        kn: 'ಗಿಡದ ಮೇಲಿನ ಮತ್ತು ಕೆಳಗಿನ ಭಾಗಗಳ ವ್ಯತ್ಯಾಸ ಕಾಣಿಸುತ್ತಿಲ್ಲ.',
        hi: 'पौधे के ऊपरी और निचले हिस्से की स्थिति समझ में नहीं आ रही है।',
        en: 'Upper versus lower canopy pattern cannot be seen from this angle.',
      },
    ],
    possibleCause: {
      kn: 'ಕ್ಯಾಮೆರಾ ಫೋಕಸ್ ಕೊರತೆ, ಕೈ ಅಲುಗಾಟ ಅಥವಾ ನೇರ ಸೂರ್ಯನ ಬೆಳಕಿನ ಎದುರು ಫೋಟೋ ತೆಗೆದಿರುವುದು — ಇದರಿಂದ ಬೆಳೆ ಸಮಸ್ಯೆಯನ್ನು ಅಂದಾಜಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
      hi: 'कैमरा फोकस की कमी, हाथ हिलना या सीधी धूप के सामने फ़ोटो लेना — इस कारण फ़सल की समस्या का अनुमान नहीं लगाया जा सकता।',
      en: 'Camera blur, glare, or distance — not enough visual detail to suggest any crop cause.',
    },
    uncertainty: {
      kn: 'ಅತಿ ಹೆಚ್ಚಿನ ಅನಿಶ್ಚಿತತೆ: ಈ ಚಿತ್ರದ ಆಧಾರದ ಮೇಲೆ ಯಾವುದೇ ಕೃಷಿ ಸಲಹೆ ಅಥವಾ ಔಷಧಿ ಬಳಸಬಾರದು.',
      hi: 'अत्यधिक अनिश्चितता: इस अस्पष्ट तस्वीर के आधार पर कोई भी उपचार या छिड़काव न करें।',
      en: 'Very high uncertainty: do not act on or apply any treatment based on an unclear photo.',
    },
    nextStep: {
      kn: 'ದಯವಿಟ್ಟು ಎರಡು ಸ್ಪಷ್ಟ ಫೋಟೋಗಳನ್ನು ತೆಗೆಯಿರಿ: (1) ಬಾಧಿತ ಎಲೆ ಅಥವಾ ಕಾಯಿಯ ಸ್ಪಷ್ಟ ಹತ್ತಿರದ ಚಿತ್ರ (sharper close-up), ಮತ್ತು (2) ಇಡೀ ಗಿಡದ ಸಂಪೂರ್ಣ ನೋಟ (whole-plant view).',
      hi: 'कृपया दो स्पष्ट तस्वीरें लें: (1) प्रभावित पत्ती या फल का तीखा क्लोज़-अप (sharper close-up), और (2) पूरे पौधे का दृश्य (whole-plant view)।',
      en: 'Please retake two clear photos in shaded daylight: (1) a sharper close-up of the affected leaf or stem, and (2) a whole-plant view showing upper and lower foliage.',
    },
    photoRetakeTips: [
      {
        kn: 'ಸ್ಪಷ್ಟ ಹತ್ತಿರದ ಚಿತ್ರ (Sharper close-up): ಎಲೆಯಿಂದ ಸುಮಾರು 15–20 ಸೆಂ.ಮೀ ದೂರದಲ್ಲಿ ಫೋನ್ ಸ್ಥಿರವಾಗಿ ಹಿಡಿದು, ಚುಕ್ಕೆಯ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ ಫೋಕಸ್ ಮಾಡಿ.',
        hi: 'तीखा क्लोज़-अप (Sharper close-up): पत्ती से 15–20 सेमी दूर फ़ोन स्थिर रखें और धब्बे पर टैप करके फोकस करें।',
        en: 'Sharper close-up: Hold steady 15–20 cm from one affected leaf, tap to focus on the lesion, and avoid direct glare.',
      },
      {
        kn: 'ಇಡೀ ಗಿಡದ ನೋಟ (Whole-plant view): 1–1.5 ಮೀಟರ್ ಹಿಂದಕ್ಕೆ ಸರಿದು ಬೇರು ಭಾಗದಿಂದ ತುದಿಯವರೆಗೆ ಇಡೀ ಗಿಡ ಮತ್ತು ಪಕ್ಕದ ಸಾಲನ್ನು ತೆಗೆಯಿರಿ.',
        hi: 'पूरे पौधे का दृश्य (Whole-plant view): 1–1.5 मीटर पीछे हटकर जड़ से ऊपर तक पूरा पौधा और आसपास की कतार दिखाएं।',
        en: 'Whole-plant view: Step back 1–1.5 meters to show the entire plant from soil line to crown along with neighboring plants.',
      },
    ],
  },
  {
    id: 'case-non-crop',
    selectorLabel: {
      kn: 'ಬೆಳೆ ಅಲ್ಲದ ಚಿತ್ರ ಮಾದರಿ',
      hi: 'गैर-फ़सल छवि उदाहरण',
      en: 'Non-crop image case',
    },
    bundledImageSrc: '/images/demo-non-crop-object.jpg',
    bundledImageAlt: {
      kn: 'ಹೊಲದ ಅಂಗಳದಲ್ಲಿರುವ ಪ್ಲಾಸ್ಟಿಕ್ ಕ್ರೇಟ್‌ಗಳು ಮತ್ತು ನೀರಿನ ಕ್ಯಾನ್ — ಯಾವುದೇ ಬೆಳೆ ಎಲೆಗಳಿಲ್ಲ',
      hi: 'खेत के आंगन में रखे प्लास्टिक क्रेट और पानी का डिब्बा — कोई फ़सल या पौधा नहीं',
      en: 'Bundled sample photo of blue harvest crates and a metal watering can on a courtyard with no crop plants',
    },
    defaultConfirmedCrop: 'crop-other',
    statusTone: 'invalid',
    title: {
      kn: 'ಚಿತ್ರದಲ್ಲಿ ಬೆಳೆ ಅಥವಾ ಗಿಡ ಕಂಡುಬಂದಿಲ್ಲ',
      hi: 'तस्वीर में कोई फ़सल या पौधा नहीं दिखा',
      en: 'No Crop Plant Detected in Image',
    },
    observations: [
      {
        kn: 'ಈ ಚಿತ್ರದಲ್ಲಿ ಪ್ಲಾಸ್ಟಿಕ್ ಕ್ರೇಟ್‌ಗಳು, ಉಪಕರಣಗಳು ಅಥವಾ ಅಂಗಳದ ವಸ್ತುಗಳು ಕಾಣಿಸುತ್ತಿವೆ; ಯಾವುದೇ ಜೀವಂತ ಬೆಳೆ ಎಲೆ, ಕಾಂಡ ಅಥವಾ ತೆನೆ ಇಲ್ಲ.',
        hi: 'तस्वीर में क्रेट, औज़ार या आंगन की वस्तुएं दिखाई दे रही हैं; कोई जीवित फ़सल पत्ती, तना या बाली नहीं है।',
        en: 'The image shows farm crates, tools, or background surfaces rather than a living crop leaf, stem, fruit, or earhead.',
      },
    ],
    possibleCause: {
      kn: 'ಬೆಳೆ ಅಲ್ಲದ ವಸ್ತುವಿನ ಫೋಟೋ ಆಕಸ್ಮಿಕವಾಗಿ ಆಯ್ಕೆಯಾಗಿದೆ.',
      hi: 'गैर-फ़सल वस्तु की तस्वीर गलती से चुनी गई है।',
      en: 'A non-crop object or farm tool photo was selected instead of a crop plant.',
    },
    uncertainty: {
      kn: 'ಅನ್ವಯಿಸುವುದಿಲ್ಲ: ಚಿತ್ರದಲ್ಲಿ ಬೆಳೆ ಇಲ್ಲದಿರುವುದರಿಂದ ಯಾವುದೇ ಬೆಳೆ ಆರೋಗ್ಯ ತಪಾಸಣೆ ಸಾಧ್ಯವಿಲ್ಲ.',
      hi: 'लागू नहीं: तस्वीर में फ़सल न होने के कारण कोई फ़सल स्वास्थ्य मूल्यांकन नहीं किया जा सकता।',
      en: 'Not applicable: crop health assessment cannot be run on a non-crop image.',
    },
    nextStep: {
      kn: 'ದಯವಿಟ್ಟು ಟೊಮೇಟೊ ಅಥವಾ ರಾಗಿ ಗಿಡದ ಎಲೆ, ಕಾಂಡ ಅಥವಾ ತೆನೆಯ ಫೋಟೋವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಮೇಲಿನ ಮಾದರಿ ಬೆಳೆ ಚಿತ್ರಗಳಲ್ಲಿ ಒಂದನ್ನು ಪ್ರಯತ್ನಿಸಿ.',
      hi: 'कृपया टमाटर या रागी के पौधे की पत्ती, तने या बाली की तस्वीर चुनें, या ऊपर दिए गए नमूना फ़सल उदाहरणों में से कोई चुनें।',
      en: 'Choose a photo showing tomato or ragi leaves, stems, fruits, or earheads, or pick one of the bundled crop examples above.',
    },
  },
];

export function getCropDoctorDemoCase(id: CropDoctorDemoCaseId): CropDoctorDemoCase {
  return CROP_DOCTOR_DEMO_CASES.find((c) => c.id === id) ?? CROP_DOCTOR_DEMO_CASES[0];
}
