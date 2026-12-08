'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Filter,
  IndianRupee,
  Info,
  MapPin,
  Phone,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useFarmState } from '@/context/FarmStateContext';
import { ProfileLanguageBar } from '@/components/ProfileLanguageBar';
import {
  CROP_FILTER_OPTIONS,
  DEMO_DATE_ISO,
  MANDI_PRICE_RECORDS,
  MANDI_WEEK_DATES,
  MARKET_FILTER_OPTIONS,
  SAMPLE_BUYER_QUOTES,
  UI_COPY,
  formatCurrency,
  formatFreshnessLabel,
  formatIstDate,
  formatNumber,
  formatShortDayMonth,
  formatSignedCurrency,
  getLatestMandiRecordOnOrBefore,
  getMatchingMandiDelta,
  pickText,
  type CropId,
  type MandiPriceRecord,
} from '@/data/demo';

type PlannerErrorKey = 'invalidTargetPrice' | 'invalidPlannedQty' | null;
type CropFilterValue = 'all' | CropId;
type BuyerScope = 'crop' | 'all';

interface DailyTableRow {
  rowKey: string;
  date: string;
  record: MandiPriceRecord | null;
}

export default function MarketsPage() {
  const {
    activeFarm,
    activeEdits,
    language,
    isHydrated,
    resetVersion,
    updateActiveFarmEdits,
  } = useFarmState();
  const { market } = activeFarm;

  // Interactive crop & market filters (default to active farm's crop & primary market; preserved on language switch)
  const [cropFilter, setCropFilter] = useState<CropFilterValue>(activeFarm.cropId);
  const [marketFilter, setMarketFilter] = useState<string>(activeFarm.primaryMarketId);
  const [selectedChartDate, setSelectedChartDate] = useState<string>(DEMO_DATE_ISO);
  const [buyerScope, setBuyerScope] = useState<BuyerScope>('crop');

  // Sale planner state (persisted per farm; draft values preserved on language change)
  const [targetPriceInput, setTargetPriceInput] = useState<string>(
    String(activeEdits.targetPriceOverride ?? market.defaultTargetPrice),
  );
  const [plannedQtyInput, setPlannedQtyInput] = useState<string>(
    String(activeEdits.plannedSaleQuintals ?? market.defaultPlannedQuintals),
  );
  const [marketNoteInput, setMarketNoteInput] = useState<string>(activeEdits.marketNote ?? '');
  const [justSaved, setJustSaved] = useState(false);
  const [plannerError, setPlannerError] = useState<PlannerErrorKey>(null);

  // Re-sync filters & planner ONLY when switching farms, after mount hydration, or on explicit reset — NEVER on language change
  useEffect(() => {
    setCropFilter(activeFarm.cropId);
    setMarketFilter(activeFarm.primaryMarketId);
    setTargetPriceInput(String(activeEdits.targetPriceOverride ?? market.defaultTargetPrice));
    setPlannedQtyInput(String(activeEdits.plannedSaleQuintals ?? market.defaultPlannedQuintals));
    setMarketNoteInput(activeEdits.marketNote ?? '');
    setJustSaved(false);
    setPlannerError(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeFarm.id, isHydrated, resetVersion]);

  const availableMarketOptions = useMemo(() => {
    if (cropFilter === 'all') return MARKET_FILTER_OPTIONS;
    return MARKET_FILTER_OPTIONS.filter((opt) => opt.cropIds.includes(cropFilter));
  }, [cropFilter]);

  function handleCropFilterChange(nextCrop: CropFilterValue) {
    setCropFilter(nextCrop);
    if (nextCrop !== 'all' && marketFilter !== 'all') {
      const stillValid = MARKET_FILTER_OPTIONS.some(
        (m) => m.id === marketFilter && m.cropIds.includes(nextCrop),
      );
      if (!stillValid) {
        setMarketFilter('all');
      }
    }
  }

  // Filtered APMC mandi records on or before demo date (4 Dec 2026)
  const filteredMandiRecords = useMemo(() => {
    return MANDI_PRICE_RECORDS.filter((rec) => {
      if (rec.date > DEMO_DATE_ISO) return false;
      if (cropFilter !== 'all' && rec.cropId !== cropFilter) return false;
      if (marketFilter !== 'all' && rec.marketId !== marketFilter) return false;
      return true;
    }).sort((a, b) => {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      if (a.marketId !== b.marketId) return a.marketId.localeCompare(b.marketId);
      return a.varietyId.localeCompare(b.varietyId);
    });
  }, [cropFilter, marketFilter]);

  // Spotlight record: latest available modal price on or before 4 Dec 2026 for current filter (or primary variety when specific market selected)
  const spotlightRecord = useMemo(() => {
    if (cropFilter === activeFarm.cropId && marketFilter === activeFarm.primaryMarketId) {
      return (
        getLatestMandiRecordOnOrBefore(
          {
            cropId: activeFarm.cropId,
            marketId: activeFarm.primaryMarketId,
            varietyId: activeFarm.primaryVarietyId,
            unitId: activeFarm.primaryUnitId,
          },
          DEMO_DATE_ISO,
        ) ?? filteredMandiRecords[0] ?? null
      );
    }
    return filteredMandiRecords[0] ?? null;
  }, [activeFarm, cropFilter, marketFilter, filteredMandiRecords]);

  const spotlightDelta = useMemo(
    () => (spotlightRecord ? getMatchingMandiDelta(spotlightRecord) : null),
    [spotlightRecord],
  );

  // 7-day chart series strictly for ONE matching (cropId, varietyId, marketId, unitId) so bars never mix mismatched markets/varieties/units
  const chartSeries = useMemo(() => {
    if (!spotlightRecord) return [];
    const byDate = new Map<string, MandiPriceRecord>();
    for (const rec of MANDI_PRICE_RECORDS) {
      if (
        rec.cropId === spotlightRecord.cropId &&
        rec.varietyId === spotlightRecord.varietyId &&
        rec.marketId === spotlightRecord.marketId &&
        rec.unitId === spotlightRecord.unitId
      ) {
        byDate.set(rec.date, rec);
      }
    }
    return MANDI_WEEK_DATES.map((date) => ({
      date,
      record: byDate.get(date) ?? null,
    }));
  }, [spotlightRecord]);

  useEffect(() => {
    if (spotlightRecord) {
      setSelectedChartDate(spotlightRecord.date);
    }
  }, [spotlightRecord?.id]);

  const activeChartSlot =
    chartSeries.find((s) => s.date === selectedChartDate) ??
    chartSeries.find((s) => s.record !== null) ??
    null;

  const reportedChartValues = chartSeries
    .map((s) => s.record)
    .filter((r): r is MandiPriceRecord => r !== null);
  const minChartPrice =
    reportedChartValues.length > 0
      ? Math.min(...reportedChartValues.map((r) => r.minPrice))
      : 0;
  const maxChartPrice =
    reportedChartValues.length > 0
      ? Math.max(...reportedChartValues.map((r) => r.maxPrice))
      : 100;
  const chartMin = Math.max(0, Math.floor((minChartPrice - (maxChartPrice - minChartPrice) * 0.2) / 10) * 10);
  const chartMax = Math.ceil((maxChartPrice + (maxChartPrice - minChartPrice) * 0.15) / 10) * 10;
  const chartSpan = Math.max(20, chartMax - chartMin);

  // Daily history rows: iterate newest-to-oldest across the 7-day calendar window so missing reporting days are ALWAYS explicit
  const dailyHistoryRows = useMemo<DailyTableRow[]>(() => {
    const datesDesc = [...MANDI_WEEK_DATES].reverse();
    const rows: DailyTableRow[] = [];

    for (const date of datesDesc) {
      const dayMatches = filteredMandiRecords.filter((rec) => rec.date === date);
      if (dayMatches.length === 0) {
        rows.push({
          rowKey: `missing-${date}`,
          date,
          record: null,
        });
      } else {
        for (const rec of dayMatches) {
          rows.push({
            rowKey: rec.id,
            date,
            record: rec,
          });
        }
      }
    }

    return rows;
  }, [filteredMandiRecords]);

  // Separate fictional buyer & middleman quotes
  const displayedBuyerQuotes = useMemo(() => {
    if (buyerScope === 'all' || cropFilter === 'all') {
      return SAMPLE_BUYER_QUOTES;
    }
    return SAMPLE_BUYER_QUOTES.filter((b) => b.quote.cropId === cropFilter);
  }, [buyerScope, cropFilter]);

  // Active farm's primary latest mandi price for the sale target calculator (keeps sale planner anchored to the active farmer's quintal rate)
  const farmLatestMandi = useMemo(
    () =>
      getLatestMandiRecordOnOrBefore(
        {
          cropId: activeFarm.cropId,
          marketId: activeFarm.primaryMarketId,
          varietyId: activeFarm.primaryVarietyId,
          unitId: activeFarm.primaryUnitId,
        },
        DEMO_DATE_ISO,
      ),
    [activeFarm],
  );
  const plannerReferenceModal = farmLatestMandi?.modalPrice ?? market.modalPrice;
  const parsedTarget = Number(targetPriceInput) || market.defaultTargetPrice;
  const parsedQty = Number(plannedQtyInput) || market.defaultPlannedQuintals;
  const estimatedGross = plannerReferenceModal * parsedQty;
  const gapToTarget = parsedTarget - plannerReferenceModal;

  function handleSavePlanner(e: React.FormEvent) {
    e.preventDefault();
    const numericTarget = Number(targetPriceInput);
    const numericQty = Number(plannedQtyInput);

    if (!Number.isFinite(numericTarget) || numericTarget < 500 || numericTarget > 20000) {
      setPlannerError('invalidTargetPrice');
      setJustSaved(false);
      return;
    }
    if (!Number.isFinite(numericQty) || numericQty < 1 || numericQty > 1000) {
      setPlannerError('invalidPlannedQty');
      setJustSaved(false);
      return;
    }

    setPlannerError(null);
    updateActiveFarmEdits((prev) => ({
      ...prev,
      targetPriceOverride: Math.round(numericTarget),
      plannedSaleQuintals: Number(numericQty.toFixed(1)),
      marketNote: marketNoteInput.trim(),
    }));
    setJustSaved(true);
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#162019]">
          {pickText(UI_COPY.markets.pageTitle, language)}
        </h1>
        <p className="text-[15px] text-[#425045] max-w-2xl">
          {pickText(UI_COPY.markets.pageSubtitle, language)}
        </p>
      </div>

      <ProfileLanguageBar compact />

      {/* Section 1: APMC Mandi Filters & Latest Available Modal Price (#mandi-prices anchor linked from Home) */}
      <section
        id="mandi-prices"
        aria-labelledby="mandi-prices-heading"
        className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-7 space-y-6"
      >
        {/* Interactive Crop & Market Filters */}
        <div className="space-y-4 pb-5 border-b border-[#e8ece5]">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#162019]">
            <Filter className="w-4 h-4 text-[#1b5e3b]" aria-hidden="true" />
            <span>{pickText(UI_COPY.markets.filtersSectionTitle, language)}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Crop segmented filter */}
            <div>
              <p className="text-sm text-[#5c6b5f] mb-1.5">
                {pickText(UI_COPY.markets.cropFilterLabel, language)}
              </p>
              <div
                role="group"
                aria-label={pickText(UI_COPY.markets.cropFilterLabel, language)}
                className="flex flex-wrap gap-1.5 p-1 bg-[#f1f4ee] border border-[#dce2d8] rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => handleCropFilterChange('all')}
                  aria-pressed={cropFilter === 'all'}
                  className={`min-h-[44px] flex-1 px-3 py-2 rounded-md text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    cropFilter === 'all'
                      ? 'bg-white text-[#162019] border border-[#dce2d8]'
                      : 'text-[#425045] hover:text-[#162019] border border-transparent'
                  }`}
                >
                  {pickText(UI_COPY.markets.allCropsOption, language)}
                </button>
                {CROP_FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleCropFilterChange(opt.id)}
                    aria-pressed={cropFilter === opt.id}
                    className={`min-h-[44px] flex-1 px-3 py-2 rounded-md text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      cropFilter === opt.id
                        ? 'bg-white text-[#162019] border border-[#dce2d8]'
                        : 'text-[#425045] hover:text-[#162019] border border-transparent'
                    }`}
                  >
                    {pickText(opt.label, language)}
                  </button>
                ))}
              </div>
            </div>

            {/* Market select filter */}
            <div>
              <label
                htmlFor="mandi-market-filter"
                className="block text-sm text-[#5c6b5f] mb-1.5"
              >
                {pickText(UI_COPY.markets.marketFilterLabel, language)}
              </label>
              <select
                id="mandi-market-filter"
                value={marketFilter}
                onChange={(e) => setMarketFilter(e.target.value)}
                className="w-full min-h-[52px] px-3.5 py-2.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] text-[15px] font-medium"
              >
                <option value="all">
                  {pickText(UI_COPY.markets.allMarketsOption, language)}
                </option>
                {availableMarketOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {pickText(opt.label, language)} ({pickText(opt.district, language)})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Spotlight Latest Available Modal Price */}
        {spotlightRecord ? (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm text-[#425045] flex flex-wrap items-center gap-x-2">
                  <span className="font-semibold text-[#162019] inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#1b5e3b]" aria-hidden="true" />
                    {pickText(spotlightRecord.market, language)}
                  </span>
                  <span aria-hidden="true" className="text-[#8a998c]">
                    ·
                  </span>
                  <span className="font-data font-semibold text-[#162019]">
                    {formatIstDate(spotlightRecord.date, language)}
                  </span>
                  <span aria-hidden="true" className="text-[#8a998c]">
                    ·
                  </span>
                  <span className="font-semibold text-[#1b5e3b]">
                    {formatFreshnessLabel(spotlightRecord.date, language)}
                  </span>
                </p>
                <h2
                  id="mandi-prices-heading"
                  className="text-xl sm:text-2xl font-bold text-[#162019]"
                >
                  {pickText(spotlightRecord.crop, language)} —{' '}
                  {pickText(spotlightRecord.variety, language)}
                </h2>
                <p className="text-sm text-[#5c6b5f]">
                  {pickText(UI_COPY.markets.latestAvailableNote, language)} ·{' '}
                  {pickText(spotlightRecord.unit, language)}
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-sm text-[#5c6b5f]">
                  {pickText(UI_COPY.markets.modalPriceLabel, language)}
                </p>
                <p className="text-3xl sm:text-4xl font-bold font-data text-[#162019] tracking-tight">
                  {formatCurrency(spotlightRecord.modalPrice, language)}
                  <span className="text-base font-sans font-medium text-[#425045] ml-1.5">
                    {pickText(spotlightRecord.unitShort, language)}
                  </span>
                </p>
                {spotlightDelta ? (
                  <p
                    className={`mt-1 text-sm font-medium inline-flex sm:justify-end items-center gap-1 ${
                      spotlightDelta.delta >= 0 ? 'text-[#166534]' : 'text-[#b91c1c]'
                    }`}
                  >
                    {spotlightDelta.delta >= 0 ? (
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span className="font-data">
                      {formatSignedCurrency(spotlightDelta.delta, language)}
                    </span>
                    <span className="text-[#5c6b5f] font-normal">
                      ({pickText(UI_COPY.markets.comparedWithDate, language)}{' '}
                      <span className="font-data">
                        {formatShortDayMonth(spotlightDelta.comparedDate, language)}
                      </span>
                      )
                    </span>
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-[#5c6b5f]">
                    {pickText(UI_COPY.markets.noPriorMatch, language)}
                  </p>
                )}
              </div>
            </div>

            {/* Min, Modal, Max & Arrivals strip */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[#dce2d8]">
              <div>
                <dt className="text-sm text-[#5c6b5f]">
                  {pickText(UI_COPY.markets.rangeLabel, language)}
                </dt>
                <dd className="mt-1 text-lg font-semibold font-data text-[#162019]">
                  {formatCurrency(spotlightRecord.minPrice, language)} –{' '}
                  {formatCurrency(spotlightRecord.maxPrice, language)}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-[#5c6b5f]">
                  {pickText(UI_COPY.markets.arrivalsLabel, language)}
                </dt>
                <dd className="mt-1 text-lg font-semibold font-data text-[#162019]">
                  {formatNumber(spotlightRecord.arrivalsTonnes, language)}{' '}
                  <span className="font-sans text-sm font-normal text-[#425045]">
                    {pickText(UI_COPY.units.tonnes, language)}
                  </span>
                </dd>
              </div>

              <div>
                <dt className="text-sm text-[#5c6b5f]">
                  {pickText(UI_COPY.markets.unitCol, language)}
                </dt>
                <dd className="mt-1 text-[15px] font-semibold text-[#162019]">
                  {pickText(spotlightRecord.unit, language)}
                </dd>
              </div>
            </dl>

            {/* Clear explanation of Modal Price */}
            <div className="pt-4 border-t border-[#e8ece5] flex items-start gap-2.5 text-sm text-[#425045]">
              <Info className="w-4 h-4 text-[#1b5e3b] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <span className="font-semibold text-[#162019]">
                  {pickText(UI_COPY.markets.modalExplanationTitle, language)}
                </span>{' '}
                {pickText(UI_COPY.markets.modalExplanationBody, language)}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#5c6b5f]">
            {pickText(UI_COPY.markets.missingDayLabel, language)}
          </p>
        )}
      </section>

      {/* Section 2: 7-Day Matching Series Chart + Farm Sale Target Planner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section
          id="price-trend"
          aria-labelledby="price-trend-heading"
          className="lg:col-span-7 bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-6 space-y-5"
        >
          {spotlightRecord && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 id="price-trend-heading" className="text-xl font-bold text-[#162019]">
                    {pickText(UI_COPY.markets.trendSectionTitle, language)}
                  </h2>
                  <p className="text-sm text-[#5c6b5f]">
                    {pickText(spotlightRecord.market, language)} ·{' '}
                    {pickText(spotlightRecord.crop, language)} (
                    {pickText(spotlightRecord.variety, language)}) ·{' '}
                    {pickText(spotlightRecord.unit, language)}
                  </p>
                </div>
                {activeChartSlot && (
                  <div className="text-sm font-data text-[#162019] font-semibold">
                    {formatIstDate(activeChartSlot.date, language)} ·{' '}
                    {activeChartSlot.record
                      ? formatCurrency(activeChartSlot.record.modalPrice, language)
                      : pickText(UI_COPY.markets.missingDayShort, language)}
                  </div>
                )}
              </div>

              {/* 7-day interactive bar selector including explicit missing reporting days */}
              <div
                role="group"
                aria-label={pickText(UI_COPY.markets.trendSectionTitle, language)}
                className="grid grid-cols-7 gap-2 items-end h-52 pt-4"
              >
                {chartSeries.map((slot) => {
                  const isSelected = slot.date === (activeChartSlot?.date ?? selectedChartDate);
                  if (!slot.record) {
                    return (
                      <button
                        key={slot.date}
                        type="button"
                        onClick={() => setSelectedChartDate(slot.date)}
                        aria-pressed={isSelected}
                        className="h-full flex flex-col items-center justify-end gap-2 cursor-pointer focus-visible:rounded-md"
                      >
                        <span className="text-[11px] font-data text-[#8a998c]">—</span>
                        <div className="w-full flex-1 flex items-end">
                          <div
                            className={`w-full h-8 rounded-t-md border border-dashed ${
                              isSelected
                                ? 'border-[#9a4708] bg-[#fef7ec]'
                                : 'border-[#cfd6cc] bg-[#f8f9f6]'
                            }`}
                          />
                        </div>
                        <span
                          className={`text-[11px] sm:text-xs whitespace-nowrap ${
                            isSelected ? 'font-semibold text-[#9a4708]' : 'text-[#8a998c]'
                          }`}
                        >
                          {formatShortDayMonth(slot.date, language)}
                        </span>
                      </button>
                    );
                  }

                  const heightPct = Math.max(
                    24,
                    Math.round(((slot.record.modalPrice - chartMin) / chartSpan) * 100),
                  );
                  return (
                    <button
                      key={slot.date}
                      type="button"
                      onClick={() => setSelectedChartDate(slot.date)}
                      aria-pressed={isSelected}
                      className="h-full flex flex-col items-center justify-end gap-2 group cursor-pointer focus-visible:rounded-md"
                    >
                      <span
                        className={`text-[11px] sm:text-xs font-data transition-colors ${
                          isSelected ? 'text-[#1b5e3b] font-semibold' : 'text-[#5c6b5f]'
                        }`}
                      >
                        {formatNumber(slot.record.modalPrice, language)}
                      </span>
                      <div className="w-full flex-1 flex items-end">
                        <div
                          style={{ height: `${heightPct}%` }}
                          className={`w-full rounded-t-md transition-colors ${
                            isSelected
                              ? 'bg-[#1b5e3b]'
                              : 'bg-[#cfdcd1] group-hover:bg-[#9db9a3]'
                          }`}
                        />
                      </div>
                      <span
                        className={`text-[11px] sm:text-xs whitespace-nowrap ${
                          isSelected ? 'font-semibold text-[#162019]' : 'text-[#5c6b5f]'
                        }`}
                      >
                        {formatShortDayMonth(slot.date, language)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Day Readout */}
              {activeChartSlot && (
                <div className="pt-4 border-t border-[#e8ece5]">
                  {activeChartSlot.record ? (
                    <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                      <div>
                        <dt className="text-[#5c6b5f]">
                          {pickText(UI_COPY.markets.dateCol, language)}
                        </dt>
                        <dd className="font-data font-semibold text-[#162019]">
                          {formatIstDate(activeChartSlot.record.date, language)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#5c6b5f]">
                          {pickText(UI_COPY.markets.modalCol, language)}
                        </dt>
                        <dd className="font-data font-semibold text-[#1b5e3b]">
                          {formatCurrency(activeChartSlot.record.modalPrice, language)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#5c6b5f]">
                          {pickText(UI_COPY.markets.rangeCol, language)}
                        </dt>
                        <dd className="font-data font-semibold text-[#162019]">
                          {formatCurrency(activeChartSlot.record.minPrice, language)}–
                          {formatCurrency(activeChartSlot.record.maxPrice, language)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#5c6b5f]">
                          {pickText(UI_COPY.markets.arrivalsLabel, language)}
                        </dt>
                        <dd className="font-data font-semibold text-[#162019]">
                          {formatNumber(activeChartSlot.record.arrivalsTonnes, language)}{' '}
                          {pickText(UI_COPY.units.tonnes, language)}
                        </dd>
                      </div>
                    </dl>
                  ) : (
                    <p className="text-sm font-medium text-[#9a4708]">
                      <span className="font-data font-semibold">
                        {formatIstDate(activeChartSlot.date, language)}
                      </span>{' '}
                      · {pickText(UI_COPY.markets.missingDayLabel, language)}
                    </p>
                  )}
                </div>
              )}
            </>
          )}
        </section>

        {/* Farm-Specific Sale Target & Quote Note */}
        <section
          id="sale-planner"
          aria-labelledby="sale-planner-heading"
          className="lg:col-span-5 bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-6 space-y-5"
        >
          <div>
            <h2
              id="sale-planner-heading"
              className="text-xl font-bold text-[#162019] inline-flex items-center gap-2"
            >
              <TrendingUp className="w-5 h-5 text-[#1b5e3b]" aria-hidden="true" />
              <span>{pickText(UI_COPY.markets.plannerTitle, language)}</span>
            </h2>
            <p className="mt-1 text-sm text-[#5c6b5f]">
              {pickText(activeFarm.farmerName, language)} ·{' '}
              {pickText(UI_COPY.markets.plannerDesc, language)}
            </p>
          </div>

          <form onSubmit={handleSavePlanner} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="target-price-input"
                className="block text-sm font-semibold text-[#162019] mb-1.5"
              >
                {pickText(UI_COPY.markets.targetPriceInput, language)}
              </label>
              <input
                id="target-price-input"
                type="number"
                inputMode="numeric"
                value={targetPriceInput}
                onChange={(e) => {
                  setTargetPriceInput(e.target.value);
                  setJustSaved(false);
                  if (plannerError === 'invalidTargetPrice') setPlannerError(null);
                }}
                aria-invalid={plannerError === 'invalidTargetPrice'}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] font-data text-base"
              />
            </div>

            <div>
              <label
                htmlFor="planned-qty-input"
                className="block text-sm font-semibold text-[#162019] mb-1.5"
              >
                {pickText(UI_COPY.markets.plannedQtyInput, language)}
              </label>
              <input
                id="planned-qty-input"
                type="number"
                inputMode="decimal"
                value={plannedQtyInput}
                onChange={(e) => {
                  setPlannedQtyInput(e.target.value);
                  setJustSaved(false);
                  if (plannerError === 'invalidPlannedQty') setPlannerError(null);
                }}
                aria-invalid={plannerError === 'invalidPlannedQty'}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] font-data text-base"
              />
            </div>

            <div>
              <label
                htmlFor="market-note-input"
                className="block text-sm font-semibold text-[#162019] mb-1.5"
              >
                {pickText(UI_COPY.markets.marketNoteInput, language)}
              </label>
              <textarea
                id="market-note-input"
                rows={2}
                value={marketNoteInput}
                placeholder={pickText(UI_COPY.markets.marketNotePlaceholder, language)}
                onChange={(e) => {
                  setMarketNoteInput(e.target.value);
                  setJustSaved(false);
                }}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] text-[15px]"
              />
            </div>

            {plannerError && (
              <p
                role="alert"
                className="text-sm font-semibold text-[#b91c1c] flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{pickText(UI_COPY.errors[plannerError], language)}</span>
              </p>
            )}

            <div className="pt-3 border-t border-[#e8ece5] space-y-1.5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#425045]">
                  {pickText(UI_COPY.markets.estGrossValue, language)}
                </span>
                <span className="font-data text-base font-bold text-[#162019]">
                  {formatCurrency(estimatedGross, language)}
                </span>
              </div>
              <p
                className={`font-medium ${
                  gapToTarget <= 0 ? 'text-[#166534]' : 'text-[#9a4708]'
                }`}
              >
                {gapToTarget <= 0
                  ? pickText(UI_COPY.markets.targetGapMet, language)
                  : `${formatCurrency(gapToTarget, language)} ${pickText(market.unitShort, language)} ${pickText(UI_COPY.markets.targetGapAbove, language)}`}
              </p>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="submit"
                className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1b5e3b] hover:bg-[#144a2e] text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <IndianRupee className="w-4 h-4" aria-hidden="true" />
                <span>{pickText(UI_COPY.markets.saveButton, language)}</span>
              </button>

              {justSaved && (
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
      </div>

      {/* Section 3: Daily APMC Mandi Price History (showing missing reporting days & matching-only price changes) */}
      <section
        id="daily-history"
        aria-labelledby="daily-history-heading"
        className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-6 space-y-4"
      >
        <div className="space-y-1">
          <h2 id="daily-history-heading" className="text-xl font-bold text-[#162019]">
            {pickText(UI_COPY.markets.dailyHistoryTitle, language)}
          </h2>
          <p className="text-sm text-[#425045]">
            {pickText(UI_COPY.markets.comparisonRuleNote, language)}
          </p>
        </div>

        {/* Mobile single-column daily history list */}
        <div className="lg:hidden divide-y divide-[#e8ece5]">
          {dailyHistoryRows.map((row) => {
            if (!row.record) {
              return (
                <div key={row.rowKey} className="py-3.5 space-y-1">
                  <p className="font-data text-sm font-semibold text-[#162019]">
                    {formatIstDate(row.date, language)}
                  </p>
                  <p className="text-sm text-[#9a4708]">
                    {pickText(UI_COPY.markets.missingDayLabel, language)}
                  </p>
                </div>
              );
            }
            const deltaInfo = getMatchingMandiDelta(row.record);
            return (
              <div key={row.rowKey} className="py-4 space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-data text-sm font-semibold text-[#162019]">
                    {formatIstDate(row.record.date, language)}
                  </span>
                  <span className="font-data text-lg font-bold text-[#1b5e3b]">
                    {formatCurrency(row.record.modalPrice, language)}
                    <span className="font-sans text-xs font-normal text-[#425045] ml-1">
                      {pickText(row.record.unitShort, language)}
                    </span>
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#162019]">
                  {pickText(row.record.market, language)} · {pickText(row.record.crop, language)} (
                  {pickText(row.record.variety, language)})
                </p>
                <p className="text-sm text-[#425045]">
                  {pickText(UI_COPY.markets.minCol, language)}–
                  {pickText(UI_COPY.markets.maxCol, language)}:{' '}
                  <span className="font-data">
                    {formatCurrency(row.record.minPrice, language)} –{' '}
                    {formatCurrency(row.record.maxPrice, language)}
                  </span>{' '}
                  · {pickText(row.record.unit, language)}
                </p>
                <p className="text-sm">
                  {deltaInfo ? (
                    <span
                      className={`font-data font-semibold ${
                        deltaInfo.delta >= 0 ? 'text-[#166534]' : 'text-[#b91c1c]'
                      }`}
                    >
                      {formatSignedCurrency(deltaInfo.delta, language)}{' '}
                      <span className="font-sans font-normal text-[#5c6b5f]">
                        ({pickText(UI_COPY.markets.comparedWithDate, language)}{' '}
                        {formatShortDayMonth(deltaInfo.comparedDate, language)})
                      </span>
                    </span>
                  ) : (
                    <span className="text-[#5c6b5f]">
                      {pickText(UI_COPY.markets.noPriorMatch, language)}
                    </span>
                  )}
                </p>
              </div>
            );
          })}
        </div>

        {/* Desktop aligned daily history table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#dce2d8] text-sm text-[#5c6b5f]">
                <th className="py-3 pr-3 font-semibold">
                  {pickText(UI_COPY.markets.dateCol, language)}
                </th>
                <th className="py-3 px-3 font-semibold">
                  {pickText(UI_COPY.markets.mandiCol, language)}
                </th>
                <th className="py-3 px-3 font-semibold">
                  {pickText(UI_COPY.markets.cropCol, language)} ·{' '}
                  {pickText(UI_COPY.markets.varietyCol, language)}
                </th>
                <th className="py-3 px-3 font-semibold">
                  {pickText(UI_COPY.markets.unitCol, language)}
                </th>
                <th className="py-3 px-3 font-semibold text-right">
                  {pickText(UI_COPY.markets.minCol, language)}
                </th>
                <th className="py-3 px-3 font-semibold text-right">
                  {pickText(UI_COPY.markets.modalCol, language)}
                </th>
                <th className="py-3 px-3 font-semibold text-right">
                  {pickText(UI_COPY.markets.maxCol, language)}
                </th>
                <th className="py-3 pl-3 font-semibold text-right">
                  {pickText(UI_COPY.markets.changeCol, language)}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e8ece5] text-sm">
              {dailyHistoryRows.map((row) => {
                if (!row.record) {
                  return (
                    <tr key={row.rowKey} className="bg-[#fafbf9]">
                      <td className="py-3 pr-3 font-data font-semibold text-[#162019] whitespace-nowrap">
                        {formatIstDate(row.date, language)}
                      </td>
                      <td colSpan={7} className="py-3 px-3 text-[#9a4708] font-medium">
                        {pickText(UI_COPY.markets.missingDayLabel, language)}
                      </td>
                    </tr>
                  );
                }

                const deltaInfo = getMatchingMandiDelta(row.record);
                return (
                  <tr key={row.rowKey} className="hover:bg-[#f8f9f6]">
                    <td className="py-3 pr-3 font-data text-[#162019] whitespace-nowrap">
                      {formatIstDate(row.record.date, language)}
                    </td>
                    <td className="py-3 px-3 font-semibold text-[#162019]">
                      {pickText(row.record.market, language)}
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-medium text-[#162019]">
                        {pickText(row.record.crop, language)}
                      </div>
                      <div className="text-xs text-[#5c6b5f]">
                        {pickText(row.record.variety, language)}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-[#425045] whitespace-nowrap">
                      {pickText(row.record.unit, language)}
                    </td>
                    <td className="py-3 px-3 text-right font-data text-[#425045]">
                      {formatCurrency(row.record.minPrice, language)}
                    </td>
                    <td className="py-3 px-3 text-right font-data font-bold text-[#1b5e3b]">
                      {formatCurrency(row.record.modalPrice, language)}
                    </td>
                    <td className="py-3 px-3 text-right font-data text-[#425045]">
                      {formatCurrency(row.record.maxPrice, language)}
                    </td>
                    <td className="py-3 pl-3 text-right whitespace-nowrap">
                      {deltaInfo ? (
                        <div>
                          <span
                            className={`font-data font-semibold ${
                              deltaInfo.delta >= 0 ? 'text-[#166534]' : 'text-[#b91c1c]'
                            }`}
                          >
                            {formatSignedCurrency(deltaInfo.delta, language)}
                          </span>
                          <div className="text-xs text-[#5c6b5f]">
                            {pickText(UI_COPY.markets.comparedWithDate, language)}{' '}
                            <span className="font-data">
                              {formatShortDayMonth(deltaInfo.comparedDate, language)}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs text-[#5c6b5f]">
                          {pickText(UI_COPY.markets.noPriorMatch, language)}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 4: SEPARATE Fictional Buyer & Middleman Quotes (#buyer-quotes) */}
      <section
        id="buyer-quotes"
        aria-labelledby="buyer-quotes-heading"
        className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-7 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <h2
              id="buyer-quotes-heading"
              className="text-xl font-bold text-[#162019] inline-flex items-center gap-2"
            >
              <Users className="w-5 h-5 text-[#1b5e3b]" aria-hidden="true" />
              <span>{pickText(UI_COPY.markets.buyerSectionTitle, language)}</span>
            </h2>
            <p className="text-sm text-[#425045] max-w-3xl">
              {pickText(UI_COPY.markets.buyerSectionSeparationNotice, language)}
            </p>
          </div>

          {/* Buyer scope toggle */}
          <div
            role="group"
            aria-label={pickText(UI_COPY.markets.buyerSectionTitle, language)}
            className="flex items-center gap-1 p-1 bg-[#f1f4ee] border border-[#dce2d8] rounded-lg shrink-0 self-start"
          >
            <button
              type="button"
              onClick={() => setBuyerScope('crop')}
              aria-pressed={buyerScope === 'crop'}
              className={`min-h-[40px] px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                buyerScope === 'crop'
                  ? 'bg-white text-[#162019] border border-[#dce2d8]'
                  : 'text-[#425045] hover:text-[#162019] border border-transparent'
              }`}
            >
              {pickText(UI_COPY.markets.buyerFilterCrop, language)}
            </button>
            <button
              type="button"
              onClick={() => setBuyerScope('all')}
              aria-pressed={buyerScope === 'all'}
              className={`min-h-[40px] px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                buyerScope === 'all'
                  ? 'bg-white text-[#162019] border border-[#dce2d8]'
                  : 'text-[#425045] hover:text-[#162019] border border-transparent'
              }`}
            >
              {pickText(UI_COPY.markets.buyerFilterAll, language)}
            </button>
          </div>
        </div>

        {/* Hairline-divided buyer & middleman records (zero-pill, separate from APMC mandi table) */}
        <div className="divide-y divide-[#e8ece5] border-t border-[#e8ece5]">
          {displayedBuyerQuotes.map((buyer) => (
            <article
              key={buyer.id}
              className="py-5 first:pt-4 last:pb-1 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
            >
              <div className="lg:col-span-7 space-y-2">
                <p className="text-sm text-[#425045] flex flex-wrap items-center gap-x-2">
                  <span className="font-semibold text-[#9a4708]">
                    {pickText(UI_COPY.markets.buyerQuoteLabel, language)}
                  </span>
                  <span aria-hidden="true" className="text-[#8a998c]">
                    ·
                  </span>
                  <span>
                    {pickText(UI_COPY.markets.buyerRoleLabel, language)}:{' '}
                    <strong className="text-[#162019]">{pickText(buyer.role, language)}</strong>
                  </span>
                </p>

                <div>
                  <h3 className="text-lg font-bold text-[#162019]">
                    {pickText(buyer.name, language)}
                  </h3>
                  <p className="text-sm text-[#425045]">
                    {pickText(buyer.businessName, language)}
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm pt-1">
                  <div>
                    <dt className="text-[#5c6b5f]">
                      {pickText(UI_COPY.markets.buyerMarketServedLabel, language)}
                    </dt>
                    <dd className="font-medium text-[#162019]">
                      {pickText(buyer.marketServed, language)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5c6b5f]">
                      {pickText(UI_COPY.markets.buyerCropsPurchasedLabel, language)}
                    </dt>
                    <dd className="font-medium text-[#162019]">
                      {buyer.cropsPurchased.map((c) => pickText(c, language)).join(', ')}
                    </dd>
                  </div>
                </dl>

                <p className="text-sm text-[#425045] flex flex-wrap items-center gap-x-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 font-data font-semibold text-[#162019]">
                    <Phone className="w-3.5 h-3.5 text-[#5c6b5f]" aria-hidden="true" />
                    {buyer.maskedPhone}
                  </span>
                  <span aria-hidden="true" className="text-[#8a998c]">
                    ·
                  </span>
                  <span className="text-[#5c6b5f]">
                    {pickText(buyer.sampleContactLabel, language)}
                  </span>
                </p>
              </div>

              {/* Separate Buyer Quote Offer Box (clean hairline border, unnested) */}
              <div className="lg:col-span-5 lg:text-right space-y-1.5 lg:border-l lg:border-[#e8ece5] lg:pl-6">
                <p className="text-sm font-semibold text-[#9a4708]">
                  {pickText(UI_COPY.markets.buyerQuoteLabel, language)} ·{' '}
                  {pickText(buyer.quote.crop, language)} ({pickText(buyer.quote.variety, language)})
                </p>
                <p className="text-2xl font-bold font-data text-[#162019]">
                  {formatCurrency(buyer.quote.price, language)}
                  <span className="text-sm font-sans font-medium text-[#425045] ml-1.5">
                    {pickText(buyer.quote.unitShort, language)}
                  </span>
                </p>
                <p className="text-sm text-[#425045]">
                  {pickText(UI_COPY.markets.buyerQuoteDateLabel, language)}:{' '}
                  <span className="font-data font-semibold text-[#162019]">
                    {formatIstDate(buyer.quote.date, language)}
                  </span>{' '}
                  · {pickText(buyer.quote.unit, language)}
                </p>
                <p className="text-sm text-[#5c6b5f] leading-relaxed">
                  {pickText(buyer.quote.note, language)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
