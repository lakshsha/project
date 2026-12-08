export type Language = 'kn' | 'hi' | 'en';

export interface LocalizedText {
  kn: string;
  hi: string;
  en: string;
}

export type FarmId = 'farm-kolar-lakshmi-tomato' | 'farm-mandya-ravi-ragi';

export type CropId = 'crop-tomato' | 'crop-ragi';

export type DistrictId = 'district-kolar' | 'district-mandya';

export type SeasonId = 'kharif' | 'rabi' | 'summer';

export type IrrigationMethodId =
  | 'irr-drip'
  | 'irr-rainfed-supplemental'
  | 'irr-furrow'
  | 'irr-sprinkler';

export type UnitId = 'unit-quintal' | 'unit-crate-15kg' | 'unit-bag-50kg';

export type SoilMetricId = 'ph' | 'ec' | 'oc' | 'n' | 'p' | 'k' | 'ca' | 'zn';

export type EditableSoilMetricId = 'ph' | 'oc' | 'n' | 'p' | 'k' | 'ca' | 'zn';

export type NutrientLevel = 'low' | 'marginal' | 'medium' | 'optimal' | 'high';

export type RiskLevel = 'low' | 'moderate' | 'high';

export type ScoutingStatus = 'action-needed' | 'monitoring' | 'checked';

export interface CropStageOption {
  id: string;
  label: LocalizedText;
}

export interface IrrigationMethodOption {
  id: IrrigationMethodId;
  label: LocalizedText;
  shortLabel: LocalizedText;
}

export interface SoilMetric {
  id: SoilMetricId;
  label: LocalizedText;
  value: string;
  numericValue: number;
  unit: LocalizedText;
  level: NutrientLevel;
  optimalRange: LocalizedText;
  note: LocalizedText;
  editable?: boolean;
}

export interface SoilReport {
  id: string;
  labName: LocalizedText;
  reportDate: string; // YYYY-MM-DD in IST
  sampleDepth: LocalizedText;
  soilType: LocalizedText;
  ph: number;
  ecDsM: number;
  organicCarbonPct: number;
  summary: LocalizedText;
  metrics: SoilMetric[];
}

export interface FertilizerTask {
  id: string;
  title: LocalizedText;
  productName: LocalizedText;
  dosePerAcre: LocalizedText;
  totalDoseForFarm: LocalizedText;
  applicationMethod: LocalizedText;
  dueDate: string; // YYYY-MM-DD in IST
  reason: LocalizedText;
  soilMetricRef: LocalizedText;
  isPrimaryNext: boolean;
}

export interface IrrigationPlan {
  methodTitle: LocalizedText;
  methodShort: LocalizedText;
  waterSource: LocalizedText;
  waterSourceDetail: LocalizedText;
  fieldConditionHeadline: LocalizedText;
  fieldConditionDetail: LocalizedText;
  moistureReading: LocalizedText;
  lastRainDate: string; // YYYY-MM-DD in IST
  lastIrrigatedDate: string; // YYYY-MM-DD in IST
  nextAction: LocalizedText;
  scheduleSteps: LocalizedText[];
}

export interface MandiPriceRecord {
  id: string;
  marketId: string;
  market: LocalizedText;
  district: LocalizedText;
  cropId: CropId;
  crop: LocalizedText;
  varietyId: string;
  variety: LocalizedText;
  date: string; // YYYY-MM-DD in IST
  unitId: UnitId;
  unit: LocalizedText;
  unitShort: LocalizedText;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  arrivalsTonnes: number;
}

export interface BuyerQuoteRecord {
  id: string;
  name: LocalizedText;
  businessName: LocalizedText;
  role: LocalizedText;
  roleType: 'buyer' | 'middleman';
  marketServedId: string;
  marketServed: LocalizedText;
  cropsPurchasedIds: CropId[];
  cropsPurchased: LocalizedText[];
  maskedPhone: string;
  sampleContactLabel: LocalizedText;
  quote: {
    cropId: CropId;
    crop: LocalizedText;
    variety: LocalizedText;
    price: number;
    unitId: UnitId;
    unit: LocalizedText;
    unitShort: LocalizedText;
    date: string; // YYYY-MM-DD in IST
    note: LocalizedText;
  };
}

