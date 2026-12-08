import { getSensorFreshness } from './clock';
import { FARM_IDS } from './farms';
import type {
  FarmId,
  FarmProfile,
  IrrigationMethodId,
  IrrigationRuleAdvice,
  LocalizedText,
  SensorReading,
  WeatherReport,
} from './types';

export const WEATHER_REPORTS_BY_FARM: Record<FarmId, WeatherReport> = {
  [FARM_IDS.LAKSHMI]: {
    id: 'weather-kolar-2026-12-04',
    farmId: FARM_IDS.LAKSHMI,
    reportDate: '2026-12-04',
    observedTimeIso: '2026-12-04T09:00:00+05:30',
    location: {
      kn: 'ವೆಂಗಲ್, ಕೋಲಾರ ತಾಲ್ಲೂಕು, ಕೋಲಾರ',
      hi: 'वेंगल, कोलार तालुका, कोलार',
      en: 'Vemgal, Kolar Taluk, Kolar',
    },
    tempMinC: 15,
    tempMaxC: 27,
    currentTempC: 23,
    humidityPct: 58,
    expectedRainfallMm: 0,
    rainfallWindow: {
      kn: 'ಮುಂದಿನ 48 ಗಂಟೆಗಳು',
      hi: 'अगले 48 घंटे',
      en: 'Next 48 hrs',
    },
    conditionSummary: {
      kn: 'ಸ್ಪಷ್ಟ ಬೆಳಗಿನ ಹವಾಮಾನ ಮತ್ತು ಲಘು ಈಶಾನ್ಯ ಗಾಳಿ; ಮಳೆಯ ನಿರೀಕ್ಷೆಯಿಲ್ಲ',
      hi: 'साफ़ सुबह और हल्की उत्तर-पूर्वी हवा; अगले 2 दिन बारिश की संभावना नहीं',
      en: 'Clear morning with light NE breeze; dry weather continuing with no rain expected',
    },
  },
  [FARM_IDS.RAVI]: {
    id: 'weather-mandya-2026-12-04',
    farmId: FARM_IDS.RAVI,
    reportDate: '2026-12-04',
    observedTimeIso: '2026-12-04T09:00:00+05:30',
    location: {
      kn: 'ಕೊತ್ತತ್ತಿ, ಮಂಡ್ಯ ತಾಲ್ಲೂಕು, ಮಂಡ್ಯ',
      hi: 'कोत्तत्ती, मांड्या तालुका, मांड्या',
      en: 'Kothathi, Mandya Taluk, Mandya',
    },
    tempMinC: 17,
    tempMaxC: 29,
    currentTempC: 25,
    humidityPct: 52,
    expectedRainfallMm: 0,
    rainfallWindow: {
      kn: 'ಮುಂದಿನ 72 ಗಂಟೆಗಳು',
      hi: 'अगले 72 घंटे',
      en: 'Next 72 hrs',
    },
    conditionSummary: {
      kn: 'ಒಣ ಮತ್ತು ಬೆಚ್ಚಗಿನ ಮಧ್ಯಾಹ್ನ; ಮುಂದಿನ 3 ದಿನಗಳಲ್ಲಿ ಮಳೆಯ ಸೂಚನೆಯಿಲ್ಲ',
      hi: 'शुष्क और गर्म दोपहर; अगले 3 दिनों तक बारिश का कोई पूर्वानुमान नहीं',
      en: 'Warm dry afternoon; no rainfall expected over the next 3 days',
    },
  },
};

