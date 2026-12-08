'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckSquare,
  ClipboardList,
  FlaskConical,
  Image as ImageIcon,
  Info,
  Plus,
  ShieldCheck,
  Square,
  Stethoscope,
  Trash2,
  X,
} from 'lucide-react';
import { useFarmState } from '@/context/FarmStateContext';
import { ProfileLanguageBar } from '@/components/ProfileLanguageBar';
import { ResilientImage } from '@/components/ResilientImage';
import {
  CONFIRMED_CROP_OPTIONS,
  CROP_DOCTOR_DEMO_CASES,
  DEMO_DATE_ISO,
  FARM_IDS,
  UI_COPY,
  evaluateFertilizerPlan,
  formatFreshnessLabel,
  formatIstDate,
  formatNumber,
  getCategoryLabel,
  getCropDoctorDemoCase,
  getCropStageOption,
  getFarmById,
  getRiskLevelLabel,
  getScoutingStatusLabel,
  pickText,
  resolveEffectiveFarmInputs,
  type ConfirmedCropOption,
  type CropDoctorDemoCaseId,
  type RiskLevel,
  type ScoutingStatus,
} from '@/data/demo';

type FilterStatus = 'all' | ScoutingStatus;
type ObservationErrorKey = 'emptyObservationNote' | null;
type PhotoFeedbackKind = 'unsupportedPhotoFileType' | 'photoSelectionCanceled' | null;

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

const ALLOWED_IMAGE_EXTENSIONS = /\.(jpe?g|png|webp|gif)$/i;

function riskTextColor(level: RiskLevel): string {
  switch (level) {
    case 'high':
      return 'text-[#b91c1c]';
    case 'moderate':
      return 'text-[#9a4708]';
    case 'low':
      return 'text-[#166534]';
  }
}

function demoCaseToneText(tone: 'attention' | 'healthy' | 'retake' | 'invalid'): string {
  switch (tone) {
    case 'attention':
      return 'text-[#9a4708]';
    case 'healthy':
      return 'text-[#166534]';
    case 'retake':
      return 'text-[#9a4708]';
    case 'invalid':
      return 'text-[#b91c1c]';
  }
}