export interface CropGuideStage {
  stageId: string;
  name: LocalizedText;
  dayRange: LocalizedText;
  focus: LocalizedText;
}

export interface SeedRateReference {
  id: string;
  cropId: CropId;
  ratePerAcre: number;
  unit: LocalizedText;
  methodNote: LocalizedText;
  isIllustrative: true;
  sourceLabel: LocalizedText;
  reviewStatus: LocalizedText;
}

export interface CropGuideRecord {
  id: string;
  districtId: DistrictId;
  district: LocalizedText;
  seasonId: SeasonId;
  season: LocalizedText;
  cropId: CropId;
  cropName: LocalizedText;
  recommendedVarieties: LocalizedText;
  sowingWindow: LocalizedText;
  growthStages: CropGuideStage[];
  waterNeeds: LocalizedText;
  harvestWindow: LocalizedText;
  isIllustrative: true;
  sourceLabel: LocalizedText;
  reviewStatus: LocalizedText;
  seedRateRef: SeedRateReference;
}

export interface MandiPricePoint {
  date: string; // YYYY-MM-DD in IST
  modalPrice: number;
  minPrice: number;
  maxPrice: number;
  arrivalsTonnes: number;
}

export interface NearbyMandiRate {
  id: string;
  mandiName: LocalizedText;
  district: LocalizedText;
  distanceKm: number;
  date: string; // YYYY-MM-DD in IST
  modalPrice: number;
  minPrice: number;
  maxPrice: number;
  unit: LocalizedText;
  trendNote: LocalizedText;
}

export interface MarketSnapshot {
  primaryMandi: LocalizedText;
  district: LocalizedText;
  commodity: LocalizedText;
  grade: LocalizedText;
  unit: LocalizedText;
  unitShort: LocalizedText;
  secondaryUnitNote: LocalizedText;
  latestDate: string; // YYYY-MM-DD in IST
  modalPrice: number;
  minPrice: number;
  maxPrice: number;
  previousModalPrice: number;
  arrivalsTonnes: number;
  advisoryNote: LocalizedText;
  defaultTargetPrice: number;
  defaultPlannedQuintals: number;
  history: MandiPricePoint[];
  nearbyMandis: NearbyMandiRate[];
}

export interface CropDoctorIssue {
  id: string;
  title: LocalizedText;
  localName: LocalizedText;
  category: 'disease' | 'nutrient' | 'pest';
  riskLevel: RiskLevel;
  defaultStatus: ScoutingStatus;
  observedDate: string; // YYYY-MM-DD in IST
  imageSrc?: string;
  imageAlt?: LocalizedText;
  summary: LocalizedText;
  symptoms: { id: string; text: LocalizedText }[];
  immediateActions: LocalizedText[];
  preventiveTip: LocalizedText;
  linkedCondition: LocalizedText;
}

export interface FarmProfile {
  id: FarmId;
  cropId: CropId;
  districtId: DistrictId;
  primaryMarketId: string;
  primaryVarietyId: string;
  primaryUnitId: UnitId;
  defaultIrrigationMethodId: IrrigationMethodId;
  farmerName: LocalizedText;
  shortSwitchLabel: LocalizedText;
  district: LocalizedText;
  taluk: LocalizedText;
  village: LocalizedText;
  areaAcres: number;
  cropName: LocalizedText;
  variety: LocalizedText;
  sowingDate: string; // YYYY-MM-DD in IST
  sowingActionLabel: LocalizedText;
  defaultCropStageId: string;
  cropStageOptions: CropStageOption[];
  heroImageSrc: string;
  heroImageAlt: LocalizedText;
  waterSourceSummary: LocalizedText;
  soilReport: SoilReport;
  fertilizerTasks: FertilizerTask[];
  irrigation: IrrigationPlan;
  market: MarketSnapshot;
  cropDoctorIssues: CropDoctorIssue[];
}

