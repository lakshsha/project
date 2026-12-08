'use client';

import React from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  CloudSun,
  Droplets,
  FlaskConical,
  IndianRupee,
  MapPin,
  Sprout,
  Stethoscope,
  TrendingUp,
} from 'lucide-react';
import { useFarmState } from '@/context/FarmStateContext';
import { ProfileLanguageBar } from '@/components/ProfileLanguageBar';
import { ResilientImage } from '@/components/ResilientImage';
import {
  DEMO_DATE_ISO,
  UI_COPY,
  daysAgoFromDemoDate,
  evaluateFertilizerPlan,
  evaluateIrrigationAdvice,
  formatCurrency,
  formatDueCountdown,
  formatFreshnessLabel,
  formatIstDate,
  formatNumber,
  formatSensorAge,
  formatSignedCurrency,
  getCropStageOption,
  getIrrigationMethodOption,
  getLatestMandiRecordOnOrBefore,
  getMatchingMandiDelta,
  getRiskLevelLabel,
  getScoutingStatusLabel,
  getSensorFreshness,
  getSensorFreshnessLabel,
  getSensorReadingsForFarm,
  getWeatherReportForFarm,
  pickText,
  resolveEffectiveFarmInputs,
} from '@/data/demo';

export default function HomePage() {
  const { activeFarm, activeEdits, language } = useFarmState();

  const effectiveInputs = resolveEffectiveFarmInputs(activeFarm, activeEdits);
  const effectiveSowingDate = effectiveInputs.sowingDate;
  const effectiveAreaAcres = effectiveInputs.areaAcres;
  const effectiveCropStageOption = effectiveInputs.cropStageId
    ? getCropStageOption(activeFarm, effectiveInputs.cropStageId)
    : null;
  const effectiveCropStage = effectiveCropStageOption
    ? pickText(effectiveCropStageOption.label, language)
    : pickText(UI_COPY.farm.soilValueMissing, language);
  const effectiveIrrigationOption = getIrrigationMethodOption(effectiveInputs.irrigationMethodId);
  const effectiveIrrigationTitle = effectiveIrrigationOption
    ? pickText(effectiveIrrigationOption.label, language)
    : pickText(UI_COPY.farm.soilValueMissing, language);

  const effectiveFieldCondition =
    activeEdits.fieldConditionOverride?.trim() ||
    pickText(activeFarm.irrigation.fieldConditionHeadline, language);

  const daysAfterSowing = effectiveSowingDate
    ? Math.max(0, daysAgoFromDemoDate(effectiveSowingDate))
    : null;

  // Latest available mandi price ON OR BEFORE the fixed demo date (4 Dec 2026 IST)
  const latestMandiRecord = getLatestMandiRecordOnOrBefore(
    {
      cropId: activeFarm.cropId,
      marketId: activeFarm.primaryMarketId,
      varietyId: activeFarm.primaryVarietyId,
      unitId: activeFarm.primaryUnitId,
    },
    DEMO_DATE_ISO,
  );
  const mandiDeltaInfo = latestMandiRecord ? getMatchingMandiDelta(latestMandiRecord) : null;
  const targetPrice = activeEdits.targetPriceOverride ?? activeFarm.market.defaultTargetPrice;

  // Rule-matched next fertilizer task based on crop, edited stage, irrigation method, and soil findings
  const fertEval = evaluateFertilizerPlan(activeFarm, effectiveInputs);
  const matchedRule = fertEval.matchedRule;
  const primaryTaskId = matchedRule?.ruleId ?? activeFarm.fertilizerTasks[0].id;
  const isPrimaryFertDone = activeEdits.completedTaskIds.includes(primaryTaskId);

  const issueStatuses = activeFarm.cropDoctorIssues.map(
    (issue) => activeEdits.issueStatusOverrides[issue.id] ?? issue.defaultStatus,
  );
  const actionWatchCount = issueStatuses.filter((s) => s === 'action-needed').length;
  const monitoringCount = issueStatuses.filter((s) => s === 'monitoring').length;
  const leadIssue =
    activeFarm.cropDoctorIssues.find(
      (issue) =>
        (activeEdits.issueStatusOverrides[issue.id] ?? issue.defaultStatus) === 'action-needed',
    ) ?? activeFarm.cropDoctorIssues[0];
  const leadIssueStatus =
    activeEdits.issueStatusOverrides[leadIssue.id] ?? leadIssue.defaultStatus;

  const dryDays = Math.max(0, daysAgoFromDemoDate(activeFarm.irrigation.lastRainDate));

  // Linked weather report, sensor readings, and local irrigation rule advice (shared with /farm)
  const weatherReport = getWeatherReportForFarm(activeFarm.id);
  const sensorReadings = getSensorReadingsForFarm(activeFarm.id);
  const irrigationAdvice = evaluateIrrigationAdvice(
    activeFarm,
    effectiveInputs.irrigationMethodId,
    weatherReport,
    sensorReadings,
  );
  const primaryMoisture = irrigationAdvice.primaryMoistureReading;
  const primaryTank = irrigationAdvice.primaryTankReading;
  const moistureFreshness = primaryMoisture
    ? getSensorFreshness(primaryMoisture.value, primaryMoisture.timestamp)
    : 'unavailable';
  const tankFreshness = primaryTank
    ? getSensorFreshness(primaryTank.value, primaryTank.timestamp)
    : 'unavailable';

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Active Profile & Language Control right at the top of Home */}
      <ProfileLanguageBar />

      {/* Dominant Hero Overview: Single-column on phones, stretched 2-column split on desktop */}
      <section
        aria-label={pickText(UI_COPY.home.overviewAria, language)}
        className="bg-white border border-[#dce2d8] rounded-xl overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <p className="text-sm text-[#425045] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="inline-flex items-center gap-1 font-medium text-[#162019]">
                  <MapPin className="w-4 h-4 text-[#1b5e3b]" aria-hidden="true" />
                  {pickText(activeFarm.village, language)}, {pickText(activeFarm.taluk, language)},{' '}
                  {pickText(activeFarm.district, language)}
                </span>
                <span aria-hidden="true" className="text-[#8a998c]">
                  ·
                </span>
                <span className="font-data">
                  {effectiveAreaAcres !== null
                    ? `${formatNumber(effectiveAreaAcres, language)} ${pickText(UI_COPY.units.acres, language)}`
                    : pickText(UI_COPY.farm.soilValueMissing, language)}
                </span>
                <span aria-hidden="true" className="text-[#8a998c]">
                  ·
                </span>
                <span>{pickText(UI_COPY.home.todayInIst, language)}</span>
              </p>

              <h1 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#162019] leading-tight">
                {pickText(activeFarm.farmerName, language)} —{' '}
                {pickText(activeFarm.cropName, language)}
              </h1>

              <p className="mt-1.5 text-[15px] text-[#425045]">
                {pickText(activeFarm.variety, language)} · {effectiveIrrigationTitle}
              </p>
            </div>

            {/* Clean hairline-divided farm metadata grid (single-column on small phones, 2-col on sm+) */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-5 border-t border-[#dce2d8]">
              <div>
                <dt className="text-sm text-[#5c6b5f]">
                  {pickText(activeFarm.sowingActionLabel, language)}
                </dt>
                <dd className="mt-0.5 text-[15px] font-semibold text-[#162019]">
                  {effectiveSowingDate ? (
                    <>
                      <span className="font-data">
                        {formatIstDate(effectiveSowingDate, language)}
                      </span>
                      <span className="mx-1.5 text-[#8a998c]" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-data text-[#1b5e3b]">
                        {pickText(UI_COPY.home.dayAfterSowing, language)}{' '}
                        {formatNumber(daysAfterSowing ?? 0, language)}
                      </span>
                    </>
                  ) : (
                    <span className="text-[#9a4708]">
                      {pickText(UI_COPY.farm.soilValueMissing, language)}
                    </span>
                  )}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-[#5c6b5f]">
                  {pickText(UI_COPY.home.stageLabel, language)}
                </dt>
                <dd
                  className={`mt-0.5 text-[15px] font-semibold ${
                    effectiveCropStageOption ? 'text-[#162019]' : 'text-[#9a4708]'
                  }`}
                >
                  {effectiveCropStage}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-[#5c6b5f]">
                  {pickText(UI_COPY.home.waterSourceLabel, language)}
                </dt>
                <dd className="mt-0.5 text-[15px] font-semibold text-[#162019]">
                  {pickText(activeFarm.waterSourceSummary, language)}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-[#5c6b5f]">
                  {pickText(UI_COPY.home.soilReportLabel, language)}
                </dt>
                <dd className="mt-0.5 text-[15px] font-semibold text-[#162019]">
                  <Link
                    href="/farm#soil-report"
                    className="inline-flex items-center gap-1.5 text-[#1b5e3b] hover:text-[#144a2e] underline underline-offset-4"
                  >
                    <span className="font-data">
                      {formatIstDate(activeFarm.soilReport.reportDate, language)}
                    </span>
                    <span className="text-[#5c6b5f] font-normal">
                      ({formatFreshnessLabel(activeFarm.soilReport.reportDate, language)})
                    </span>
                  </Link>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[260px] lg:min-h-0 bg-[#e9efea]">
            <ResilientImage
              src={activeFarm.heroImageSrc}
              alt={pickText(activeFarm.heroImageAlt, language)}
              fallbackTitle={`${pickText(activeFarm.district, language)} ${pickText(activeFarm.cropName, language)}`}
              className="w-full h-full object-cover aspect-[16/10] lg:aspect-auto lg:h-full"
            />
          </div>
        </div>
      </section>

      {/* Three Core Action Summaries: Latest Available Mandi Price, Rule-Matched Fertilizer Task, Irrigation & Field Condition */}
      <section aria-labelledby="home-priorities-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
          <h2
            id="home-priorities-heading"
            className="text-xl sm:text-2xl font-bold text-[#162019]"
          >
            {pickText(UI_COPY.home.actionSummaryHeading, language)}
          </h2>
          <p className="text-sm text-[#5c6b5f]">
            {pickText(UI_COPY.home.actionSummaryHint, language)}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {/* Summary 1: Latest Available Modal Price on or before 4 Dec 2026 with actual reporting date */}
          <article className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-sm text-[#425045]">
                <span className="font-semibold text-[#162019] inline-flex items-center gap-2">
                  <IndianRupee className="w-4 h-4 text-[#1b5e3b]" aria-hidden="true" />
                  {pickText(UI_COPY.home.mandiCardTitle, language)}
                </span>
                {mandiDeltaInfo && (
                  <span
                    className={`font-data font-semibold ${
                      mandiDeltaInfo.delta >= 0 ? 'text-[#166534]' : 'text-[#b91c1c]'
                    }`}
                  >
                    {formatSignedCurrency(mandiDeltaInfo.delta, language)}
                  </span>
                )}
              </div>

              {latestMandiRecord ? (
                <>
                  <div>
                    <p className="text-3xl font-bold text-[#162019] font-data tracking-tight">
                      {formatCurrency(latestMandiRecord.modalPrice, language)}
                      <span className="text-base font-sans font-medium text-[#425045] ml-1.5">
                        {pickText(latestMandiRecord.unitShort, language)}
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-[#425045]">
                      {pickText(latestMandiRecord.market, language)} ·{' '}
                      <span className="font-data font-semibold text-[#162019]">
                        {formatIstDate(latestMandiRecord.date, language)}
                      </span>{' '}
                      · {formatFreshnessLabel(latestMandiRecord.date, language)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#e8ece5] text-sm text-[#425045] space-y-1.5">
                    <p>
                      {pickText(latestMandiRecord.crop, language)} (
                      {pickText(latestMandiRecord.variety, language)}) ·{' '}
                      {pickText(latestMandiRecord.unit, language)}
                    </p>
                    <p className="text-[#5c6b5f] text-[13px]">
                      {pickText(UI_COPY.markets.modalExplanationBody, language)}
                    </p>
                    <p className="text-[#162019] font-medium pt-0.5 inline-flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-[#1b5e3b] shrink-0" aria-hidden="true" />
                      <span>
                        {pickText(UI_COPY.home.yourTargetLabel, language)}:{' '}
                        <span className="font-data">{formatCurrency(targetPrice, language)}</span>
                      </span>
                    </p>
                  </div>
                </>
              ) : (
                <p className="text-sm text-[#5c6b5f]">
                  {pickText(UI_COPY.markets.missingDayLabel, language)}
                </p>
              )}
            </div>

            <Link
              href="/markets#mandi-prices"
              className="min-h-[48px] w-full px-4 py-2.5 rounded-lg bg-[#f1f4ee] hover:bg-[#e4ece2] text-[#1b5e3b] font-semibold text-[15px] inline-flex items-center justify-between gap-2 transition-colors"
            >
              <span>{pickText(UI_COPY.home.openMandiDetails, language)}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </article>

          {/* Summary 2: Next Fertilizer Task matched to crop, stage, and soil finding */}
          <article className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-sm text-[#425045]">
                <span className="font-semibold text-[#162019] inline-flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-[#1b5e3b]" aria-hidden="true" />
                  {pickText(UI_COPY.home.fertilizerCardTitle, language)}
                </span>
                {matchedRule && (
                  <span
                    className={`font-semibold ${
                      isPrimaryFertDone ? 'text-[#166534]' : 'text-[#9a4708]'
                    }`}
                  >
                    {isPrimaryFertDone
                      ? pickText(UI_COPY.home.completedLabel, language)
                      : formatDueCountdown(matchedRule.dueDate, language)}
                  </span>
                )}
              </div>

              {matchedRule ? (
                <>
                  <div>
                    <h3 className="text-lg font-bold text-[#162019] leading-snug">
                      {pickText(matchedRule.taskTitle, language)}
                    </h3>
                    <p className="mt-1 text-sm text-[#425045] flex flex-wrap items-center gap-x-2">
                      <span className="inline-flex items-center gap-1 font-data">
                        <Calendar className="w-3.5 h-3.5 text-[#5c6b5f]" aria-hidden="true" />
                        {formatIstDate(matchedRule.dueDate, language)}
                      </span>
                      {fertEval.canShowQuantity && fertEval.calculatedLines.length > 0 && (
                        <>
                          <span aria-hidden="true" className="text-[#8a998c]">
                            ·
                          </span>
                          <span className="font-data font-semibold text-[#162019]">
                            {fertEval.calculatedLines
                              .map(
                                (line) =>
                                  `${formatNumber(line.totalAmount, language)} ${pickText(line.unit, language)} ${pickText(line.product, language)}`,
                              )
                              .join(' + ')}
                          </span>
                        </>
                      )}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#e8ece5] space-y-1.5 text-sm">
                    <p className="font-semibold text-[#162019]">
                      {pickText(UI_COPY.home.whyReasonLabel, language)}:{' '}
                      <span className="font-normal text-[#425045]">
                        {pickText(matchedRule.explanation, language)}
                      </span>
                    </p>
                    {fertEval.missingInputs.length > 0 ? (
                      <p className="text-[#b91c1c] font-medium flex items-start gap-1.5">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          {pickText(UI_COPY.farm.missingInputsPrefix, language)}:{' '}
                          {fertEval.missingInputs
                            .map((item) => pickText(item.label, language))
                            .join(', ')}
                        </span>
                      </p>
                    ) : (
                      <p className="text-[#5c6b5f] font-data text-[13px]">
                        {pickText(matchedRule.soilFindingSummary, language)}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <div className="space-y-2 text-sm text-[#b91c1c]">
                  <p className="font-semibold">
                    {pickText(UI_COPY.farm.quantityWithheldLabel, language)}
                  </p>
                  <p>
                    {pickText(UI_COPY.farm.missingInputsPrefix, language)}:{' '}
                    {fertEval.missingInputs
                      .map((item) => pickText(item.label, language))
                      .join(', ')}
                  </p>
                </div>
              )}
            </div>

            <Link
              href="/farm#fertilizer-plan"
              className="min-h-[48px] w-full px-4 py-2.5 rounded-lg bg-[#f1f4ee] hover:bg-[#e4ece2] text-[#1b5e3b] font-semibold text-[15px] inline-flex items-center justify-between gap-2 transition-colors"
            >
              <span>{pickText(UI_COPY.home.openFertilizerDetails, language)}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </article>

          {/* Summary 3: Irrigation Method linked directly to Weather, Sensor Readings & Local Irrigation Rules */}
          <article className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-sm text-[#425045]">
                <span className="font-semibold text-[#162019] inline-flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-[#1b5e3b]" aria-hidden="true" />
                  {pickText(UI_COPY.home.irrigationCardTitle, language)}
                </span>
                <span className="font-data text-[#425045]">
                  {formatNumber(dryDays, language)} {pickText(UI_COPY.units.daysDry, language)}
                </span>
              </div>

              <div>
                <h3
                  className={`text-lg font-bold leading-snug ${
                    effectiveIrrigationOption ? 'text-[#162019]' : 'text-[#9a4708]'
                  }`}
                >
                  {effectiveIrrigationTitle}
                </h3>
                <p className="mt-1 text-sm text-[#425045]">
                  {pickText(activeFarm.irrigation.waterSource, language)}
                </p>
              </div>

              {/* Linked weather & sensor telemetry snapshot */}
              <div className="pt-3 border-t border-[#e8ece5] space-y-2 text-sm">
                <p className="font-semibold text-[#1b5e3b] leading-snug">
                  {pickText(irrigationAdvice.shortAction, language)}
                </p>
                <p className="text-[#425045] leading-relaxed">
                  {pickText(irrigationAdvice.reason, language)}
                </p>

                <dl className="grid grid-cols-1 gap-1.5 pt-2 border-t border-[#eef2ec] text-[13px]">
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="text-[#5c6b5f] inline-flex items-center gap-1">
                      <CloudSun className="w-3.5 h-3.5 text-[#1b5e3b]" aria-hidden="true" />
                      <span>{pickText(UI_COPY.farm.weatherRainLabel, language)}</span>
                    </dt>
                    <dd className="font-data font-semibold text-[#162019]">
                      {formatNumber(weatherReport.expectedRainfallMm, language)} mm ·{' '}
                      {formatNumber(weatherReport.tempMinC, language)}–
                      {formatNumber(weatherReport.tempMaxC, language)}°C
                    </dd>
                  </div>

                  {primaryMoisture && (
                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="text-[#5c6b5f]">
                        {pickText(primaryMoisture.label, language)}
                      </dt>
                      <dd className="font-data text-right">
                        {primaryMoisture.value !== null && primaryMoisture.value !== undefined ? (
                          <span className="font-semibold text-[#162019]">
                            {formatNumber(primaryMoisture.value, language)}
                            {pickText(primaryMoisture.unit, language)}
                          </span>
                        ) : (
                          <span className="font-semibold text-[#5c6b5f]">
                            {pickText(UI_COPY.farm.sensorUnavailableValue, language)}
                          </span>
                        )}{' '}
                        <span
                          className={`font-sans text-xs font-semibold ${
                            moistureFreshness === 'fresh'
                              ? 'text-[#166534]'
                              : moistureFreshness === 'stale'
                                ? 'text-[#9a4708]'
                                : 'text-[#5c6b5f]'
                          }`}
                        >
                          ({getSensorFreshnessLabel(moistureFreshness, language)}
                          {primaryMoisture.timestamp
                            ? ` · ${formatSensorAge(primaryMoisture.timestamp, language)}`
                            : ''}
                          )
                        </span>
                      </dd>
                    </div>
                  )}

                  {primaryTank && (
                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="text-[#5c6b5f]">{pickText(primaryTank.label, language)}</dt>
                      <dd className="font-data text-right">
                        {primaryTank.value !== null && primaryTank.value !== undefined ? (
                          <span
                            className={`font-semibold ${
                              primaryTank.value === 0 ? 'text-[#b91c1c]' : 'text-[#162019]'
                            }`}
                          >
                            {formatNumber(primaryTank.value, language)}
                            {pickText(primaryTank.unit, language)}
                          </span>
                        ) : (
                          <span className="font-semibold text-[#5c6b5f]">
                            {pickText(UI_COPY.farm.sensorUnavailableValue, language)}
                          </span>
                        )}{' '}
                        <span
                          className={`font-sans text-xs font-semibold ${
                            tankFreshness === 'fresh'
                              ? 'text-[#166534]'
                              : tankFreshness === 'stale'
                                ? 'text-[#9a4708]'
                                : 'text-[#5c6b5f]'
                          }`}
                        >
                          ({getSensorFreshnessLabel(tankFreshness, language)})
                        </span>
                      </dd>
                    </div>
                  )}
                </dl>

                {irrigationAdvice.staleCheckWarning && (
                  <p className="pt-1 text-xs font-medium text-[#9a4708] flex items-start gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong>{pickText(UI_COPY.farm.staleCheckLabel, language)}:</strong>{' '}
                      {pickText(irrigationAdvice.staleCheckWarning, language)}
                    </span>
                  </p>
                )}

                {activeEdits.fieldConditionOverride?.trim() && (
                  <p className="text-xs text-[#425045] pt-0.5">
                    <span className="font-semibold text-[#162019]">
                      {pickText(UI_COPY.home.fieldConditionLabel, language)}:
                    </span>{' '}
                    {effectiveFieldCondition}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Link
                href="/farm#irrigation-schedule"
                className="min-h-[48px] w-full px-4 py-2.5 rounded-lg bg-[#f1f4ee] hover:bg-[#e4ece2] text-[#1b5e3b] font-semibold text-[15px] inline-flex items-center justify-between gap-2 transition-colors"
              >
                <span>{pickText(UI_COPY.home.openIrrigationDetails, language)}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/farm#weather-sensors"
                className="block text-center text-xs font-semibold text-[#425045] hover:text-[#1b5e3b] underline underline-offset-4 py-1"
              >
                {pickText(UI_COPY.farm.weatherSectionTitle, language)}
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Secondary Row: Crop Doctor Scouting Summary + Soil Report Link */}
      <section
        aria-label={pickText(UI_COPY.home.cropDoctorCardTitle, language)}
        className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0">
            {leadIssue.imageSrc ? (
              <div className="w-full sm:w-28 h-36 sm:h-24 rounded-lg overflow-hidden shrink-0 bg-[#e9efea]">
                <ResilientImage
                  src={leadIssue.imageSrc}
                  alt={pickText(leadIssue.imageAlt ?? leadIssue.title, language)}
                  fallbackTitle={pickText(leadIssue.title, language)}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-14 h-14 rounded-lg bg-[#e7f2eb] text-[#1b5e3b] flex items-center justify-center shrink-0">
                <Stethoscope className="w-6 h-6" aria-hidden="true" />
              </div>
            )}

            <div className="min-w-0 space-y-1">
              <p className="text-sm text-[#425045] flex flex-wrap items-center gap-x-2">
                <span className="font-semibold text-[#162019] inline-flex items-center gap-1.5">
                  <Stethoscope className="w-4 h-4 text-[#1b5e3b]" aria-hidden="true" />
                  {pickText(UI_COPY.home.cropDoctorCardTitle, language)}
                </span>
                <span aria-hidden="true" className="text-[#8a998c]">
                  ·
                </span>
                <span className="font-semibold text-[#b91c1c]">
                  {formatNumber(actionWatchCount, language)}{' '}
                  {pickText(UI_COPY.home.highWatchCount, language)}
                </span>
                <span aria-hidden="true" className="text-[#8a998c]">
                  ·
                </span>
                <span>
                  {formatNumber(monitoringCount, language)}{' '}
                  {pickText(UI_COPY.home.monitoringCount, language)}
                </span>
              </p>

              <h3 className="text-lg font-bold text-[#162019]">
                {pickText(leadIssue.title, language)}
              </h3>

              <p className="text-sm text-[#425045] leading-relaxed max-w-2xl">
                {getRiskLevelLabel(leadIssue.riskLevel, language)} ·{' '}
                {getScoutingStatusLabel(leadIssueStatus, language)} ·{' '}
                {pickText(leadIssue.linkedCondition, language)}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-2.5 shrink-0">
            <Link
              href="/crop-doctor#field-checks"
              className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1b5e3b] hover:bg-[#144a2e] text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
            >
              <span>{pickText(UI_COPY.home.openCropDoctorDetails, language)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/farm#soil-report"
              className="min-h-[48px] px-4 py-2.5 rounded-lg bg-[#f8f9f6] hover:bg-[#edf1ea] border border-[#dce2d8] text-[#162019] font-semibold text-[15px] inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
            >
              <Sprout className="w-4 h-4 text-[#1b5e3b]" aria-hidden="true" />
              <span>{pickText(UI_COPY.home.openSoilDetails, language)}</span>
            </Link>
          </div>
        </div>

        {activeEdits.farmerNote && activeEdits.farmerNote.trim().length > 0 && (
          <div className="mt-4 pt-4 border-t border-[#e8ece5] flex items-start gap-2 text-sm text-[#425045]">
            <CheckCircle2 className="w-4 h-4 text-[#1b5e3b] mt-0.5 shrink-0" aria-hidden="true" />
            <p>
              <span className="font-semibold text-[#162019]">
                {pickText(UI_COPY.farm.farmerNoteLabel, language)}:
              </span>{' '}
              {activeEdits.farmerNote}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