export const SENSOR_READINGS: readonly SensorReading[] = [
  // Lakshmi (Kolar Drip-Irrigated Tomato): Fresh soil moisture + Fresh 0% tank full + Stale south-block probe
  {
    farmId: FARM_IDS.LAKSHMI,
    sensorId: 'sensor-kolar-soil-01',
    label: {
      kn: 'ಬ್ಲಾಕ್ A ಬೇರು ವಲಯ ಮಣ್ಣಿನ ತೇವಾಂಶ',
      hi: 'ब्लॉक A जड़ क्षेत्र मिट्टी की नमी',
      en: 'Block A Root-Zone Soil Moisture',
    },
    timestamp: '2026-12-04T08:45:00+05:30',
    value: 52,
    measurementType: 'soil-moisture',
    unit: { kn: '%', hi: '%', en: '%' },
    isPrimary: true,
  },
  {
    farmId: FARM_IDS.LAKSHMI,
    sensorId: 'sensor-kolar-tank-01',
    label: {
      kn: 'ಹನಿ ನೀರಾವರಿ ಸಂಗ್ರಹ ತೊಟ್ಟಿ ಮಟ್ಟ',
      hi: 'ड्रिप होल्डिंग टैंक जल स्तर',
      en: 'Drip Holding Tank Level',
    },
    timestamp: '2026-12-04T09:00:00+05:30',
    value: 0, // Valid 0% full reading — MUST display as 0% full, never missing
    measurementType: 'tank-level',
    unit: { kn: '% ತುಂಬಿದೆ', hi: '% भरा', en: '% full' },
    isPrimary: true,
  },
  {
    farmId: FARM_IDS.LAKSHMI,
    sensorId: 'sensor-kolar-soil-02',
    label: {
      kn: 'ಬ್ಲಾಕ್ B ದಕ್ಷಿಣ ಇಳಿಜಾರು ಮಣ್ಣಿನ ತೇವಾಂಶ',
      hi: 'ब्लॉक B दक्षिणी ढलान मिट्टी की नमी',
      en: 'Block B South-Slope Soil Moisture',
    },
    timestamp: '2026-12-02T18:15:00+05:30', // Stale (~39 hrs old relative to 4 Dec 2026 09:30 IST)
    value: 48,
    measurementType: 'soil-moisture',
    unit: { kn: '%', hi: '%', en: '%' },
    isPrimary: false,
    staleCheckFieldCondition: {
      kn: 'ಬ್ಲಾಕ್ B ವಾಲ್ವ್ ತೆರೆಯುವ ಮೊದಲು ದಕ್ಷಿಣ ಇಳಿಜಾರಿನ ಮಡಿಗಳಲ್ಲಿ 10 ಸೆಂ.ಮೀ ಆಳದ ಮಣ್ಣಿನ ತೇವಾಂಶ ಮತ್ತು ಹನಿ ಡ್ರಿಪ್ಪರ್ ಒತ್ತಡವನ್ನು ಕೈಯಿಂದ ಪರೀಕ್ಷಿಸಿ.',
      hi: 'ब्लॉक B का वाल्व खोलने से पहले दक्षिणी ढलान की मेड़ों में 10 सेमी गहराई पर मिट्टी की नमी और ड्रिपर दबाव हाथ से जांच लें।',
      en: 'Before opening Block B valve, hand-check soil moisture at 10 cm depth on the south-slope beds and inspect drip emitter wetness.',
    },
  },

  // Ravi (Mandya Rainfed + Supplemental Ragi): Stale soil moisture + Unavailable tank sensor
  {
    farmId: FARM_IDS.RAVI,
    sensorId: 'sensor-mandya-soil-01',
    label: {
      kn: 'ಪ್ಲಾಟ್ 2 ಬೇರು ವಲಯ ಮಣ್ಣಿನ ತೇವಾಂಶ',
      hi: 'प्लॉट 2 जड़ क्षेत्र मिट्टी की नमी',
      en: 'Plot 2 Root-Zone Soil Moisture',
    },
    timestamp: '2026-12-02T17:30:00+05:30', // Stale (~40 hrs old relative to 4 Dec 2026 09:30 IST)
    value: 38,
    measurementType: 'soil-moisture',
    unit: { kn: '%', hi: '%', en: '%' },
    isPrimary: true,
    staleCheckFieldCondition: {
      kn: 'ಪೂರಕ ನೀರಾವರಿ ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ಪ್ಲಾಟ್ 2 ರಲ್ಲಿ 10 ಸೆಂ.ಮೀ ಆಳದ ಮಣ್ಣನ್ನು ಕೈಯಲ್ಲಿ ಹಿಂಡಿ ತೇವಾಂಶ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ರಾಗಿ ಎಲೆ ಸುರುಳಿಯಾಗುವಿಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
      hi: 'पूरक सिंचाई शुरू करने से पहले प्लॉट 2 में 10 सेमी गहराई की मिट्टी हाथ से दबाकर नमी जांचें और दोपहर में रागी की पत्तियों के मुड़ने की जांच करें।',
      en: 'Before starting supplemental irrigation, squeeze soil from 10 cm depth in bunded Plot 2 and check ragi leaves for afternoon rolling.',
    },
  },
  {
    farmId: FARM_IDS.RAVI,
    sensorId: 'sensor-mandya-tank-01',
    label: {
      kn: 'ಹಂಚಿದ ಬಾವಿ / ಚೆಕ್-ಡ್ಯಾಮ್ ತೊಟ್ಟಿ ಮಟ್ಟ',
      hi: 'साझा कुआं / चेक-डैम टैंक स्तर',
      en: 'Shared Well / Storage Tank Level',
    },
    timestamp: null,
    value: null, // Explicitly unavailable (no sensor installed)
    measurementType: 'tank-level',
    unit: { kn: '% ತುಂಬಿದೆ', hi: '% भरा', en: '% full' },
    isPrimary: true,
    unavailableNote: {
      kn: 'ಹಂಚಿದ ತೆರೆದ ಬಾವಿ / ಗ್ರಾಮ ಚೆಕ್-ಡ್ಯಾಮ್‌ನಲ್ಲಿ ಡಿಜಿಟಲ್ ತೊಟ್ಟಿ ಸೆನ್ಸರ್ ಅಳವಡಿಸಿಲ್ಲ; ಪಂಪ್ ಹಾಕುವ ಮೊದಲು ನೀರಿನ ಮಟ್ಟವನ್ನು ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
      hi: 'साझा खुले कुएं / गांव के चेक-डैम पर डिजिटल टैंक सेंसर नहीं लगा है; पंप चलाने से पहले पानी का स्तर स्वयं देख लें।',
      en: 'No digital tank sensor installed on the shared open well / village check-dam; inspect available water depth manually before pumping.',
    },
  },
];