export default function CropDoctorPage() {
  const {
    activeFarm,
    activeEdits,
    editsByFarm,
    language,
    setIssueStatus,
    toggleSymptomChecked,
    addFieldObservation,
    removeFieldObservation,
  } = useFarmState();

  // Simulated Crop Doctor state (preserved across language switches; image kept strictly in browser memory)
  const [selectedCaseId, setSelectedCaseId] =
    useState<CropDoctorDemoCaseId>('case-tomato-leaf-spot');
  const [confirmedCrop, setConfirmedCrop] = useState<ConfirmedCropOption>('crop-tomato');
  const [localPhotoUrl, setLocalPhotoUrl] = useState<string | null>(null);
  const [localPhotoName, setLocalPhotoName] = useState<string | null>(null);
  const [bundledPreviewCaseId, setBundledPreviewCaseId] =
    useState<CropDoctorDemoCaseId>('case-tomato-leaf-spot');
  const [photoFeedback, setPhotoFeedback] = useState<PhotoFeedbackKind>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const pickerOpenRef = useRef(false);
  const localPhotoUrlRef = useRef<string | null>(null);

  // Keep ref synced for clean object URL revocation on unmount
  useEffect(() => {
    localPhotoUrlRef.current = localPhotoUrl;
  }, [localPhotoUrl]);

  useEffect(() => {
    return () => {
      if (localPhotoUrlRef.current) {
        URL.revokeObjectURL(localPhotoUrlRef.current);
      }
    };
  }, []);

  // Detect canceled file picker natively via input 'cancel' event + focus fallback
  useEffect(() => {
    const inputEl = fileInputRef.current;
    if (!inputEl) return;

    const handleNativeCancel = () => {
      if (pickerOpenRef.current) {
        pickerOpenRef.current = false;
        setPhotoFeedback('photoSelectionCanceled');
      }
    };

    const handleWindowFocus = () => {
      if (!pickerOpenRef.current) return;
      window.setTimeout(() => {
        if (pickerOpenRef.current) {
          pickerOpenRef.current = false;
          setPhotoFeedback('photoSelectionCanceled');
        }
      }, 300);
    };

    inputEl.addEventListener('cancel', handleNativeCancel);
    window.addEventListener('focus', handleWindowFocus);
    return () => {
      inputEl.removeEventListener('cancel', handleNativeCancel);
      window.removeEventListener('focus', handleWindowFocus);
    };
  }, []);

  const selectedCase = useMemo(() => getCropDoctorDemoCase(selectedCaseId), [selectedCaseId]);
  const bundledPreviewCase = useMemo(
    () => getCropDoctorDemoCase(bundledPreviewCaseId),
    [bundledPreviewCaseId],
  );

  // For tomato leaf-spot nutrition guidance, compute live from stored soil report & crop stage
  const nutritionFarm = useMemo(
    () =>
      activeFarm.cropId === 'crop-tomato' ? activeFarm : getFarmById(FARM_IDS.LAKSHMI),
    [activeFarm],
  );
  const nutritionFarmEdits = editsByFarm[nutritionFarm.id];
  const nutritionInputs = useMemo(
    () => resolveEffectiveFarmInputs(nutritionFarm, nutritionFarmEdits),
    [nutritionFarm, nutritionFarmEdits],
  );
  const nutritionEval = useMemo(
    () => evaluateFertilizerPlan(nutritionFarm, nutritionInputs),
    [nutritionFarm, nutritionInputs],
  );
  const nutritionStageOption = nutritionInputs.cropStageId
    ? getCropStageOption(nutritionFarm, nutritionInputs.cropStageId)
    : null;

  function handleOpenFilePicker() {
    setPhotoFeedback(null);
    pickerOpenRef.current = true;
    fileInputRef.current?.click();
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    pickerOpenRef.current = false;
    const file = e.target.files?.[0];
    // Reset input value so picking the same file or canceling again triggers cleanly
    e.target.value = '';

    if (!file) {
      setPhotoFeedback('photoSelectionCanceled');
      return;
    }

    const validMime = file.type ? ALLOWED_IMAGE_MIME_TYPES.has(file.type.toLowerCase()) : false;
    const validExt = ALLOWED_IMAGE_EXTENSIONS.test(file.name);

    if (!validMime && !validExt) {
      setPhotoFeedback('unsupportedPhotoFileType');
      return;
    }

    // Revoke previous browser-memory object URL before creating a new one (no upload)
    if (localPhotoUrl) {
      URL.revokeObjectURL(localPhotoUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    setLocalPhotoUrl(objectUrl);
    setLocalPhotoName(file.name);
    setPhotoFeedback(null);
  }

  function handleClearLocalPhoto() {
    if (localPhotoUrl) {
      URL.revokeObjectURL(localPhotoUrl);
    }
    setLocalPhotoUrl(null);
    setLocalPhotoName(null);
    setPhotoFeedback(null);
  }

  function handleSelectBundledExample(caseId: CropDoctorDemoCaseId) {
    if (localPhotoUrl) {
      URL.revokeObjectURL(localPhotoUrl);
      setLocalPhotoUrl(null);
      setLocalPhotoName(null);
    }
    const chosen = getCropDoctorDemoCase(caseId);
    setBundledPreviewCaseId(caseId);
    setSelectedCaseId(caseId);
    setConfirmedCrop(chosen.defaultConfirmedCrop);
    setPhotoFeedback(null);
  }

  function handleSelectDemoCase(caseId: CropDoctorDemoCaseId) {
    setSelectedCaseId(caseId);
    if (!localPhotoUrl) {
      setBundledPreviewCaseId(caseId);
    }
  }

  const cropDiffersFromCase =
    (selectedCaseId === 'case-tomato-leaf-spot' && confirmedCrop !== 'crop-tomato') ||
    (selectedCaseId === 'case-ragi-healthy' && confirmedCrop !== 'crop-ragi');

  // Existing Active Crop Field Checks & Scouting Notebook state
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [obsNote, setObsNote] = useState('');
  const [obsSeverity, setObsSeverity] = useState<RiskLevel>('moderate');
  const [obsError, setObsError] = useState<ObservationErrorKey>(null);

  const enrichedIssues = activeFarm.cropDoctorIssues.map((issue) => ({
    issue,
    status: activeEdits.issueStatusOverrides[issue.id] ?? issue.defaultStatus,
    checkedSymptoms: activeEdits.checkedSymptomsByIssue[issue.id] ?? [],
  }));

  const filteredIssues =
    filter === 'all'
      ? enrichedIssues
      : enrichedIssues.filter((entry) => entry.status === filter);

  function handleAddObservation(e: React.FormEvent) {
    e.preventDefault();
    if (!obsNote.trim()) {
      setObsError('emptyObservationNote');
      return;
    }
    setObsError(null);
    addFieldObservation({
      date: DEMO_DATE_ISO,
      note: obsNote.trim(),
      severity: obsSeverity,
    });
    setObsNote('');
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#162019]">
          {pickText(UI_COPY.cropDoctor.pageTitle, language)}
        </h1>
        <p className="text-[15px] text-[#425045] max-w-2xl">
          {pickText(UI_COPY.cropDoctor.pageSubtitle, language)}
        </p>
      </div>

      <ProfileLanguageBar compact />

      {/* Section 1: Simulated Crop Doctor (Local Browser-Memory Preview + Bundled Examples + Demo Case Selector) */}
      <section
        id="simulated-crop-doctor"
        aria-labelledby="simulated-crop-doctor-heading"
        className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-7 space-y-6"
      >
        <div className="space-y-1.5">
          <h2
            id="simulated-crop-doctor-heading"
            className="text-xl font-bold text-[#162019] inline-flex items-center gap-2"
          >
            <Camera className="w-5 h-5 text-[#1b5e3b]" aria-hidden="true" />
            <span>{pickText(UI_COPY.cropDoctor.simSectionTitle, language)}</span>
          </h2>
          <p className="text-[15px] text-[#425045]">
            {pickText(UI_COPY.cropDoctor.simSectionSubtitle, language)}
          </p>
          <p className="text-sm text-[#425045] bg-[#f8f9f6] border border-[#dce2d8] rounded-lg px-3.5 py-2.5 flex items-start gap-2">
            <Info className="w-4 h-4 text-[#1b5e3b] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{pickText(UI_COPY.cropDoctor.simLocalMemoryNotice, language)}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Local Photo Picker, Browser-Only Preview & Bundled Example Selector */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#162019]">
                  {pickText(UI_COPY.cropDoctor.simPreviewTitle, language)}
                </h3>
                {localPhotoUrl && (
                  <button
                    type="button"
                    onClick={handleClearLocalPhoto}
                    className="min-h-[36px] px-2.5 py-1 rounded-md text-xs font-semibold text-[#b91c1c] hover:bg-[#fef2f2] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{pickText(UI_COPY.cropDoctor.simClearLocalPhotoBtn, language)}</span>
                  </button>
                )}
              </div>

              <div className="rounded-xl overflow-hidden border border-[#dce2d8] bg-[#eef2ec] aspect-[4/3]">
                {localPhotoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={localPhotoUrl}
                    alt={localPhotoName ?? pickText(UI_COPY.cropDoctor.simLocalFileTag, language)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ResilientImage
                    src={bundledPreviewCase.bundledImageSrc}
                    alt={pickText(bundledPreviewCase.bundledImageAlt, language)}
                    fallbackTitle={pickText(bundledPreviewCase.selectorLabel, language)}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <p className="text-xs text-[#5c6b5f]">
                {localPhotoUrl ? (
                  <>
                    <strong className="text-[#162019]">
                      {pickText(UI_COPY.cropDoctor.simLocalFileTag, language)}
                    </strong>
                    {localPhotoName ? ` · ${localPhotoName}` : ''}
                  </>
                ) : (
                  <>
                    <strong className="text-[#162019]">
                      {pickText(UI_COPY.cropDoctor.simBundledFileTag, language)}:
                    </strong>{' '}
                    {pickText(bundledPreviewCase.selectorLabel, language)}
                  </>
                )}
              </p>
            </div>

            {/* Hidden file input (kept in browser memory only via URL.createObjectURL) */}
            <input
              ref={fileInputRef}
              id="crop-doctor-photo-input"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleFileChange}
              className="sr-only"
            />

            <button
              type="button"
              onClick={handleOpenFilePicker}
              className="min-h-[48px] w-full px-4 py-2.5 rounded-lg bg-[#1b5e3b] hover:bg-[#144a2e] text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{pickText(UI_COPY.cropDoctor.simChoosePhotoBtn, language)}</span>
            </button>

            {/* Friendly error / canceled selection feedback */}
            {photoFeedback && (
              <p
                role={photoFeedback === 'unsupportedPhotoFileType' ? 'alert' : 'status'}
                className={`text-sm font-medium rounded-lg px-3.5 py-2.5 flex items-start gap-2 ${
                  photoFeedback === 'unsupportedPhotoFileType'
                    ? 'bg-[#fef2f2] border border-[#fecaca] text-[#991b1b]'
                    : 'bg-[#fffbeb] border border-[#fde68a] text-[#9a4708]'
                }`}
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{pickText(UI_COPY.errors[photoFeedback], language)}</span>
              </p>
            )}

            {/* Bundled Example Images (works immediately without a phone photo) */}
            <div className="pt-2 space-y-2">
              <p className="text-xs font-semibold text-[#425045] inline-flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-[#1b5e3b]" aria-hidden="true" />
                <span>{pickText(UI_COPY.cropDoctor.simBundledExamplesLabel, language)}</span>
              </p>
              <div className="grid grid-cols-2 gap-2">
                {CROP_DOCTOR_DEMO_CASES.map((demoCase) => {
                  const isPreviewActive = !localPhotoUrl && bundledPreviewCaseId === demoCase.id;
                  return (
                    <button
                      key={`bundled-${demoCase.id}`}
                      type="button"
                      onClick={() => handleSelectBundledExample(demoCase.id)}
                      aria-pressed={isPreviewActive}
                      className={`text-left rounded-lg border p-2 transition-colors cursor-pointer flex flex-col gap-1.5 ${
                        isPreviewActive
                          ? 'border-[#1b5e3b] bg-[#f1f6f2]'
                          : 'border-[#dce2d8] bg-white hover:border-[#9eb3a5]'
                      }`}
                    >
                      <div className="w-full aspect-[16/10] rounded overflow-hidden bg-[#eef2ec]">
                        <ResilientImage
                          src={demoCase.bundledImageSrc}
                          alt={pickText(demoCase.bundledImageAlt, language)}
                          fallbackTitle={pickText(demoCase.selectorLabel, language)}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-xs font-semibold text-[#162019] leading-snug">
                        {pickText(demoCase.selectorLabel, language)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Confirm Crop, Demo Case Selector & Sample Result Panel */}
          <div className="lg:col-span-7 space-y-5">
            {/* Confirm Crop */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#162019]">
                {pickText(UI_COPY.cropDoctor.simConfirmCropLabel, language)}
              </p>
              <div
                role="group"
                aria-label={pickText(UI_COPY.cropDoctor.simConfirmCropLabel, language)}
                className="grid grid-cols-3 gap-2"
              >
                {CONFIRMED_CROP_OPTIONS.map((opt) => {
                  const active = confirmedCrop === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setConfirmedCrop(opt.id)}
                      aria-pressed={active}
                      className={`min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1b5e3b] text-white'
                          : 'bg-[#f1f4ee] hover:bg-[#e4ece2] text-[#162019] border border-[#dce2d8]'
                      }`}
                    >
                      {pickText(opt.label, language)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clearly Labeled Demo Case Selector (determines the result) */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#162019]">
                {pickText(UI_COPY.cropDoctor.simCaseSelectorLabel, language)}
              </p>
              <div
                role="group"
                aria-label={pickText(UI_COPY.cropDoctor.simCaseSelectorLabel, language)}
                className="grid grid-cols-1 sm:grid-cols-2 gap-2"
              >
                {CROP_DOCTOR_DEMO_CASES.map((demoCase) => {
                  const active = selectedCaseId === demoCase.id;
                  return (
                    <button
                      key={demoCase.id}
                      type="button"
                      onClick={() => handleSelectDemoCase(demoCase.id)}
                      aria-pressed={active}
                      className={`min-h-[48px] px-3.5 py-2.5 rounded-lg text-left text-sm font-semibold transition-colors cursor-pointer border ${
                        active
                          ? 'bg-[#162019] text-white border-[#162019]'
                          : 'bg-[#f8f9f6] hover:bg-[#edf1ea] text-[#162019] border-[#dce2d8]'
                      }`}
                    >
                      {pickText(demoCase.selectorLabel, language)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sample Result Output */}
            <article className="border border-[#dce2d8] rounded-xl p-5 bg-[#fbfcfa] space-y-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-[#162019]">
                    {pickText(selectedCase.title, language)}
                  </h3>
                  <span
                    className={`text-sm font-bold uppercase tracking-wide ${demoCaseToneText(
                      selectedCase.statusTone,
                    )}`}
                  >
                    {pickText(UI_COPY.cropDoctor.simSampleResultLabel, language)}
                  </span>
                </div>
                <p className="text-sm text-[#425045]">
                  {pickText(UI_COPY.cropDoctor.simPreviewOnlyResultNote, language)}
                </p>
                {cropDiffersFromCase && (
                  <p className="text-xs font-medium text-[#9a4708]">
                    {pickText(UI_COPY.cropDoctor.simCropMismatchNote, language)}
                  </p>
                )}
              </div>

              {/* Example Observations */}
              <div className="pt-3 border-t border-[#e8ece5] space-y-1.5">
                <h4 className="text-sm font-semibold text-[#162019]">
                  {pickText(UI_COPY.cropDoctor.simObservationsLabel, language)}
                </h4>
                <ul className="list-disc list-inside space-y-1 text-[15px] text-[#425045]">
                  {selectedCase.observations.map((obs, idx) => (
                    <li key={idx}>{pickText(obs, language)}</li>
                  ))}
                </ul>
              </div>

              {/* Possible Cause, Uncertainty, Next Step */}
              <dl className="pt-3 border-t border-[#e8ece5] space-y-3 text-[15px]">
                <div>
                  <dt className="text-sm font-semibold text-[#162019]">
                    {pickText(UI_COPY.cropDoctor.simPossibleCauseLabel, language)}
                  </dt>
                  <dd className="mt-0.5 text-[#425045]">
                    {pickText(selectedCase.possibleCause, language)}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-[#162019]">
                    {pickText(UI_COPY.cropDoctor.simUncertaintyLabel, language)}
                  </dt>
                  <dd className="mt-0.5 text-[#9a4708]">
                    {pickText(selectedCase.uncertainty, language)}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-[#162019]">
                    {pickText(UI_COPY.cropDoctor.simNextStepLabel, language)}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#162019]">
                    {pickText(selectedCase.nextStep, language)}
                  </dd>
                </div>
              </dl>

              {/* Unclear photo retake checklist (explicitly asks for sharper close-up + whole-plant view) */}
              {selectedCase.photoRetakeTips && selectedCase.photoRetakeTips.length > 0 && (
                <div className="pt-3 border-t border-[#e8ece5] space-y-2">
                  <h4 className="text-sm font-semibold text-[#162019]">
                    {pickText(UI_COPY.cropDoctor.simRetakeChecklistLabel, language)}
                  </h4>
                  <ol className="list-decimal list-inside space-y-1.5 text-[15px] text-[#425045]">
                    {selectedCase.photoRetakeTips.map((tip, idx) => (
                      <li key={idx}>{pickText(tip, language)}</li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Tomato leaf-spot illustrative management guidance */}
              {selectedCase.managementGuidance && selectedCase.managementGuidance.length > 0 && (
                <div className="pt-3 border-t border-[#e8ece5] space-y-2">
                  <h4 className="text-sm font-semibold text-[#162019]">
                    {pickText(UI_COPY.cropDoctor.simManagementGuidanceLabel, language)}
                  </h4>
                  <ol className="list-decimal list-inside space-y-1.5 text-[15px] text-[#425045]">
                    {selectedCase.managementGuidance.map((step, idx) => (
                      <li key={idx}>{pickText(step, language)}</li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Leaf-spot linked fertilizer suggestion grounded in stored soil report & crop stage */}
              {selectedCase.showNutritionLink && (
                <div className="pt-4 border-t border-[#dce2d8] space-y-3">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-[#162019] inline-flex items-center gap-1.5">
                      <FlaskConical className="w-4 h-4 text-[#1b5e3b]" aria-hidden="true" />
                      <span>{pickText(UI_COPY.cropDoctor.simNutritionBoxTitle, language)}</span>
                    </h4>
                    <p className="text-xs text-[#5c6b5f]">
                      {pickText(UI_COPY.cropDoctor.simNutritionFarmContext, language)}:{' '}
                      <strong className="text-[#162019]">
                        {pickText(nutritionFarm.farmerName, language)} —{' '}
                        {pickText(nutritionFarm.cropName, language)}
                      </strong>{' '}
                      · {pickText(UI_COPY.home.stageLabel, language)}:{' '}
                      <strong className="text-[#162019]">
                        {nutritionStageOption
                          ? pickText(nutritionStageOption.label, language)
                          : pickText(UI_COPY.farm.soilValueMissing, language)}
                      </strong>{' '}
                      · {pickText(UI_COPY.home.soilReportLabel, language)}:{' '}
                      <span className="font-data">
                        {formatIstDate(nutritionFarm.soilReport.reportDate, language)}
                      </span>
                    </p>
                  </div>

                  {nutritionEval.matchedRule ? (
                    <div className="p-3.5 rounded-lg bg-[#f1f6f2] border border-[#cbe0d2] space-y-1.5 text-sm">
                      <p className="font-bold text-[#162019]">
                        {pickText(nutritionEval.matchedRule.taskTitle, language)}
                      </p>
                      <p className="text-[#425045]">
                        {pickText(nutritionEval.matchedRule.explanation, language)}
                      </p>
                      <p className="text-xs font-data text-[#5c6b5f]">
                        {pickText(nutritionEval.matchedRule.soilFindingSummary, language)}
                      </p>
                      {nutritionEval.canShowQuantity && nutritionEval.calculatedLines.length > 0 && (
                        <p className="text-xs font-data font-semibold text-[#1b5e3b] pt-0.5">
                          {nutritionEval.calculatedLines
                            .map(
                              (line) =>
                                `${pickText(line.product, language)}: ${formatNumber(line.totalAmount, language)} ${pickText(line.unit, language)}`,
                            )
                            .join(' · ')}
                        </p>
                      )}
                      {nutritionEval.missingInputs.length > 0 && (
                        <p className="text-xs font-semibold text-[#b91c1c] pt-0.5">
                          {pickText(UI_COPY.farm.missingInputsPrefix, language)}:{' '}
                          {nutritionEval.missingInputs
                            .map((item) => pickText(item.label, language))
                            .join(', ')}
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-[#b91c1c]">
                      {pickText(UI_COPY.farm.quantityWithheldLabel, language)}
                    </p>
                  )}

                  <Link
                    href="/farm#fertilizer-plan"
                    className="min-h-[48px] w-full sm:w-auto px-4 py-2.5 rounded-lg bg-[#1b5e3b] hover:bg-[#144a2e] text-white font-semibold text-[15px] inline-flex items-center justify-between sm:justify-center gap-2 transition-colors"
                  >
                    <span>{pickText(UI_COPY.cropDoctor.simOpenNutritionPlanLink, language)}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </article>
          </div>
        </div>
      </section>

      {/* Section 2: Active Crop Field Checks (#field-checks anchor linked from Home) */}
      <section id="field-checks" aria-labelledby="field-checks-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2
              id="field-checks-heading"
              className="text-xl font-bold text-[#162019] inline-flex items-center gap-2"
            >
              <Stethoscope className="w-5 h-5 text-[#1b5e3b]" aria-hidden="true" />
              <span>
                {pickText(UI_COPY.cropDoctor.checksSectionTitle, language)} —{' '}
                {pickText(activeFarm.cropName, language)}
              </span>
            </h2>
          </div>

          <div
            role="group"
            aria-label={pickText(UI_COPY.cropDoctor.filterGroupAria, language)}
            className="flex flex-wrap gap-1.5 p-1 bg-[#f1f4ee] border border-[#dce2d8] rounded-lg"
          >
            {(
              [
                { id: 'all', label: UI_COPY.cropDoctor.filterAll },
                { id: 'action-needed', label: UI_COPY.cropDoctor.filterAction },
                { id: 'monitoring', label: UI_COPY.cropDoctor.filterMonitoring },
                { id: 'checked', label: UI_COPY.cropDoctor.filterChecked },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={active}
                  className={`min-h-[44px] px-3.5 py-2 rounded-md text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#162019] border border-[#dce2d8]'
                      : 'text-[#425045] hover:text-[#162019] border border-transparent'
                  }`}
                >
                  {pickText(tab.label, language)}
                </button>
              );
            })}
          </div>
        </div>

        {filteredIssues.length === 0 ? (
          <div className="bg-white border border-[#dce2d8] rounded-xl p-6 text-center space-y-3">
            <p className="text-[15px] text-[#425045]">
              {pickText(UI_COPY.cropDoctor.noFilterMatches, language)}
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-[#1b5e3b] text-white text-sm font-semibold cursor-pointer"
            >
              {pickText(UI_COPY.cropDoctor.filterAll, language)}
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredIssues.map(({ issue, status, checkedSymptoms }) => (
              <article
                key={issue.id}
                className="bg-white border border-[#dce2d8] rounded-xl overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-4 bg-[#eef2ec] min-h-[200px] flex items-center justify-center">
                    {issue.imageSrc ? (
                      <ResilientImage
                        src={issue.imageSrc}
                        alt={pickText(issue.imageAlt ?? issue.title, language)}
                        fallbackTitle={pickText(issue.title, language)}
                        className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto lg:h-full"
                      />
                    ) : (
                      <div className="p-6 text-center space-y-3">
                        <svg
                          viewBox="0 0 120 90"
                          className="w-28 h-20 mx-auto text-[#1b5e3b]"
                          fill="none"
                          aria-hidden="true"
                        >
                          <rect
                            x="10"
                            y="14"
                            width="100"
                            height="62"
                            rx="8"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeDasharray="6 4"
                          />
                          <line
                            x1="28"
                            y1="32"
                            x2="92"
                            y2="32"
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                          <line
                            x1="28"
                            y1="48"
                            x2="92"
                            y2="48"
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                          <line
                            x1="28"
                            y1="64"
                            x2="92"
                            y2="64"
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                          <circle cx="42" cy="32" r="4" fill="currentColor" />
                          <circle cx="76" cy="48" r="4" fill="currentColor" />
                          <circle cx="56" cy="64" r="4" fill="currentColor" />
                        </svg>
                        <p className="text-sm font-semibold text-[#162019]">
                          {pickText(issue.localName, language)}
                        </p>
                        <p className="text-xs text-[#5c6b5f] font-data">
                          {pickText(issue.linkedCondition, language)}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-8 p-5 sm:p-6 space-y-5">
                    <div className="space-y-1.5">
                      <p className="text-sm flex flex-wrap items-center gap-x-2 text-[#425045]">
                        <span>{getCategoryLabel(issue.category, language)}</span>
                        <span aria-hidden="true" className="text-[#8a998c]">
                          ·
                        </span>
                        <span className={`font-semibold ${riskTextColor(issue.riskLevel)}`}>
                          {getRiskLevelLabel(issue.riskLevel, language)}
                        </span>
                        <span aria-hidden="true" className="text-[#8a998c]">
                          ·
                        </span>
                        <span className="font-semibold text-[#162019]">
                          {getScoutingStatusLabel(status, language)}
                        </span>
                        <span aria-hidden="true" className="text-[#8a998c]">
                          ·
                        </span>
                        <span className="font-data">
                          {formatIstDate(issue.observedDate, language)}
                        </span>
                        <span>({formatFreshnessLabel(issue.observedDate, language)})</span>
                      </p>

                      <h3 className="text-xl font-bold text-[#162019]">
                        {pickText(issue.title, language)}
                      </h3>
                      <p className="text-sm text-[#5c6b5f]">
                        {pickText(issue.localName, language)} ·{' '}
                        {pickText(issue.linkedCondition, language)}
                      </p>
                      <p className="text-[15px] text-[#425045] leading-relaxed pt-1">
                        {pickText(issue.summary, language)}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#e8ece5] space-y-2.5">
                      <h4 className="text-sm font-semibold text-[#162019]">
                        {pickText(UI_COPY.cropDoctor.symptomChecklistTitle, language)} (
                        <span className="font-data">
                          {formatNumber(checkedSymptoms.length, language)}/
                          {formatNumber(issue.symptoms.length, language)}
                        </span>
                        )
                      </h4>
                      <div className="space-y-1.5">
                        {issue.symptoms.map((symptom) => {
                          const checked = checkedSymptoms.includes(symptom.id);
                          return (
                            <button
                              key={symptom.id}
                              type="button"
                              onClick={() => toggleSymptomChecked(issue.id, symptom.id)}
                              aria-pressed={checked}
                              className={`min-h-[44px] w-full text-left px-3.5 py-2.5 rounded-lg border flex items-start gap-3 transition-colors cursor-pointer ${
                                checked
                                  ? 'bg-[#e7f2eb] border-[#9bc3aa] text-[#162019]'
                                  : 'bg-[#f8f9f6] border-[#e2e7df] text-[#425045] hover:bg-[#f1f4ee]'
                              }`}
                            >
                              {checked ? (
                                <CheckSquare
                                  className="w-5 h-5 text-[#1b5e3b] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Square
                                  className="w-5 h-5 text-[#6b7b6e] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="text-[15px] leading-snug">
                                {pickText(symptom.text, language)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#e8ece5] space-y-2">
                      <h4 className="text-sm font-semibold text-[#162019]">
                        {pickText(UI_COPY.cropDoctor.actionsTitle, language)}
                      </h4>
                      <ol className="list-decimal list-inside space-y-1.5 text-[15px] text-[#425045]">
                        {issue.immediateActions.map((act, idx) => (
                          <li key={idx}>{pickText(act, language)}</li>
                        ))}
                      </ol>
                      <p className="pt-2 text-sm text-[#1b5e3b] font-medium inline-flex items-start gap-1.5">
                        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          {pickText(UI_COPY.cropDoctor.preventiveLabel, language)}:{' '}
                          {pickText(issue.preventiveTip, language)}
                        </span>
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#e8ece5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-[#425045]">
                        {pickText(UI_COPY.cropDoctor.statusControlLabel, language)}
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(['action-needed', 'monitoring', 'checked'] as const).map((opt) => {
                          const isCurrent = status === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setIssueStatus(issue.id, opt)}
                              aria-pressed={isCurrent}
                              className={`min-h-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'bg-[#1b5e3b] text-white'
                                  : 'bg-[#f1f4ee] hover:bg-[#e5ece2] text-[#162019]'
                              }`}
                            >
                              {getScoutingStatusLabel(opt, language)}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Section 3: Farm-Specific Field Scouting Notebook */}
      <section
        id="scouting-log"
        aria-labelledby="scouting-log-heading"
        className="bg-white border border-[#dce2d8] rounded-xl p-5 sm:p-7 space-y-5"
      >
        <div>
          <h2
            id="scouting-log-heading"
            className="text-xl font-bold text-[#162019] inline-flex items-center gap-2"
          >
            <ClipboardList className="w-5 h-5 text-[#1b5e3b]" aria-hidden="true" />
            <span>{pickText(UI_COPY.cropDoctor.logSectionTitle, language)}</span>
          </h2>
          <p className="mt-1 text-sm text-[#425045]">
            {pickText(UI_COPY.cropDoctor.logDesc, language)}
          </p>
        </div>

        <form onSubmit={handleAddObservation} noValidate className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-8">
              <label
                htmlFor="observation-note-input"
                className="block text-sm font-semibold text-[#162019] mb-1.5"
              >
                {pickText(UI_COPY.cropDoctor.observationInputLabel, language)}
              </label>
              <input
                id="observation-note-input"
                type="text"
                value={obsNote}
                placeholder={pickText(UI_COPY.cropDoctor.observationPlaceholder, language)}
                onChange={(e) => {
                  setObsNote(e.target.value);
                  if (obsError) setObsError(null);
                }}
                aria-invalid={Boolean(obsError)}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] text-[15px]"
              />
            </div>

            <div className="sm:col-span-4">
              <label
                htmlFor="observation-severity-select"
                className="block text-sm font-semibold text-[#162019] mb-1.5"
              >
                {pickText(UI_COPY.cropDoctor.severityLabel, language)}
              </label>
              <select
                id="observation-severity-select"
                value={obsSeverity}
                onChange={(e) => setObsSeverity(e.target.value as RiskLevel)}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#cfd6cc] bg-white text-[#162019] text-[15px]"
              >
                <option value="low">{getRiskLevelLabel('low', language)}</option>
                <option value="moderate">{getRiskLevelLabel('moderate', language)}</option>
                <option value="high">{getRiskLevelLabel('high', language)}</option>
              </select>
            </div>
          </div>

          {obsError && (
            <p
              role="alert"
              className="text-sm font-semibold text-[#b91c1c] flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{pickText(UI_COPY.errors[obsError], language)}</span>
            </p>
          )}

          <button
            type="submit"
            className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1b5e3b] hover:bg-[#144a2e] text-white font-semibold text-[15px] inline-flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{pickText(UI_COPY.cropDoctor.addObservationBtn, language)}</span>
          </button>
        </form>

        <div className="pt-4 border-t border-[#e8ece5]">
          {activeEdits.customObservations.length === 0 ? (
            <p className="text-sm text-[#5c6b5f]">
              {pickText(UI_COPY.cropDoctor.emptyObservations, language)}
            </p>
          ) : (
            <ul className="divide-y divide-[#e8ece5]">
              {activeEdits.customObservations.map((obs) => (
                <li
                  key={obs.id}
                  className="py-3 flex items-start justify-between gap-3 text-[15px]"
                >
                  <div className="space-y-0.5">
                    <p className="text-sm text-[#5c6b5f]">
                      <span className="font-data font-semibold text-[#162019]">
                        {formatIstDate(obs.date, language)}
                      </span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span className={`font-semibold ${riskTextColor(obs.severity)}`}>
                        {getRiskLevelLabel(obs.severity, language)}
                      </span>
                    </p>
                    <p className="text-[#162019]">{obs.note}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFieldObservation(obs.id)}
                    aria-label={pickText(UI_COPY.farm.removeBtn, language)}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#5c6b5f] hover:text-[#b91c1c] rounded-lg cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="pt-4 border-t border-[#e8ece5] text-sm text-[#5c6b5f] flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-[#9a4708] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{pickText(UI_COPY.cropDoctor.demoAdvisoryDisclaimer, language)}</span>
        </p>
      </section>
    </div>
  );
}
