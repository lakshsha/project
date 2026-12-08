'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  CloudSun,
  Droplets,
  FlaskConical,
  Gauge,
  Plus,
  RotateCcw,
  Sprout,
  TestTube2,
  Trash2,
  Wheat,
} from 'lucide-react';
import { useFarmState } from '@/context/FarmStateContext';
import { ProfileLanguageBar } from '@/components/ProfileLanguageBar';
import {
  DEMO_DATE_ISO,
  DISTRICT_GUIDE_OPTIONS,
  IRRIGATION_METHOD_OPTIONS,
  LOCAL_CROP_GUIDES,
  SEASON_GUIDE_OPTIONS,
  UI_COPY,
  classifySoilValue,
  daysAgoFromDemoDate,
  evaluateFertilizerPlan,
  evaluateIrrigationAdvice,
  evaluateSeedPlan,
  formatDueCountdown,
  formatFreshnessLabel,
  formatIstDate,
  formatIstTimestamp,
  formatNumber,
  formatSensorAge,
  getIrrigationMethodOption,
  getNutrientLevelLabel,
  getSensorFreshness,
  getSensorFreshnessLabel,
  getSensorMeasurementTypeLabel,
  getSensorReadingsForFarm,
  getWeatherReportForFarm,
  pickText,
  resolveEffectiveFarmInputs,
  type DistrictId,
  type EditableSoilMetricId,
  type IrrigationMethodId,
  type NutrientLevel,
  type SeasonId,
  type SensorFreshness,
  type SoilInputOverrides,
} from '@/data/demo';

type ProfileErrorKey = 'invalidSowingDate' | 'invalidAcres' | null;
type SoilErrorKey = 'invalidSoilValue' | null;
type IrrigationLogErrorKey = 'emptyIrrigationDuration' | null;
type SeasonFilterValue = 'all' | SeasonId;

function nutrientTextColor(level: NutrientLevel): string {
  switch (level) {
    case 'optimal':
    case 'high':
      return 'text-[#166534]';
    case 'medium':
    case 'marginal':
      return 'text-[#9a4708]';
    case 'low':
      return 'text-[#b91c1c]';
  }
}

function sensorFreshnessTextColor(freshness: SensorFreshness): string {
  switch (freshness) {
    case 'fresh':
      return 'text-[#166534]';
    case 'stale':
      return 'text-[#9a4708]';
    case 'unavailable':
      return 'text-[#5c6b5f]';
  }
}

function buildSoilDraftStrings(
  farmSoil: Record<EditableSoilMetricId, number | null>,
): Record<EditableSoilMetricId, string> {
  return {
    ph: farmSoil.ph === null ? '' : String(farmSoil.ph),
    oc: farmSoil.oc === null ? '' : String(farmSoil.oc),
    n: farmSoil.n === null ? '' : String(farmSoil.n),
    p: farmSoil.p === null ? '' : String(farmSoil.p),
    k: farmSoil.k === null ? '' : String(farmSoil.k),
    ca: farmSoil.ca === null ? '' : String(farmSoil.ca),
    zn: farmSoil.zn === null ? '' : String(farmSoil.zn),
  };
}

function parseOptionalNumber(raw: string): number | null | 'invalid' {
  const trimmed = raw.trim();
  if (trimmed === '') return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num < 0) return 'invalid';
  return num;
}