export interface IrrigationLogEntry {
  id: string;
  date: string; // YYYY-MM-DD in IST
  durationOrDepth: string;
  note: string;
}

export interface FieldObservation {
  id: string;
  date: string; // YYYY-MM-DD in IST
  note: string;
  severity: RiskLevel;
}

export type SoilInputOverrides = Partial<Record<EditableSoilMetricId, number | null>>;

export interface FarmUserEdits {
  cropStageIdOverride?: string | null;
  sowingDateOverride?: string | null;
  areaAcresOverride?: number | null;
  irrigationMethodIdOverride?: IrrigationMethodId | null;
  soilInputOverrides?: SoilInputOverrides;
  farmerNote?: string;
  completedTaskIds: string[];
  customFertilizerNote?: string;
  fieldConditionOverride?: string;
  irrigationLog: IrrigationLogEntry[];
  targetPriceOverride?: number;
  plannedSaleQuintals?: number;
  marketNote?: string;
  issueStatusOverrides: Record<string, ScoutingStatus>;
  checkedSymptomsByIssue: Record<string, string[]>;
  customObservations: FieldObservation[];
}

export type SensorMeasurementType = 'soil-moisture' | 'tank-level';

export type SensorFreshness = 'fresh' | 'stale' | 'unavailable';

export interface WeatherReport {
  id: string;
  farmId: FarmId;
  reportDate: string; // YYYY-MM-DD in IST
  observedTimeIso: string; // ISO timestamp in IST
  location: LocalizedText;
  tempMinC: number;
  tempMaxC: number;
  currentTempC: number;
  humidityPct: number;
  expectedRainfallMm: number;
  rainfallWindow: LocalizedText;
  conditionSummary: LocalizedText;
}

export interface SensorReading {
  farmId: FarmId;
  sensorId: string;
  label: LocalizedText;
  timestamp: string | null; // ISO timestamp in IST, null when unavailable
  value: number | null; // 0 is a valid reading; null means unavailable
  measurementType: SensorMeasurementType;
  unit: LocalizedText;
  isPrimary?: boolean;
  staleCheckFieldCondition?: LocalizedText;
  unavailableNote?: LocalizedText;
}

export interface IrrigationRuleAdvice {
  shortAction: LocalizedText;
  reason: LocalizedText;
  staleCheckWarning: LocalizedText | null;
  hasStaleInput: boolean;
  hasUnavailableInput: boolean;
  primaryMoistureReading: SensorReading | null;
  primaryTankReading: SensorReading | null;
}

export type CropDoctorDemoCaseId =
  | 'case-tomato-leaf-spot'
  | 'case-ragi-healthy'
  | 'case-unclear-photo'
  | 'case-non-crop';

export type ConfirmedCropOption = 'crop-tomato' | 'crop-ragi' | 'crop-other';

export interface CropDoctorDemoCase {
  id: CropDoctorDemoCaseId;
  selectorLabel: LocalizedText;
  bundledImageSrc: string;
  bundledImageAlt: LocalizedText;
  defaultConfirmedCrop: ConfirmedCropOption;
  statusTone: 'attention' | 'healthy' | 'retake' | 'invalid';
  title: LocalizedText;
  observations: LocalizedText[];
  possibleCause: LocalizedText;
  uncertainty: LocalizedText;
  nextStep: LocalizedText;
  managementGuidance?: LocalizedText[];
  photoRetakeTips?: LocalizedText[];
  showNutritionLink?: boolean;
}

export interface PersistedDemoState {
  version: 3;
  activeFarmId: FarmId;
  language: Language;
  editsByFarm: Record<FarmId, FarmUserEdits>;
}