export function getWeatherReportForFarm(farmId: FarmId): WeatherReport {
  return WEATHER_REPORTS_BY_FARM[farmId];
}

export function getSensorReadingsForFarm(farmId: FarmId): SensorReading[] {
  return SENSOR_READINGS.filter((reading) => reading.farmId === farmId);
}

/**
 * Local deterministic irrigation rule engine combining:
 * 1) Active farm irrigation method (drip, rainfed+supplemental, furrow, sprinkler, or missing)
 * 2) Dated weather forecast (expected rainfall in mm)
 * 3) Soil moisture reading (%) & freshness (fresh / stale / unavailable)
 * 4) Water availability / tank level (% full, treating 0% explicitly as empty tank, and null as unavailable)
 */
export function evaluateIrrigationAdvice(
  farm: FarmProfile,
  effectiveIrrigationMethodId: IrrigationMethodId | null,
  weather: WeatherReport,
  sensors: readonly SensorReading[],
): IrrigationRuleAdvice {
  const primaryMoisture =
    sensors.find((s) => s.measurementType === 'soil-moisture' && s.isPrimary) ??
    sensors.find((s) => s.measurementType === 'soil-moisture') ??
    null;

  const primaryTank =
    sensors.find((s) => s.measurementType === 'tank-level' && s.isPrimary) ??
    sensors.find((s) => s.measurementType === 'tank-level') ??
    null;

  const moistureFreshness = primaryMoisture
    ? getSensorFreshness(primaryMoisture.value, primaryMoisture.timestamp)
    : 'unavailable';
  const tankFreshness = primaryTank
    ? getSensorFreshness(primaryTank.value, primaryTank.timestamp)
    : 'unavailable';

  const staleSensors = sensors.filter(
    (s) => getSensorFreshness(s.value, s.timestamp) === 'stale',
  );
  const unavailableSensors = sensors.filter(
    (s) => getSensorFreshness(s.value, s.timestamp) === 'unavailable',
  );

  const hasStaleInput = staleSensors.length > 0;
  const hasUnavailableInput = unavailableSensors.length > 0;

  // Build explicit field-condition verification prompt whenever any relevant sensor is stale
  const staleCheckWarning: LocalizedText | null =
    staleSensors.length > 0
      ? staleSensors[0].staleCheckFieldCondition ?? {
          kn: 'ಹಳೆಯ (Stale) ಸೆನ್ಸರ್ ರೀಡಿಂಗ್ ಇರುವುದರಿಂದ ನೀರು ಹರಿಸುವ ಮೊದಲು 10 ಸೆಂ.ಮೀ ಆಳದ ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಕೈಯಿಂದ ಪರಿಶೀಲಿಸಿ.',
          hi: 'सेंसर रीडिंग पुरानी (Stale) है — सिंचाई से पहले 10 सेमी गहराई की मिट्टी की नमी हाथ से जांच लें।',
          en: 'A sensor reading is stale — hand-check root-zone soil moisture at 10 cm depth before irrigating.',
        }
      : null;

  const rainExpected = weather.expectedRainfallMm >= 10;
  const moistureVal =
    primaryMoisture && primaryMoisture.value !== null && primaryMoisture.value !== undefined
      ? primaryMoisture.value
      : null;
  const tankVal =
    primaryTank && primaryTank.value !== null && primaryTank.value !== undefined
      ? primaryTank.value
      : null;

  // Missing irrigation method selected by farmer
  if (!effectiveIrrigationMethodId) {
    return {
      shortAction: {
        kn: 'ನೀರಾವರಿ ಶಿಫಾರಸಿಗಾಗಿ ಮೊದಲು ತೋಟದ ನೀರಾವರಿ ವಿಧಾನವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        hi: 'सिंचाई सलाह के लिए पहले खेत की सिंचाई विधि चुनें',
        en: 'Select an irrigation method first to compute a watering action',
      },
      reason: {
        kn: 'ನೀರಾವರಿ ವಿಧಾನ ನಮೂದಿಸಿಲ್ಲ; ಮಳೆ ಮುನ್ಸೂಚನೆ ಮತ್ತು ಸೆನ್ಸರ್ ದತ್ತಾಂಶವನ್ನು ವಿಧಾನದೊಂದಿಗೆ ಸೇರಿಸಿದ ನಂತರ ಕ್ರಮ ಸೂಚಿಸಲಾಗುತ್ತದೆ.',
        hi: 'सिंचाई विधि दर्ज नहीं है; मौसम और सेंसर डेटा को विधि के साथ जोड़ने के लिए कृपया विधि चुनें।',
        en: 'Irrigation method is blank. Choose drip, rainfed + supplemental, furrow, or sprinkler to combine it with forecast and sensor data.',
      },
      staleCheckWarning,
      hasStaleInput,
      hasUnavailableInput,
      primaryMoistureReading: primaryMoisture,
      primaryTankReading: primaryTank,
    };
  }

  // Case A: Meaningful rainfall expected (>= 10 mm)
  if (rainExpected) {
    return {
      shortAction: {
        kn: 'ಮಳೆ ನಿರೀಕ್ಷೆಯಿರುವುದರಿಂದ ಇಂದು ನೀರಾವರಿ ಮುಂದೂಡಿ',
        hi: 'बारिश के पूर्वानुमान के कारण आज सिंचाई टालें',
        en: 'Hold irrigation today and let expected rainfall wet the field',
      },
      reason: {
        kn: `${weather.expectedRainfallMm} ಮಿ.ಮೀ ಮಳೆ ನಿರೀಕ್ಷೆಯಿದೆ (${weather.rainfallWindow.kn}); ಅನಗತ್ಯ ನೀರು ಮತ್ತು ತೇವಾಂಶ ಹೆಚ್ಚಳ ತಡೆಯಲು ಕಾಯಿರಿ.`,
        hi: `${weather.rainfallWindow.hi} में ${weather.expectedRainfallMm} मिमी बारिश की संभावना है; अतिरिक्त नमी और जलभराव से बचने के लिए प्रतीक्षा करें।`,
        en: `${weather.expectedRainfallMm} mm rain is forecast (${weather.rainfallWindow.en}); waiting avoids waterlogging and saves pump power.`,
      },
      staleCheckWarning,
      hasStaleInput,
      hasUnavailableInput,
      primaryMoistureReading: primaryMoisture,
      primaryTankReading: primaryTank,
    };
  }

  // Case B: Drip Irrigation (Lakshmi's primary Kolar Tomato example)
  if (effectiveIrrigationMethodId === 'irr-drip') {
    if (tankFreshness !== 'unavailable' && tankVal === 0) {
      return {
        shortAction: {
          kn: 'ಮೊದಲು ಬೋರ್‌ವೆಲ್‌ನಿಂದ ಸಂಗ್ರಹ ತೊಟ್ಟಿ ತುಂಬಿಸಿ, ನಂತರ 45 ನಿಮಿಷ ಬೆಳಗಿನ ಹನಿ ನೀರಾವರಿ ನಡೆಸಿ',
          hi: 'पहले बोरवेल से होल्डिंग टैंक भरें, फिर सुबह 45 मिनट ड्रिप सिंचाई चलाएं',
          en: 'Refill the holding tank from the borewell first, then run 45 min morning drip',
        },
        reason: {
          kn: `ಹನಿ ನೀರಾವರಿ ತೊಟ್ಟಿ ಈಗ 0% ತುಂಬಿದೆ (ಖಾಲಿ), ಮುಂದಿನ 48 ಗಂಟೆಗಳಲ್ಲಿ 0 ಮಿ.ಮೀ ಮಳೆ ನಿರೀಕ್ಷೆ, ಮತ್ತು ಬ್ಲಾಕ್ A ಮಣ್ಣಿನ ತೇವಾಂಶ ${moistureVal ?? '—'}% ಇದೆ (ಕಾಯಿ ಕಟ್ಟುವ ಟೊಮೇಟೊಗೆ 60% ಕ್ಕಿಂತ ಕಡಿಮೆ).`,
          hi: `ड्रिप होल्डिंग टैंक अभी 0% भरा (खाली) है, अगले 48 घंटों में 0 मिमी बारिश का अनुमान है, और ब्लॉक A मिट्टी की नमी ${moistureVal ?? '—'}% है (फल बनने के लिए 60% लक्ष्य से कम)।`,
          en: `Holding tank reads 0% full (empty), 0 mm rain is expected (${weather.rainfallWindow.en}), and fresh Block A soil moisture is ${moistureVal ?? '—'}% — below the 60% fruiting tomato target.`,
        },
        staleCheckWarning,
        hasStaleInput,
        hasUnavailableInput,
        primaryMoistureReading: primaryMoisture,
        primaryTankReading: primaryTank,
      };
    }

    if (moistureVal !== null && moistureVal < 60) {
      return {
        shortAction: {
          kn: 'ಇಂದು ಬೆಳಿಗ್ಗೆ 45 ನಿಮಿಷ ಹನಿ ನೀರಾವರಿ ನಡೆಸಿ',
          hi: 'आज सुबह 45 मिनट ड्रिप सिंचाई चलाएं',
          en: 'Run 45 min morning inline drip cycle today',
        },
        reason: {
          kn: `ಮಳೆ ಮುನ್ಸೂಚನೆ 0 ಮಿ.ಮೀ ಇದ್ದು ಮಣ್ಣಿನ ತೇವಾಂಶ ${moistureVal}% ಗೆ ಇಳಿದಿದೆ; ಕಾಯಿ ಒಡೆಯುವುದನ್ನು ತಡೆಯಲು ಸಮನಾದ ತೇವಾಂಶ ಅಗತ್ಯ.`,
          hi: `बारिश का अनुमान 0 मिमी है और मिट्टी की नमी ${moistureVal}% पर है; फल फटने से बचाने के लिए नियमित ड्रिप नमी ज़रूरी है।`,
          en: `0 mm rain is forecast and soil moisture is ${moistureVal}%; uniform morning drip protects fruit sizing and prevents blossom-end rot.`,
        },
        staleCheckWarning,
        hasStaleInput,
        hasUnavailableInput,
        primaryMoistureReading: primaryMoisture,
        primaryTankReading: primaryTank,
      };
    }

    return {
      shortAction: {
        kn: 'ಇಂದು ಲಘು 20 ನಿಮಿಷದ ಹನಿ ಚಕ್ರ ಮಾತ್ರ ಸಾಕು',
        hi: 'आज केवल 20 मिनट का हल्का ड्रिप चक्र पर्याप्त है',
        en: 'Run a light 20 min drip maintenance pulse only',
      },
      reason: {
        kn: `ಮಣ್ಣಿನ ತೇವಾಂಶ (${moistureVal ?? '—'}%) ಸೂಕ್ತ ಮಟ್ಟದಲ್ಲಿದೆ; ಮಧ್ಯಾಹ್ನದ ಒಣ ಹವೆಯನ್ನು ಸಮತೋಲನಗೊಳಿಸಲು ಲಘು ನೀರು ಸಾಕು.`,
        hi: `मिट्टी की नमी (${moistureVal ?? '—'}%) पर्याप्त सीमा में है; शुष्क दोपहर के लिए हल्की नमी काफी है।`,
        en: `Soil moisture (${moistureVal ?? '—'}%) is already near target; a short pulse keeps beds even without excess humidity.`,
      },
      staleCheckWarning,
      hasStaleInput,
      hasUnavailableInput,
      primaryMoistureReading: primaryMoisture,
      primaryTankReading: primaryTank,
    };
  }

  // Case C: Rainfed with Supplemental Irrigation (Ravi's primary Mandya Ragi example)
  if (effectiveIrrigationMethodId === 'irr-rainfed-supplemental') {
    const tankUnavailable = tankFreshness === 'unavailable';
    const tankEmpty = !tankUnavailable && tankVal === 0;

    if (tankEmpty) {
      return {
        shortAction: {
          kn: 'ತೊಟ್ಟಿ 0% ತುಂಬಿರುವುದರಿಂದ ನೀರಿನ ಲಭ್ಯತೆ ಖಚಿತಪಡಿಸಿಕೊಂಡು ಮಾತ್ರ ಪೂರಕ ನೀರಾವರಿ ಯೋಜಿಸಿ',
          hi: 'टैंक 0% भरा होने के कारण पहले जल स्रोत भरने या साझा पंप की पुष्टि करके ही पूरक सिंचाई करें',
          en: 'Storage tank reads 0% full — arrange water refill or shared well slot before supplemental watering',
        },
        reason: {
          kn: `ಮುಂದಿನ 72 ಗಂಟೆಗಳಲ್ಲಿ 0 ಮಿ.ಮೀ ಮಳೆ ನಿರೀಕ್ಷೆಯಿದೆ ಮತ್ತು ತೊಟ್ಟಿ 0% ತುಂಬಿದೆ; ಪಂಪ್ ಚಾಲನೆಗೆ ನೀರು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.`,
          hi: `अगले 72 घंटों में 0 मिमी बारिश की संभावना है और टैंक 0% भरा है; सिंचाई के लिए पहले पानी उपलब्ध कराएं।`,
          en: `0 mm rain is expected (${weather.rainfallWindow.en}) and storage reads 0% full; confirm water availability before starting irrigation.`,
        },
        staleCheckWarning,
        hasStaleInput,
        hasUnavailableInput,
        primaryMoistureReading: primaryMoisture,
        primaryTankReading: primaryTank,
      };
    }

    if (moistureFreshness === 'stale' || tankUnavailable) {
      return {
        shortAction: {
          kn: 'ಹೊಲದ ತೇವಾಂಶ ಮತ್ತು ಹಂಚಿದ ಬಾವಿ ನೀರು ಪರಿಶೀಲಿಸಿದ ನಂತರ 35 ಮಿ.ಮೀ ಪೂರಕ ನೀರಾವರಿ ನೀಡಿ',
          hi: 'खेत की नमी और साझा कुएं का पानी जांचने के बाद 35 मिमी पूरक सिंचाई दें',
          en: 'Verify plot soil moisture and shared well water, then give one 35 mm supplemental irrigation',
        },
        reason: {
          kn: `ಮಳೆಯಾಶ್ರಿತ ${farm.cropName.kn} ಬೆಳೆಗೆ ಮುಂದಿನ 72 ಗಂಟೆಗಳಲ್ಲಿ 0 ಮಿ.ಮೀ ಮಳೆ ನಿರೀಕ್ಷೆಯಿದೆ. ಪ್ಲಾಟ್ 2 ತೇವಾಂಶ (${moistureVal ?? '—'}%) ಹಳೆಯ (Stale) ರೀಡಿಂಗ್ ಆಗಿದ್ದು, ತೊಟ್ಟಿ ಸೆನ್ಸರ್ ಲಭ್ಯವಿಲ್ಲ (Unavailable) — ಆದ್ದರಿಂದ ಪಂಪ್ ಹಾಕುವ ಮುನ್ನ ನೇರ ಪರಿಶೀಲನೆ ಅಗತ್ಯ.`,
          hi: `वर्षा आधारित ${farm.cropName.hi} के लिए अगले 72 घंटों में 0 मिमी बारिश का अनुमान है। प्लॉट 2 नमी (${moistureVal ?? '—'}%) की रीडिंग पुरानी (Stale) है और टैंक सेंसर उपलब्ध नहीं (Unavailable) है — इसलिए पंप से पहले खेत में जांच ज़रूरी है।`,
          en: `0 mm rain is forecast (${weather.rainfallWindow.en}) during grain filling, while Plot 2 soil moisture (${moistureVal ?? '—'}%) is stale and the tank sensor is unavailable — confirm field moisture and well water before pumping.`,
        },
        staleCheckWarning,
        hasStaleInput,
        hasUnavailableInput,
        primaryMoistureReading: primaryMoisture,
        primaryTankReading: primaryTank,
      };
    }

    return {
      shortAction: {
        kn: 'ಒಣ ಹವೆ ಮುಂದುವರಿದಿರುವುದರಿಂದ ಒಂದು 35 ಮಿ.ಮೀ ರಕ್ಷಣಾತ್ಮಕ ಪೂರಕ ನೀರಾವರಿ ನೀಡಿ',
        hi: 'शुष्क अंतराल को देखते हुए एक 35 मिमी रक्षक पूरक सिंचाई दें',
        en: 'Give one 35 mm protective supplemental irrigation during this dry spell',
      },
      reason: {
        kn: `ಮಳೆಯಾಶ್ರಿತ ಹೊಲದಲ್ಲಿ 0 ಮಿ.ಮೀ ಮಳೆ ನಿರೀಕ್ಷೆ ಮತ್ತು ಮಣ್ಣಿನ ತೇವಾಂಶ ${moistureVal ?? '—'}% ಇರುವುದರಿಂದ ಕಾಳು ತುಂಬಲು ಒಂದು ಪೂರಕ ನೀರು ಅಗತ್ಯ.`,
        hi: `0 मिमी बारिश के पूर्वानुमान और ${moistureVal ?? '—'}% मिट्टी की नमी के कारण दाना भरने हेतु एक पूरक सिंचाई उपयोगी है।`,
        en: `0 mm rainfall is forecast and soil moisture is ${moistureVal ?? '—'}%; one protective supplemental watering protects grain fill.`,
      },
      staleCheckWarning,
      hasStaleInput,
      hasUnavailableInput,
      primaryMoistureReading: primaryMoisture,
      primaryTankReading: primaryTank,
    };
  }

  // Case D: Furrow or Sprinkler (when farmer switches irrigation method on /farm)
  const isSprinkler = effectiveIrrigationMethodId === 'irr-sprinkler';
  if (tankFreshness !== 'unavailable' && tankVal === 0) {
    return {
      shortAction: isSprinkler
        ? {
            kn: 'ಮೊದಲು ತೊಟ್ಟಿ ತುಂಬಿಸಿ, ನಂತರ ಬೆಳಿಗ್ಗೆ 30 ನಿಮಿಷ ತುಂತುರು ನೀರಾವರಿ ನಡೆಸಿ',
            hi: 'पहले टैंक भरें, फिर सुबह 30 मिनट स्प्रिंकलर चलाएं',
            en: 'Refill the tank from 0% first, then run 30 min early-morning sprinkler',
          }
        : {
            kn: 'ಮೊದಲು ತೊಟ್ಟಿ ತುಂಬಿಸಿ, ನಂತರ ಲಘು ಸಾಲು ನೀರಾವರಿ ಹರಿಸಿ',
            hi: 'पहले टैंक भरें, फिर हल्की नाली / क्यारी सिंचाई दें',
            en: 'Refill the tank from 0% first, then run a light furrow irrigation',
          },
      reason: {
        kn: `ತೊಟ್ಟಿ ಮಟ್ಟ 0% ತುಂಬಿದೆ (ಖಾಲಿ) ಮತ್ತು 0 ಮಿ.ಮೀ ಮಳೆ ಮುನ್ಸೂಚನೆ ಇದೆ; ಮಣ್ಣಿನ ತೇವಾಂಶ ${moistureVal ?? '—'}% ಇರುವುದರಿಂದ ನೀರು ತುಂಬಿಸಿದ ತಕ್ಷಣ ನೀರಾವರಿ ನೀಡಿ.`,
        hi: `टैंक स्तर 0% भरा (खाली) है और 0 मिमी बारिश का अनुमान है; मिट्टी की नमी ${moistureVal ?? '—'}% होने से टैंक भरने के बाद सिंचाई करें।`,
        en: `Tank reads 0% full and 0 mm rain is forecast; with soil moisture at ${moistureVal ?? '—'}%, refill first and irrigate promptly.`,
      },
      staleCheckWarning,
      hasStaleInput,
      hasUnavailableInput,
      primaryMoistureReading: primaryMoisture,
      primaryTankReading: primaryTank,
    };
  }

  return {
    shortAction: isSprinkler
      ? {
          kn: 'ಬೆಳಿಗ್ಗೆ ತಂಪು ವೇಳೆಯಲ್ಲಿ 30 ನಿಮಿಷ ತುಂತುರು ನೀರಾವರಿ ನಡೆಸಿ (ಸಂಜೆ ಎಲೆ ಒದ್ದೆ ಮಾಡಬೇಡಿ)',
          hi: 'सुबह ठंडे समय में 30 मिनट स्प्रिंकलर चलाएं (शाम को पत्तियां गीली न करें)',
          en: 'Run 30 min early-morning sprinkler (avoid late-evening leaf wetness)',
        }
      : {
          kn: 'ಬೇರು ವಲಯ ತೇವವಾಗುವಂತೆ ಲಘು ಸಾಲು ನೀರಾವರಿ ನೀಡಿ, ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ',
          hi: 'जड़ क्षेत्र तक हल्की नाली सिंचाई दें और जलभराव से बचें',
          en: 'Run a light furrow irrigation to wet the root zone without standing water',
        },
    reason: {
      kn: `ಮುಂದಿನ ಅವಧಿಯಲ್ಲಿ 0 ಮಿ.ಮೀ ಮಳೆ ನಿರೀಕ್ಷೆ ಮತ್ತು ಮಣ್ಣಿನ ತೇವಾಂಶ ${moistureVal ?? '—'}% ಇದೆ.${tankFreshness === 'unavailable' ? ' ತೊಟ್ಟಿ ಸೆನ್ಸರ್ ಲಭ್ಯವಿಲ್ಲದ ಕಾರಣ ನೀರಿನ ಮೂಲವನ್ನು ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ.' : ''}`,
      hi: `आगामी अवधि में 0 मिमी बारिश का अनुमान है और मिट्टी की नमी ${moistureVal ?? '—'}% है।${tankFreshness === 'unavailable' ? ' टैंक सेंसर उपलब्ध न होने से जल स्रोत स्वयं जांचें।' : ''}`,
      en: `0 mm rain is expected (${weather.rainfallWindow.en}) with soil moisture at ${moistureVal ?? '—'}%.${tankFreshness === 'unavailable' ? ' Tank sensor is unavailable, so verify water availability manually.' : ''}`,
    },
    staleCheckWarning,
    hasStaleInput,
    hasUnavailableInput,
    primaryMoistureReading: primaryMoisture,
    primaryTankReading: primaryTank,
  };
}