export default function FarmPage() {
  const {
    activeFarm,
    activeEdits,
    language,
    isHydrated,
    resetVersion,
    hasActiveFarmEdits,
    updateActiveFarmEdits,
    toggleFertilizerTaskComplete,
    addIrrigationLog,
    removeIrrigationLog,
    resetActiveFarmEdits,
  } = useFarmState();

  const initialEffective = resolveEffectiveFarmInputs(activeFarm, activeEdits);

  // Editable farm profile inputs (drafts preserved on language change)
  const [stageIdValue, setStageIdValue] = useState<string>(initialEffective.cropStageId ?? '');
  const [sowingDateValue, setSowingDateValue] = useState<string>(initialEffective.sowingDate ?? '');
  const [acresValue, setAcresValue] = useState<string>(
    initialEffective.areaAcres === null ? '' : String(initialEffective.areaAcres),
  );
  const [irrigationMethodValue, setIrrigationMethodValue] = useState<string>(
    initialEffective.irrigationMethodId ?? '',
  );
  const [farmerNoteValue, setFarmerNoteValue] = useState<string>(activeEdits.farmerNote ?? '');
  const [profileSaved, setProfileSaved] = useState(false);
  const [profileError, setProfileError] = useState<ProfileErrorKey>(null);
  const [justRestored, setJustRestored] = useState(false);

  // Editable soil-test inputs
  const [soilDrafts, setSoilDrafts] = useState<Record<EditableSoilMetricId, string>>(() =>
    buildSoilDraftStrings(initialEffective.soil),
  );
  const [soilSaved, setSoilSaved] = useState(false);
  const [soilError, setSoilError] = useState<SoilErrorKey>(null);

  // Fertilizer stock note, field condition, irrigation log
  const [fertNoteValue, setFertNoteValue] = useState<string>(
    activeEdits.customFertilizerNote ?? '',
  );
  const [fertNoteSaved, setFertNoteSaved] = useState(false);

  const [fieldConditionValue, setFieldConditionValue] = useState<string>(
    activeEdits.fieldConditionOverride ?? '',
  );
  const [conditionSaved, setConditionSaved] = useState(false);

  const [logDuration, setLogDuration] = useState('');
  const [logNote, setLogNote] = useState('');
  const [logError, setLogError] = useState<IrrigationLogErrorKey>(null);

  // Local crop guides filters (district defaults to active farm's district; preserved across language switch)
  const [guideDistrict, setGuideDistrict] = useState<DistrictId>(activeFarm.districtId);
  const [guideSeason, setGuideSeason] = useState<SeasonFilterValue>('all');

  // Re-sync local inputs ONLY when switching farms, after mount hydration, or on explicit reset — NEVER on language change
  useEffect(() => {
    const resolved = resolveEffectiveFarmInputs(activeFarm, activeEdits);
    setStageIdValue(resolved.cropStageId ?? '');
    setSowingDateValue(resolved.sowingDate ?? '');
    setAcresValue(resolved.areaAcres === null ? '' : String(resolved.areaAcres));
    setIrrigationMethodValue(resolved.irrigationMethodId ?? '');
    setFarmerNoteValue(activeEdits.farmerNote ?? '');
    setSoilDrafts(buildSoilDraftStrings(resolved.soil));
    setFertNoteValue(activeEdits.customFertilizerNote ?? '');
    setFieldConditionValue(activeEdits.fieldConditionOverride ?? '');
    setGuideDistrict(activeFarm.districtId);
    setProfileSaved(false);
    setProfileError(null);
    setSoilSaved(false);
    setSoilError(null);
    setFertNoteSaved(false);
    setConditionSaved(false);
    setLogError(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeFarm.id, isHydrated, resetVersion]);

  // Live effective inputs computed from current form values so Seed & Fertilizer planners react immediately
  const liveInputs = useMemo(() => {
    const parsedArea = parseOptionalNumber(acresValue);
    const validArea =
      typeof parsedArea === 'number' && parsedArea >= 0.25 && parsedArea <= 50
        ? parsedArea
        : null;

    const parseSoilField = (key: EditableSoilMetricId): number | null => {
      const parsed = parseOptionalNumber(soilDrafts[key]);
      if (typeof parsed !== 'number') return null;
      if (key === 'ph' && (parsed < 3 || parsed > 10)) return null;
      return parsed;
    };

    return {
      areaAcres: validArea,
      sowingDate: sowingDateValue.trim() ? sowingDateValue.trim() : null,
      cropStageId: stageIdValue || null,
      irrigationMethodId: (irrigationMethodValue || null) as IrrigationMethodId | null,
      soil: {
        ph: parseSoilField('ph'),
        oc: parseSoilField('oc'),
        n: parseSoilField('n'),
        p: parseSoilField('p'),
        k: parseSoilField('k'),
        ca: parseSoilField('ca'),
        zn: parseSoilField('zn'),
      },
    };
  }, [acresValue, sowingDateValue, stageIdValue, irrigationMethodValue, soilDrafts]);

  const seedPlan = useMemo(
    () => evaluateSeedPlan(activeFarm, liveInputs.areaAcres),
    [activeFarm, liveInputs.areaAcres],
  );

  const fertPlan = useMemo(
    () => evaluateFertilizerPlan(activeFarm, liveInputs),
    [activeFarm, liveInputs],
  );

  const effectiveDaysAfterSowing = liveInputs.sowingDate
    ? Math.max(0, daysAgoFromDemoDate(liveInputs.sowingDate))
    : null;

  const activeIrrigationOption = getIrrigationMethodOption(liveInputs.irrigationMethodId);

  const weatherReport = useMemo(() => getWeatherReportForFarm(activeFarm.id), [activeFarm.id]);
  const sensorReadings = useMemo(() => getSensorReadingsForFarm(activeFarm.id), [activeFarm.id]);
  const irrigationAdvice = useMemo(
    () =>
      evaluateIrrigationAdvice(
        activeFarm,
        liveInputs.irrigationMethodId,
        weatherReport,
        sensorReadings,
      ),
    [activeFarm, liveInputs.irrigationMethodId, weatherReport, sensorReadings],
  );

  const filteredCropGuides = useMemo(() => {
    return LOCAL_CROP_GUIDES.filter((guide) => {
      if (guide.districtId !== guideDistrict) return false;
      if (guideSeason !== 'all' && guide.seasonId !== guideSeason) return false;
      return true;
    });
  }, [guideDistrict, guideSeason]);

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setJustRestored(false);

    const trimmedDate = sowingDateValue.trim();
    if (trimmedDate !== '') {
      const validDateFormat = /^\d{4}-\d{2}-\d{2}$/.test(trimmedDate);
      if (!validDateFormat || trimmedDate > DEMO_DATE_ISO) {
        setProfileError('invalidSowingDate');
        setProfileSaved(false);
        return;
      }
    }

    const parsedArea = parseOptionalNumber(acresValue);
    if (
      parsedArea === 'invalid' ||
      (typeof parsedArea === 'number' && (parsedArea < 0.25 || parsedArea > 50))
    ) {
      setProfileError('invalidAcres');
      setProfileSaved(false);
      return;
    }

    setProfileError(null);
    updateActiveFarmEdits((prev) => ({
      ...prev,
      cropStageIdOverride: stageIdValue === '' ? null : stageIdValue,
      sowingDateOverride: trimmedDate === '' ? null : trimmedDate,
      areaAcresOverride: parsedArea === null ? null : Number(parsedArea.toFixed(2)),
      irrigationMethodIdOverride:
        irrigationMethodValue === '' ? null : (irrigationMethodValue as IrrigationMethodId),
      farmerNote: farmerNoteValue.trim(),
    }));
    setProfileSaved(true);
  }

  function handleSaveSoilInputs(e: React.FormEvent) {
    e.preventDefault();
    setJustRestored(false);

    const editableMetrics = activeFarm.soilReport.metrics.filter(
      (m) => m.editable && m.id !== 'ec',
    );
    const nextOverrides: SoilInputOverrides = {};

    for (const metric of editableMetrics) {
      const key = metric.id as EditableSoilMetricId;
      const parsed = parseOptionalNumber(soilDrafts[key]);
      if (parsed === 'invalid') {
        setSoilError('invalidSoilValue');
        setSoilSaved(false);
        return;
      }
      if (key === 'ph' && typeof parsed === 'number' && (parsed < 3 || parsed > 10)) {
        setSoilError('invalidSoilValue');
        setSoilSaved(false);
        return;
      }
      nextOverrides[key] = parsed === null ? null : Number(parsed.toFixed(2));
    }

    setSoilError(null);
    updateActiveFarmEdits((prev) => ({
      ...prev,
      soilInputOverrides: {
        ...prev.soilInputOverrides,
        ...nextOverrides,
      },
    }));
    setSoilSaved(true);
  }

  function handleRestoreFarmerDefaults() {
    resetActiveFarmEdits();
    setJustRestored(true);
  }

  function handleSaveFertNote(e: React.FormEvent) {
    e.preventDefault();
    updateActiveFarmEdits((prev) => ({
      ...prev,
      customFertilizerNote: fertNoteValue.trim(),
    }));
    setFertNoteSaved(true);
  }

  function handleSaveFieldCondition(e: React.FormEvent) {
    e.preventDefault();
    updateActiveFarmEdits((prev) => ({
      ...prev,
      fieldConditionOverride: fieldConditionValue.trim(),
    }));
    setConditionSaved(true);
  }

  function handleAddIrrigationLog(e: React.FormEvent) {
    e.preventDefault();
    if (!logDuration.trim()) {
      setLogError('emptyIrrigationDuration');
      return;
    }
    setLogError(null);
    addIrrigationLog({
      date: DEMO_DATE_ISO,
      durationOrDepth: logDuration.trim(),
      note: logNote.trim(),
    });
    setLogDuration('');
    setLogNote('');
  }

  const displayedFieldCondition =
    activeEdits.fieldConditionOverride?.trim() ||
    pickText(activeFarm.irrigation.fieldConditionHeadline, language);

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#162019]">
          {pickText(UI_COPY.farm.pageTitle, language)}
        </h1>
        <p className="text-[15px] text-[#425045] max-w-2xl">
          {pickText(UI_COPY.farm.pageSubtitle, language)}
        </p>
      </div>

      <ProfileLanguageBar compact />

      {/* In-page Section Jump Links (large tap targets, single-line) */}
      <nav
        aria-label={pickText(UI_COPY.farm.sectionsNavAria, language)}
        className="flex flex-wrap gap-2"
      >
        {[
          { href: '#farm-profile', label: UI_COPY.farm.profileSectionTitle },
          { href: '#seed-plan', label: UI_COPY.farm.seedPlannerTitle },
          { href: '#fertilizer-plan', label: UI_COPY.farm.fertilizerSectionTitle },
          { href: '#soil-report', label: UI_COPY.farm.soilSectionTitle },
          { href: '#weather-sensors', label: UI_COPY.farm.weatherSectionTitle },
          { href: '#irrigation-schedule', label: UI_COPY.farm.irrigationSectionTitle },
          { href: '#crop-guides', label: UI_COPY.farm.guidesSectionTitle },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="min-h-[44px] px-4 py-2 rounded-lg bg-white border border-[#dce2d8] hover:border-[#1b5e3b] text-sm font-semibold text-[#162019] inline-flex items-center whitespace-nowrap transition-colors"
          >
            {pickText(item.label, language)}
          </a>
        ))}
      </nav>

      {/* Section 1: Editable Farm Profile (Area, Sowing Date, Crop Stage, Irrigation Method + Restore per Farmer) */}
      <section
        id="farm-profile"
        aria-labelledby="farm-profile-heading"
        className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-7 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2
              id="farm-profile-heading"
              className="text-xl font-bold text-[#162019] inline-flex items-center gap-2"
            >
              <Sprout className="w-5 h-5 text-[#1b5e3b]" aria-hidden="true" />
              <span>{pickText(UI_COPY.farm.profileSectionTitle, language)}</span>
            </h2>
            <p className="mt-1 text-sm text-[#425045]">
              {pickText(activeFarm.farmerName, language)} · {pickText(activeFarm.village, language)},{' '}
              {pickText(activeFarm.taluk, language)}, {pickText(activeFarm.district, language)}
              {effectiveDaysAfterSowing !== null && (
                <>
                  {' '}
                  ·{' '}
                  <span className="font-data">
                    {pickText(UI_COPY.home.dayAfterSowing, language)}{' '}
                    {formatNumber(effectiveDaysAfterSowing, language)}
                  </span>
                </>
              )}
            </p>
          </div>
          <p className="text-sm text-[#5c6b5f]">
            {pickText(activeFarm.cropName, language)} ({pickText(activeFarm.variety, language)})
          </p>
        </div>

        <form
          onSubmit={handleSaveProfile}
          noValidate
          className="space-y-4 pt-4 border-t border-[#e8ece5]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label
                htmlFor="farm-acres-input"
                className="block text-sm font-semibold text-[#162019] mb-1.5"
              >
                {pickText(UI_COPY.farm.editAcresLabel, language)}
              </label>
              <input
                id="farm-acres-input"
                type="number"
                inputMode="decimal"
                step="0.25"
                value={acresValue}
                onChange={(e) => {
                  setAcresValue(e.target.value);
                  setProfileSaved(false);
                  setJustRestored(false);
                  if (profileError === 'invalidAcres') setProfileError(null);
                }}
                aria-invalid={profileError === 'invalidAcres'}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] font-data text-[15px]"
              />
            </div>

            <div>
              <label
                htmlFor="farm-sowing-input"
                className="block text-sm font-semibold text-[#162019] mb-1.5"
              >
                {pickText(UI_COPY.farm.editSowingDateLabel, language)}
              </label>
              <input
                id="farm-sowing-input"
                type="date"
                max={DEMO_DATE_ISO}
                value={sowingDateValue}
                onChange={(e) => {
                  setSowingDateValue(e.target.value);
                  setProfileSaved(false);
                  setJustRestored(false);
                  if (profileError === 'invalidSowingDate') setProfileError(null);
                }}
                aria-invalid={profileError === 'invalidSowingDate'}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] font-data text-[15px]"
              />
            </div>

            <div>
              <label
                htmlFor="farm-stage-select"
                className="block text-sm font-semibold text-[#162019] mb-1.5"
              >
                {pickText(UI_COPY.farm.editStageLabel, language)}
              </label>
              <select
                id="farm-stage-select"
                value={stageIdValue}
                onChange={(e) => {
                  setStageIdValue(e.target.value);
                  setProfileSaved(false);
                  setJustRestored(false);
                }}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] text-[15px]"
              >
                <option value="">{pickText(UI_COPY.farm.notProvidedOption, language)}</option>
                {activeFarm.cropStageOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {pickText(opt.label, language)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="farm-irrigation-select"
                className="block text-sm font-semibold text-[#162019] mb-1.5"
              >
                {pickText(UI_COPY.farm.editIrrigationMethodLabel, language)}
              </label>
              <select
                id="farm-irrigation-select"
                value={irrigationMethodValue}
                onChange={(e) => {
                  setIrrigationMethodValue(e.target.value);
                  setProfileSaved(false);
                  setJustRestored(false);
                }}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] text-[15px]"
              >
                <option value="">{pickText(UI_COPY.farm.notProvidedOption, language)}</option>
                {IRRIGATION_METHOD_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {pickText(opt.label, language)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="farmer-note-input"
              className="block text-sm font-semibold text-[#162019] mb-1.5"
            >
              {pickText(UI_COPY.farm.farmerNoteLabel, language)}
            </label>
            <textarea
              id="farmer-note-input"
              rows={2}
              value={farmerNoteValue}
              placeholder={pickText(UI_COPY.farm.farmerNotePlaceholder, language)}
              onChange={(e) => {
                setFarmerNoteValue(e.target.value);
                setProfileSaved(false);
                setJustRestored(false);
              }}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] text-[15px]"
            />
          </div>

          {profileError && (
            <p
              role="alert"
              className="text-sm font-semibold text-[#b91c1c] flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{pickText(UI_COPY.errors[profileError], language)}</span>
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1b5e3b] hover:bg-[#144a2e] text-white font-semibold text-[15px] transition-colors cursor-pointer"
            >
              {pickText(UI_COPY.farm.saveProfileBtn, language)}
            </button>

            <button
              type="button"
              onClick={handleRestoreFarmerDefaults}
              className="min-h-[48px] px-4 py-2.5 rounded-lg bg-[#f8f9f6] hover:bg-[#edf1ea] border border-[#cfd6cc] text-[#162019] font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#1b5e3b]" aria-hidden="true" />
              <span>{pickText(UI_COPY.farm.restoreFarmerDemoBtn, language)}</span>
            </button>

            {profileSaved && (
              <span
                role="status"
                className="text-sm font-semibold text-[#166534] inline-flex items-center gap-1"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                {pickText(UI_COPY.markets.savedFeedback, language)}
              </span>
            )}

            {justRestored && !hasActiveFarmEdits && (
              <span
                role="status"
                className="text-sm font-semibold text-[#1b5e3b] inline-flex items-center gap-1"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                {pickText(UI_COPY.farm.restoredFeedback, language)}
              </span>
            )}
          </div>
        </form>
      </section>

      {/* Section 2: Seed Rate & Total Calculator (Illustrative Reference + Missing-Input Check) */}
      <section
        id="seed-plan"
        aria-labelledby="seed-plan-heading"
        className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-7 space-y-4"
      >
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#9a4708]">
            {pickText(UI_COPY.farm.illustrativeNoticeLabel, language)}
          </p>
          <h2
            id="seed-plan-heading"
            className="text-xl font-bold text-[#162019] inline-flex items-center gap-2"
          >
            <Wheat className="w-5 h-5 text-[#1b5e3b]" aria-hidden="true" />
            <span>
              {pickText(UI_COPY.farm.seedPlannerTitle, language)} —{' '}
              {pickText(activeFarm.cropName, language)}
            </span>
          </h2>
          <p className="text-sm text-[#425045]">
            {pickText(seedPlan.reference.methodNote, language)}
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#e8ece5]">
          <div>
            <dt className="text-sm text-[#5c6b5f]">
              {pickText(UI_COPY.farm.sampleRatePerAcreLabel, language)}
            </dt>
            <dd className="mt-1 text-lg font-bold font-data text-[#162019]">
              {formatNumber(seedPlan.reference.ratePerAcre, language)}{' '}
              {pickText(seedPlan.reference.unit, language)} /{' '}
              {pickText(UI_COPY.units.acres, language)}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-[#5c6b5f]">
              {pickText(UI_COPY.farm.areaUsedLabel, language)}
            </dt>
            <dd
              className={`mt-1 text-lg font-bold font-data ${
                seedPlan.areaAcres !== null ? 'text-[#162019]' : 'text-[#b91c1c]'
              }`}
            >
              {seedPlan.areaAcres !== null
                ? `${formatNumber(seedPlan.areaAcres, language)} ${pickText(UI_COPY.units.acres, language)}`
                : pickText(UI_COPY.farm.soilValueMissing, language)}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-[#5c6b5f]">
              {pickText(UI_COPY.farm.calculatedTotalLabel, language)}
            </dt>
            <dd className="mt-1 text-lg font-bold font-data">
              {seedPlan.totalAmount !== null ? (
                <span className="text-[#1b5e3b]">
                  {formatNumber(seedPlan.totalAmount, language)}{' '}
                  {pickText(seedPlan.reference.unit, language)}
                </span>
              ) : (
                <span className="font-sans text-sm font-semibold text-[#b91c1c]">
                  {pickText(UI_COPY.farm.quantityWithheldLabel, language)}
                </span>
              )}
            </dd>
          </div>
        </dl>

        {seedPlan.missingInputs.length > 0 && (
          <p
            role="alert"
            className="text-sm font-semibold text-[#b91c1c] flex items-start gap-2 pt-1"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {pickText(UI_COPY.farm.missingInputsPrefix, language)}:{' '}
              {seedPlan.missingInputs.map((m) => pickText(m.label, language)).join(', ')}
            </span>
          </p>
        )}

        <p className="pt-3 border-t border-[#e8ece5] text-xs sm:text-sm text-[#5c6b5f]">
          {pickText(seedPlan.reference.sourceLabel, language)} ·{' '}
          {pickText(seedPlan.reference.reviewStatus, language)}
        </p>
      </section>

      {/* Section 3: Rule-Matched Fertilizer Plan (#fertilizer-plan anchor linked from Home) */}
      <section
        id="fertilizer-plan"
        aria-labelledby="fertilizer-plan-heading"
        className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-7 space-y-5"
      >
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#9a4708]">
            {pickText(UI_COPY.farm.illustrativeNoticeLabel, language)}
          </p>
          <h2
            id="fertilizer-plan-heading"
            className="text-xl font-bold text-[#162019] inline-flex items-center gap-2"
          >
            <FlaskConical className="w-5 h-5 text-[#1b5e3b]" aria-hidden="true" />
            <span>{pickText(UI_COPY.farm.matchedRuleHeading, language)}</span>
          </h2>
          <p className="text-sm text-[#425045]">
            {pickText(UI_COPY.farm.fertilizerAnchorNote, language)}
          </p>
        </div>

        {/* Missing inputs alert (lists missing fields explicitly by localized name and withholds quantities) */}
        {fertPlan.missingInputs.length > 0 && (
          <div
            role="alert"
            className="p-4 rounded-lg bg-[#fef2f2] border border-[#fecaca] space-y-1 text-sm text-[#991b1b]"
          >
            <p className="font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{pickText(UI_COPY.farm.quantityWithheldLabel, language)}</span>
            </p>
            <p>
              <strong>{pickText(UI_COPY.farm.missingInputsPrefix, language)}:</strong>{' '}
              {fertPlan.missingInputs.map((item) => pickText(item.label, language)).join(', ')}
            </p>
          </div>
        )}

        {/* Active Matched Rule Card */}
        {fertPlan.matchedRule && (
          <article className="pt-4 border-t border-[#e8ece5] space-y-4">
            {(() => {
              const rule = fertPlan.matchedRule;
              const isDone = activeEdits.completedTaskIds.includes(rule.ruleId);
              return (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-sm flex flex-wrap items-center gap-x-2 text-[#425045]">
                        <span className="font-data font-semibold text-[#162019]">
                          {formatIstDate(rule.dueDate, language)}
                        </span>
                        <span aria-hidden="true" className="text-[#8a998c]">
                          ·
                        </span>
                        <span
                          className={`font-semibold ${
                            isDone ? 'text-[#166534]' : 'text-[#9a4708]'
                          }`}
                        >
                          {isDone
                            ? pickText(UI_COPY.home.completedLabel, language)
                            : formatDueCountdown(rule.dueDate, language)}
                        </span>
                      </p>
                      <h3
                        className={`text-lg font-bold ${
                          isDone ? 'text-[#5c6b5f] line-through' : 'text-[#162019]'
                        }`}
                      >
                        {pickText(rule.taskTitle, language)}
                      </h3>
                      <p className="text-sm text-[#5c6b5f]">
                        {pickText(rule.productName, language)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFertilizerTaskComplete(rule.ruleId)}
                      aria-pressed={isDone}
                      className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isDone
                          ? 'bg-[#e7f2eb] text-[#166534] border border-[#b7d6c2]'
                          : 'bg-[#f8f9f6] hover:bg-[#edf1ea] text-[#162019] border border-[#cfd6cc]'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Circle className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>
                        {isDone
                          ? pickText(UI_COPY.farm.markPending, language)
                          : pickText(UI_COPY.farm.markDone, language)}
                      </span>
                    </button>
                  </div>

                  <p className="text-[15px] text-[#162019] leading-relaxed">
                    <span className="font-semibold">
                      {pickText(UI_COPY.home.whyReasonLabel, language)}:
                    </span>{' '}
                    <span className="text-[#425045]">{pickText(rule.explanation, language)}</span>
                  </p>

                  <p className="text-sm text-[#5c6b5f]">
                    <span className="font-semibold text-[#162019]">
                      {pickText(UI_COPY.farm.matchedSoilFindingLabel, language)}:
                    </span>{' '}
                    <span className="font-data">
                      {pickText(rule.soilFindingSummary, language)}
                    </span>
                  </p>

                  {/* Strictly show quantities ONLY when all required inputs AND a matching reference rate exist */}
                  {fertPlan.canShowQuantity && fertPlan.calculatedLines.length > 0 ? (
                    <div className="divide-y divide-[#e8ece5] border-t border-b border-[#e8ece5]">
                      {fertPlan.calculatedLines.map((line) => (
                        <div
                          key={line.id}
                          className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm items-baseline"
                        >
                          <div className="font-semibold text-[#162019]">
                            {pickText(line.product, language)}
                          </div>
                          <div className="text-[#425045] font-data">
                            {pickText(UI_COPY.farm.dosePerAcreLabel, language)}:{' '}
                            <strong className="text-[#162019]">
                              {formatNumber(line.ratePerAcre, language)}{' '}
                              {pickText(line.unit, language)} /{' '}
                              {pickText(UI_COPY.units.acres, language)}
                            </strong>
                          </div>
                          <div className="sm:text-right font-data">
                            {pickText(UI_COPY.farm.totalFarmDoseLabel, language)}:{' '}
                            <strong className="text-base text-[#1b5e3b]">
                              {formatNumber(line.totalAmount, language)}{' '}
                              {pickText(line.unit, language)}
                            </strong>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    rule.noRateReason && (
                      <p className="text-sm font-medium text-[#9a4708]">
                        {pickText(rule.noRateReason, language)}
                      </p>
                    )
                  )}

                  <p className="text-sm text-[#425045]">
                    <span className="font-semibold text-[#162019]">
                      {pickText(UI_COPY.farm.methodLabel, language)}:
                    </span>{' '}
                    {pickText(rule.applicationMethod, language)}
                  </p>

                  <p className="text-xs sm:text-sm text-[#5c6b5f]">
                    {pickText(rule.sourceLabel, language)} ·{' '}
                    {pickText(rule.reviewStatus, language)}
                  </p>
                </>
              );
            })()}
          </article>
        )}

        {/* Editable Fertilizer Stock Note saved per farm */}
        <form
          onSubmit={handleSaveFertNote}
          className="pt-4 border-t border-[#e8ece5] flex flex-col sm:flex-row sm:items-end gap-3"
        >
          <div className="flex-1">
            <label
              htmlFor="custom-fert-note"
              className="block text-sm font-semibold text-[#162019] mb-1.5"
            >
              {pickText(UI_COPY.farm.customFertNoteLabel, language)}
            </label>
            <input
              id="custom-fert-note"
              type="text"
              value={fertNoteValue}
              placeholder={pickText(UI_COPY.farm.customFertNotePlaceholder, language)}
              onChange={(e) => {
                setFertNoteValue(e.target.value);
                setFertNoteSaved(false);
              }}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] text-[15px]"
            />
          </div>
          <button
            type="submit"
            className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1b5e3b] hover:bg-[#144a2e] text-white font-semibold text-[15px] whitespace-nowrap cursor-pointer"
          >
            {pickText(UI_COPY.farm.saveNoteBtn, language)}
          </button>
          {fertNoteSaved && (
            <span role="status" className="text-sm font-semibold text-[#166534] pb-3">
              {pickText(UI_COPY.markets.savedFeedback, language)}
            </span>
          )}
        </form>
      </section>

      {/* Section 4: Soil Health Report & Editable Soil-Test Inputs (#soil-report anchor linked from Home) */}
      <section
        id="soil-report"
        aria-labelledby="soil-report-heading"
        className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-7 space-y-5"
      >
        <div className="space-y-1">
          <h2
            id="soil-report-heading"
            className="text-xl font-bold text-[#162019] inline-flex items-center gap-2"
          >
            <TestTube2 className="w-5 h-5 text-[#1b5e3b]" aria-hidden="true" />
            <span>{pickText(UI_COPY.farm.soilSectionTitle, language)}</span>
          </h2>
          <p className="text-sm text-[#425045] flex flex-wrap items-center gap-x-2">
            <span>{pickText(activeFarm.soilReport.labName, language)}</span>
            <span aria-hidden="true" className="text-[#8a998c]">
              ·
            </span>
            <span className="font-data">
              {formatIstDate(activeFarm.soilReport.reportDate, language)}
            </span>
            <span aria-hidden="true" className="text-[#8a998c]">
              ·
            </span>
            <span>{formatFreshnessLabel(activeFarm.soilReport.reportDate, language)}</span>
          </p>
          <p className="text-xs text-[#5c6b5f]">
            {pickText(UI_COPY.farm.soilReportSeparateNote, language)}
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-3 border-t border-[#e8ece5]">
          <div>
            <dt className="text-[#5c6b5f]">{pickText(UI_COPY.farm.soilTypeLabel, language)}</dt>
            <dd className="font-semibold text-[#162019]">
              {pickText(activeFarm.soilReport.soilType, language)}
            </dd>
          </div>
          <div>
            <dt className="text-[#5c6b5f]">{pickText(UI_COPY.farm.sampleDepthLabel, language)}</dt>
            <dd className="font-semibold text-[#162019]">
              {pickText(activeFarm.soilReport.sampleDepth, language)}
            </dd>
          </div>
        </dl>

        <p className="text-[15px] text-[#425045] leading-relaxed">
          {pickText(activeFarm.soilReport.summary, language)}
        </p>

        {/* Editable Soil-Test Inputs Form */}
        <form onSubmit={handleSaveSoilInputs} noValidate className="space-y-4">
          <div className="space-y-1 pt-3 border-t border-[#e8ece5]">
            <h3 className="text-base font-bold text-[#162019]">
              {pickText(UI_COPY.farm.editSoilInputsTitle, language)}
            </h3>
            <p className="text-sm text-[#5c6b5f]">
              {pickText(UI_COPY.farm.editSoilInputsHint, language)}
            </p>
          </div>

          <div className="divide-y divide-[#e8ece5] border-t border-[#e8ece5]">
            {activeFarm.soilReport.metrics.map((metric) => {
              const isEditable = Boolean(metric.editable && metric.id !== 'ec');
              const editableKey = metric.id as EditableSoilMetricId;
              const draftStr = isEditable ? soilDrafts[editableKey] : metric.value;
              const liveNumeric = isEditable ? liveInputs.soil[editableKey] : metric.numericValue;
              const effectiveLevel: NutrientLevel | null = isEditable
                ? liveNumeric !== null
                  ? classifySoilValue(editableKey, liveNumeric)
                  : null
                : metric.level;

              return (
                <div
                  key={metric.id}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center"
                >
                  <div className="sm:col-span-4">
                    <label
                      htmlFor={isEditable ? `soil-input-${metric.id}` : undefined}
                      className="font-semibold text-[#162019] text-[15px]"
                    >
                      {pickText(metric.label, language)}
                    </label>
                    <p className="text-xs text-[#5c6b5f] font-data">
                      {pickText(UI_COPY.farm.optimalRangeLabel, language)}:{' '}
                      {pickText(metric.optimalRange, language)}
                    </p>
                  </div>

                  <div className="sm:col-span-4 flex items-center gap-2">
                    {isEditable ? (
                      <>
                        <input
                          id={`soil-input-${metric.id}`}
                          type="number"
                          inputMode="decimal"
                          step="any"
                          value={draftStr}
                          onChange={(e) => {
                            const val = e.target.value;
                            setSoilDrafts((prev) => ({ ...prev, [editableKey]: val }));
                            setSoilSaved(false);
                            setJustRestored(false);
                            if (soilError) setSoilError(null);
                          }}
                          className="w-28 min-h-[44px] px-3 py-1.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] font-data text-base"
                        />
                        <span className="text-sm text-[#425045] font-data">
                          {pickText(metric.unit, language)}
                        </span>
                      </>
                    ) : (
                      <span className="font-data font-bold text-[#162019] text-base">
                        {metric.value} {pickText(metric.unit, language)}
                      </span>
                    )}
                  </div>

                  <div className="sm:col-span-4 text-sm">
                    {effectiveLevel ? (
                      <span className={`font-semibold ${nutrientTextColor(effectiveLevel)}`}>
                        {getNutrientLevelLabel(effectiveLevel, language)}
                      </span>
                    ) : (
                      <span className="font-semibold text-[#b91c1c]">
                        {pickText(UI_COPY.farm.soilValueMissing, language)}
                      </span>
                    )}
                    <span className="mx-1.5 text-[#8a998c]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#425045]">{pickText(metric.note, language)}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {soilError && (
            <p
              role="alert"
              className="text-sm font-semibold text-[#b91c1c] flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{pickText(UI_COPY.errors[soilError], language)}</span>
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1b5e3b] hover:bg-[#144a2e] text-white font-semibold text-[15px] transition-colors cursor-pointer"
            >
              {pickText(UI_COPY.farm.saveSoilInputsBtn, language)}
            </button>
            {soilSaved && (
              <span
                role="status"
                className="text-sm font-semibold text-[#166534] inline-flex items-center gap-1"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                {pickText(UI_COPY.markets.savedFeedback, language)}
              </span>
            )}
          </div>
        </form>
      </section>

      {/* Section 5: Dated Sample Weather Report & Field Sensor Readings (separate from Soil Report) */}
      <section
        id="weather-sensors"
        aria-labelledby="weather-sensors-heading"
        className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-7 space-y-6"
      >
        <div className="space-y-1">
          <h2
            id="weather-sensors-heading"
            className="text-xl font-bold text-[#162019] inline-flex items-center gap-2"
          >
            <CloudSun className="w-5 h-5 text-[#1b5e3b]" aria-hidden="true" />
            <span>{pickText(UI_COPY.farm.weatherSectionTitle, language)}</span>
          </h2>
          <p className="text-sm text-[#425045]">
            {pickText(UI_COPY.farm.sensorFreshnessNote, language)}
          </p>
        </div>

        {/* Dated Sample Weather Report */}
        <div className="pt-4 border-t border-[#e8ece5] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h3 className="text-base font-bold text-[#162019]">
              {pickText(UI_COPY.farm.weatherReportHeading, language)}
            </h3>
            <p className="text-sm font-data text-[#5c6b5f]">
              {pickText(UI_COPY.farm.weatherDateLabel, language)}:{' '}
              <strong className="text-[#162019]">
                {formatIstDate(weatherReport.reportDate, language)}
              </strong>{' '}
              ({formatIstTimestamp(weatherReport.observedTimeIso, language)})
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <dt className="text-[#5c6b5f]">
                {pickText(UI_COPY.farm.weatherLocationLabel, language)}
              </dt>
              <dd className="mt-0.5 font-semibold text-[#162019]">
                {pickText(weatherReport.location, language)}
              </dd>
            </div>
            <div>
              <dt className="text-[#5c6b5f]">
                {pickText(UI_COPY.farm.weatherTempLabel, language)}
              </dt>
              <dd className="mt-0.5 font-data font-bold text-[#162019]">
                {formatNumber(weatherReport.tempMinC, language)}°C /{' '}
                {formatNumber(weatherReport.tempMaxC, language)}°C{' '}
                <span className="font-normal text-[#5c6b5f]">
                  ({pickText(UI_COPY.farm.weatherCurrentLabel, language)}:{' '}
                  {formatNumber(weatherReport.currentTempC, language)}°C)
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-[#5c6b5f]">
                {pickText(UI_COPY.farm.weatherRainLabel, language)}
              </dt>
              <dd className="mt-0.5 font-data font-bold text-[#162019]">
                {formatNumber(weatherReport.expectedRainfallMm, language)} mm{' '}
                <span className="font-sans font-normal text-[#5c6b5f]">
                  ({pickText(weatherReport.rainfallWindow, language)})
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-[#5c6b5f]">
                {pickText(UI_COPY.farm.weatherHumidityLabel, language)}
              </dt>
              <dd className="mt-0.5 font-data font-semibold text-[#162019]">
                {formatNumber(weatherReport.humidityPct, language)}%
              </dd>
            </div>
          </dl>

          <p className="text-sm text-[#425045]">
            {pickText(weatherReport.conditionSummary, language)}
          </p>
        </div>

        {/* Typed Sensor Readings (soil moisture %, tank level % full including 0%, fresh/stale/unavailable) */}
        <div className="pt-4 border-t border-[#e8ece5] space-y-3">
          <h3 className="text-base font-bold text-[#162019] inline-flex items-center gap-2">
            <Gauge className="w-4 h-4 text-[#1b5e3b]" aria-hidden="true" />
            <span>{pickText(UI_COPY.farm.sensorReadingsHeading, language)}</span>
          </h3>

          <div className="divide-y divide-[#e8ece5] border-t border-[#e8ece5]">
            {sensorReadings.map((reading) => {
              const freshness = getSensorFreshness(reading.value, reading.timestamp);
              const hasNumericValue =
                reading.value !== null && reading.value !== undefined && Number.isFinite(reading.value);

              return (
                <div key={reading.sensorId} className="py-4 space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                    <div className="sm:col-span-5">
                      <p className="font-semibold text-[#162019] text-[15px]">
                        {pickText(reading.label, language)}
                      </p>
                      <p className="text-xs text-[#5c6b5f] font-data mt-0.5">
                        {getSensorMeasurementTypeLabel(reading.measurementType, language)} ·{' '}
                        {pickText(UI_COPY.farm.sensorIdLabel, language)}: {reading.sensorId} ·{' '}
                        {pickText(UI_COPY.farm.farmIdLabel, language)}: {reading.farmId}
                      </p>
                    </div>

                    <div className="sm:col-span-3">
                      {hasNumericValue ? (
                        <p
                          className={`font-data text-xl font-bold ${
                            reading.measurementType === 'tank-level' && reading.value === 0
                              ? 'text-[#b91c1c]'
                              : 'text-[#162019]'
                          }`}
                        >
                          {formatNumber(reading.value as number, language)}
                          {pickText(reading.unit, language)}
                        </p>
                      ) : (
                        <p className="text-base font-bold text-[#5c6b5f]">
                          {pickText(UI_COPY.farm.sensorUnavailableValue, language)}
                        </p>
                      )}
                      <p className={`text-sm font-semibold ${sensorFreshnessTextColor(freshness)}`}>
                        {getSensorFreshnessLabel(freshness, language)}
                      </p>
                    </div>

                    <div className="sm:col-span-4 text-sm text-[#425045]">
                      <p className="text-xs text-[#5c6b5f]">
                        {pickText(UI_COPY.farm.latestReadingTimeLabel, language)}
                      </p>
                      <p className="font-data text-[#162019]">
                        {reading.timestamp
                          ? formatIstTimestamp(reading.timestamp, language)
                          : pickText(UI_COPY.farm.sensorUnavailableValue, language)}
                      </p>
                      <p className="text-xs text-[#5c6b5f]">
                        {formatSensorAge(reading.timestamp, language)}
                      </p>
                    </div>
                  </div>

                  {freshness === 'stale' && reading.staleCheckFieldCondition && (
                    <p className="text-sm font-medium text-[#9a4708] bg-[#fffbeb] border border-[#fde68a] rounded-lg px-3.5 py-2.5 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <strong>{pickText(UI_COPY.farm.staleCheckLabel, language)}:</strong>{' '}
                        {pickText(reading.staleCheckFieldCondition, language)}
                      </span>
                    </p>
                  )}

                  {freshness === 'unavailable' && reading.unavailableNote && (
                    <p className="text-sm text-[#425045] bg-[#f8f9f6] border border-[#dce2d8] rounded-lg px-3.5 py-2.5">
                      {pickText(reading.unavailableNote, language)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Irrigation & Field Condition (#irrigation-schedule anchor linked from Home) */}
      <section
        id="irrigation-schedule"
        aria-labelledby="irrigation-schedule-heading"
        className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-7 space-y-6"
      >
        <div className="space-y-1">
          <h2
            id="irrigation-schedule-heading"
            className="text-xl font-bold text-[#162019] inline-flex items-center gap-2"
          >
            <Droplets className="w-5 h-5 text-[#1b5e3b]" aria-hidden="true" />
            <span>{pickText(UI_COPY.farm.irrigationSectionTitle, language)}</span>
          </h2>
          <p className="text-[15px] font-semibold text-[#162019]">
            {activeIrrigationOption
              ? pickText(activeIrrigationOption.label, language)
              : pickText(UI_COPY.farm.soilValueMissing, language)}
          </p>
          <p className="text-sm text-[#425045]">
            {pickText(activeFarm.irrigation.waterSourceDetail, language)}
          </p>
        </div>

        {/* Rule-Based Short Irrigation Action + Reason + Stale Field-Check Prompt */}
        <div className="p-4 sm:p-5 rounded-lg bg-[#f1f6f2] border border-[#cbe0d2] space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#1b5e3b]">
            {pickText(UI_COPY.farm.irrigationRuleHeading, language)} ·{' '}
            <span className="normal-case font-normal text-[#425045]">
              {pickText(UI_COPY.farm.irrigationRuleInputsNote, language)}
            </span>
          </p>
          <p className="text-lg font-bold text-[#162019] leading-snug">
            {pickText(irrigationAdvice.shortAction, language)}
          </p>
          <p className="text-[15px] text-[#425045] leading-relaxed">
            <strong className="text-[#162019]">
              {pickText(UI_COPY.home.whyReasonLabel, language)}:
            </strong>{' '}
            {pickText(irrigationAdvice.reason, language)}
          </p>
          {irrigationAdvice.staleCheckWarning && (
            <p className="pt-2 border-t border-[#d6e5db] text-sm font-medium text-[#9a4708] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>{pickText(UI_COPY.farm.staleCheckLabel, language)}:</strong>{' '}
                {pickText(irrigationAdvice.staleCheckWarning, language)}
              </span>
            </p>
          )}
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#e8ece5] text-sm">
          <div>
            <dt className="text-[#5c6b5f]">{pickText(UI_COPY.farm.lastRainLabel, language)}</dt>
            <dd className="mt-0.5 font-semibold text-[#162019]">
              <span className="font-data">
                {formatIstDate(activeFarm.irrigation.lastRainDate, language)}
              </span>{' '}
              <span className="font-normal text-[#5c6b5f]">
                ({formatFreshnessLabel(activeFarm.irrigation.lastRainDate, language)})
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-[#5c6b5f]">
              {pickText(UI_COPY.farm.lastIrrigatedLabel, language)}
            </dt>
            <dd className="mt-0.5 font-semibold text-[#162019]">
              <span className="font-data">
                {formatIstDate(activeFarm.irrigation.lastIrrigatedDate, language)}
              </span>{' '}
              <span className="font-normal text-[#5c6b5f]">
                ({formatFreshnessLabel(activeFarm.irrigation.lastIrrigatedDate, language)})
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-[#5c6b5f]">
              {pickText(UI_COPY.home.fieldConditionLabel, language)}
            </dt>
            <dd className="mt-0.5 font-semibold text-[#9a4708]">
              {pickText(activeFarm.irrigation.moistureReading, language)}
            </dd>
          </div>
        </dl>

        <div className="space-y-3 pt-4 border-t border-[#e8ece5]">
          <p className="text-[15px] font-medium text-[#162019]">{displayedFieldCondition}</p>
          <p className="text-[15px] text-[#425045] leading-relaxed">
            {pickText(activeFarm.irrigation.fieldConditionDetail, language)}
          </p>
          <ol className="list-decimal list-inside space-y-1.5 text-[15px] text-[#425045]">
            {activeFarm.irrigation.scheduleSteps.map((step, index) => (
              <li key={index}>{pickText(step, language)}</li>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-5 border-t border-[#e8ece5]">
          <form onSubmit={handleSaveFieldCondition} className="space-y-3">
            <label
              htmlFor="field-condition-input"
              className="block text-sm font-semibold text-[#162019]"
            >
              {pickText(UI_COPY.farm.fieldConditionEditLabel, language)}
            </label>
            <textarea
              id="field-condition-input"
              rows={2}
              value={fieldConditionValue}
              placeholder={pickText(UI_COPY.farm.fieldConditionPlaceholder, language)}
              onChange={(e) => {
                setFieldConditionValue(e.target.value);
                setConditionSaved(false);
              }}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] text-[15px]"
            />
            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="min-h-[44px] px-4 py-2 rounded-lg bg-[#1b5e3b] hover:bg-[#144a2e] text-white font-semibold text-sm cursor-pointer"
              >
                {pickText(UI_COPY.farm.saveNoteBtn, language)}
              </button>
              {conditionSaved && (
                <span role="status" className="text-sm font-semibold text-[#166534]">
                  {pickText(UI_COPY.markets.savedFeedback, language)}
                </span>
              )}
            </div>
          </form>

          <form onSubmit={handleAddIrrigationLog} noValidate className="space-y-3">
            <h3 className="text-sm font-semibold text-[#162019]">
              {pickText(UI_COPY.farm.logIrrigationTitle, language)} (
              <span className="font-data">{formatIstDate(DEMO_DATE_ISO, language)}</span>)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="log-duration" className="sr-only">
                  {pickText(UI_COPY.farm.durationInputLabel, language)}
                </label>
                <input
                  id="log-duration"
                  type="text"
                  value={logDuration}
                  placeholder={pickText(UI_COPY.farm.durationPlaceholder, language)}
                  onChange={(e) => {
                    setLogDuration(e.target.value);
                    if (logError) setLogError(null);
                  }}
                  aria-invalid={Boolean(logError)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] text-[15px]"
                />
              </div>
              <div>
                <label htmlFor="log-note" className="sr-only">
                  {pickText(UI_COPY.farm.irrigationNoteLabel, language)}
                </label>
                <input
                  id="log-note"
                  type="text"
                  value={logNote}
                  placeholder={pickText(UI_COPY.farm.irrigationNoteLabel, language)}
                  onChange={(e) => setLogNote(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] text-[15px]"
                />
              </div>
            </div>
            {logError && (
              <p
                role="alert"
                className="text-sm font-semibold text-[#b91c1c] flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{pickText(UI_COPY.errors[logError], language)}</span>
              </p>
            )}
            <button
              type="submit"
              className="min-h-[44px] px-4 py-2 rounded-lg bg-[#f1f4ee] hover:bg-[#e3ebe0] text-[#1b5e3b] border border-[#cfd6cc] font-semibold text-sm inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{pickText(UI_COPY.farm.addLogBtn, language)}</span>
            </button>
          </form>
        </div>

        <div className="pt-4 border-t border-[#e8ece5] space-y-2">
          <h3 className="text-sm font-semibold text-[#162019]">
            {pickText(UI_COPY.farm.recentRunsLabel, language)}
          </h3>
          {activeEdits.irrigationLog.length === 0 ? (
            <p className="text-sm text-[#5c6b5f]">
              {pickText(UI_COPY.farm.noRunsYet, language)}
            </p>
          ) : (
            <ul className="divide-y divide-[#e8ece5]">
              {activeEdits.irrigationLog.map((entry) => (
                <li
                  key={entry.id}
                  className="py-2.5 flex items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <span className="font-data font-semibold text-[#162019]">
                      {formatIstDate(entry.date, language)}
                    </span>
                    <span className="mx-2 text-[#8a998c]" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-semibold text-[#1b5e3b]">{entry.durationOrDepth}</span>
                    {entry.note && <span className="text-[#425045]"> — {entry.note}</span>}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeIrrigationLog(entry.id)}
                    aria-label={pickText(UI_COPY.farm.removeBtn, language)}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#5c6b5f] hover:text-[#b91c1c] rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Section 6: Local Crop Guides by District & Season (Kharif, Rabi, Summer) */}
      <section
        id="crop-guides"
        aria-labelledby="crop-guides-heading"
        className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-7 space-y-5"
      >
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#9a4708]">
            {pickText(UI_COPY.farm.illustrativeNoticeLabel, language)}
          </p>
          <h2
            id="crop-guides-heading"
            className="text-xl font-bold text-[#162019] inline-flex items-center gap-2"
          >
            <BookOpen className="w-5 h-5 text-[#1b5e3b]" aria-hidden="true" />
            <span>{pickText(UI_COPY.farm.guidesSectionTitle, language)}</span>
          </h2>
        </div>

        {/* District & Season Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div>
            <p className="text-sm text-[#5c6b5f] mb-1.5">
              {pickText(UI_COPY.farm.guidesDistrictLabel, language)}
            </p>
            <div
              role="group"
              aria-label={pickText(UI_COPY.farm.guidesDistrictLabel, language)}
              className="grid grid-cols-2 gap-1.5 p-1 bg-[#f1f4ee] border border-[#dce2d8] rounded-lg"
            >
              {DISTRICT_GUIDE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setGuideDistrict(opt.id)}
                  aria-pressed={guideDistrict === opt.id}
                  className={`min-h-[44px] px-3 py-2 rounded-md text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    guideDistrict === opt.id
                      ? 'bg-white text-[#162019] border border-[#dce2d8]'
                      : 'text-[#425045] hover:text-[#162019] border border-transparent'
                  }`}
                >
                  {pickText(opt.label, language)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-[#5c6b5f] mb-1.5">
              {pickText(UI_COPY.farm.guidesSeasonLabel, language)}
            </p>
            <div
              role="group"
              aria-label={pickText(UI_COPY.farm.guidesSeasonLabel, language)}
              className="flex flex-wrap gap-1.5 p-1 bg-[#f1f4ee] border border-[#dce2d8] rounded-lg"
            >
              <button
                type="button"
                onClick={() => setGuideSeason('all')}
                aria-pressed={guideSeason === 'all'}
                className={`min-h-[44px] flex-1 px-2.5 py-2 rounded-md text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  guideSeason === 'all'
                    ? 'bg-white text-[#162019] border border-[#dce2d8]'
                    : 'text-[#425045] hover:text-[#162019] border border-transparent'
                }`}
              >
                {pickText(UI_COPY.farm.guidesAllSeasons, language)}
              </button>
              {SEASON_GUIDE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setGuideSeason(opt.id)}
                  aria-pressed={guideSeason === opt.id}
                  className={`min-h-[44px] flex-1 px-2.5 py-2 rounded-md text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    guideSeason === opt.id
                      ? 'bg-white text-[#162019] border border-[#dce2d8]'
                      : 'text-[#425045] hover:text-[#162019] border border-transparent'
                  }`}
                >
                  {pickText(opt.label, language)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Hairline-divided Guide Records */}
        <div className="divide-y divide-[#e8ece5] border-t border-[#e8ece5]">
          {filteredCropGuides.map((guide) => (
            <article key={guide.id} className="py-6 first:pt-5 last:pb-1 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <p className="text-sm text-[#425045]">
                    {pickText(guide.district, language)} ·{' '}
                    <strong className="text-[#1b5e3b]">{pickText(guide.season, language)}</strong> ·{' '}
                    <span className="text-[#9a4708] font-medium">
                      {pickText(UI_COPY.farm.illustrativeNoticeLabel, language)}
                    </span>
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#162019]">
                    {pickText(guide.cropName, language)} — {pickText(guide.season, language)}
                  </h3>
                </div>
                <p className="text-sm font-data font-semibold text-[#162019]">
                  {pickText(UI_COPY.farm.guideSeedRate, language)}:{' '}
                  {formatNumber(guide.seedRateRef.ratePerAcre, language)}{' '}
                  {pickText(guide.seedRateRef.unit, language)} /{' '}
                  {pickText(UI_COPY.units.acres, language)}
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div>
                  <dt className="text-[#5c6b5f]">
                    {pickText(UI_COPY.farm.guideSowingWindow, language)}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#162019]">
                    {pickText(guide.sowingWindow, language)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5c6b5f]">
                    {pickText(UI_COPY.farm.guideHarvestWindow, language)}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#162019]">
                    {pickText(guide.harvestWindow, language)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5c6b5f]">
                    {pickText(UI_COPY.farm.guideWaterNeeds, language)}
                  </dt>
                  <dd className="mt-0.5 text-[#425045]">
                    {pickText(guide.waterNeeds, language)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5c6b5f]">
                    {pickText(UI_COPY.farm.guideVarieties, language)}
                  </dt>
                  <dd className="mt-0.5 text-[#425045]">
                    {pickText(guide.recommendedVarieties, language)}
                  </dd>
                </div>
              </dl>

              {/* Growth Stages Timeline */}
              <div className="space-y-2 pt-2">
                <h4 className="text-sm font-semibold text-[#162019]">
                  {pickText(UI_COPY.farm.guideGrowthStages, language)}
                </h4>
                <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                  {guide.growthStages.map((stage, idx) => (
                    <li
                      key={`${guide.id}-${stage.stageId}`}
                      className="pt-2.5 border-t border-[#e8ece5] space-y-1"
                    >
                      <p className="font-semibold text-[#162019]">
                        <span className="font-data text-[#1b5e3b] mr-1">
                          {formatNumber(idx + 1, language)}.
                        </span>
                        {pickText(stage.name, language)}
                      </p>
                      <p className="text-xs font-data text-[#5c6b5f]">
                        {pickText(stage.dayRange, language)}
                      </p>
                      <p className="text-[#425045] leading-snug">
                        {pickText(stage.focus, language)}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Source Label & Review Status kept directly with each reference record */}
              <p className="text-xs sm:text-sm text-[#5c6b5f] pt-1">
                {pickText(guide.sourceLabel, language)} · {pickText(guide.reviewStatus, language)}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
