'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_FARM_ID,
  DEFAULT_LANGUAGE,
  DEMO_FARMS,
  FARM_IDS,
  createEmptyFarmEdits,
  getFarmById,
  type EditableSoilMetricId,
  type FarmId,
  type FarmProfile,
  type FarmUserEdits,
  type FieldObservation,
  type IrrigationLogEntry,
  type IrrigationMethodId,
  type Language,
  type PersistedDemoState,
  type ScoutingStatus,
  type SoilInputOverrides,
} from '@/data/demo';

const STORAGE_KEY = 'namma-krishi-demo-state-v3';

const VALID_IRRIGATION_METHODS: readonly IrrigationMethodId[] = [
  'irr-drip',
  'irr-rainfed-supplemental',
  'irr-furrow',
  'irr-sprinkler',
];

const EDITABLE_SOIL_KEYS: readonly EditableSoilMetricId[] = ['ph', 'oc', 'n', 'p', 'k', 'ca', 'zn'];

function isValidFarmId(value: unknown): value is FarmId {
  return value === FARM_IDS.LAKSHMI || value === FARM_IDS.RAVI;
}

function isValidLanguage(value: unknown): value is Language {
  return value === 'kn' || value === 'hi' || value === 'en';
}

function isValidIrrigationMethodId(value: unknown): value is IrrigationMethodId {
  return (
    typeof value === 'string' &&
    (VALID_IRRIGATION_METHODS as readonly string[]).includes(value)
  );
}

function sanitizeSoilOverrides(raw: unknown): SoilInputOverrides | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const obj = raw as Record<string, unknown>;
  const result: SoilInputOverrides = {};
  let hasKeys = false;

  for (const key of EDITABLE_SOIL_KEYS) {
    const val = obj[key];
    if (val === null) {
      result[key] = null;
      hasKeys = true;
    } else if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
      result[key] = val;
      hasKeys = true;
    }
  }

  return hasKeys ? result : undefined;
}

function sanitizeEdits(raw: unknown): FarmUserEdits {
  const base = createEmptyFarmEdits();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;

  return {
    cropStageIdOverride:
      obj.cropStageIdOverride === null
        ? null
        : typeof obj.cropStageIdOverride === 'string'
          ? obj.cropStageIdOverride
          : undefined,
    sowingDateOverride:
      obj.sowingDateOverride === null
        ? null
        : typeof obj.sowingDateOverride === 'string'
          ? obj.sowingDateOverride
          : undefined,
    areaAcresOverride:
      obj.areaAcresOverride === null
        ? null
        : typeof obj.areaAcresOverride === 'number' &&
            Number.isFinite(obj.areaAcresOverride) &&
            obj.areaAcresOverride > 0
          ? obj.areaAcresOverride
          : undefined,
    irrigationMethodIdOverride:
      obj.irrigationMethodIdOverride === null
        ? null
        : isValidIrrigationMethodId(obj.irrigationMethodIdOverride)
          ? obj.irrigationMethodIdOverride
          : undefined,
    soilInputOverrides: sanitizeSoilOverrides(obj.soilInputOverrides),
    farmerNote: typeof obj.farmerNote === 'string' ? obj.farmerNote : undefined,
    completedTaskIds: Array.isArray(obj.completedTaskIds)
      ? obj.completedTaskIds.filter((x): x is string => typeof x === 'string')
      : [],
    customFertilizerNote:
      typeof obj.customFertilizerNote === 'string' ? obj.customFertilizerNote : undefined,
    fieldConditionOverride:
      typeof obj.fieldConditionOverride === 'string' ? obj.fieldConditionOverride : undefined,
    irrigationLog: Array.isArray(obj.irrigationLog)
      ? obj.irrigationLog.filter(
          (item): item is IrrigationLogEntry =>
            Boolean(item) &&
            typeof item === 'object' &&
            typeof (item as IrrigationLogEntry).id === 'string' &&
            typeof (item as IrrigationLogEntry).date === 'string' &&
            typeof (item as IrrigationLogEntry).durationOrDepth === 'string',
        )
      : [],
    targetPriceOverride:
      typeof obj.targetPriceOverride === 'number' &&
      Number.isFinite(obj.targetPriceOverride) &&
      obj.targetPriceOverride > 0
        ? obj.targetPriceOverride
        : undefined,
    plannedSaleQuintals:
      typeof obj.plannedSaleQuintals === 'number' &&
      Number.isFinite(obj.plannedSaleQuintals) &&
      obj.plannedSaleQuintals > 0
        ? obj.plannedSaleQuintals
        : undefined,
    marketNote: typeof obj.marketNote === 'string' ? obj.marketNote : undefined,
    issueStatusOverrides:
      obj.issueStatusOverrides && typeof obj.issueStatusOverrides === 'object'
        ? (obj.issueStatusOverrides as Record<string, ScoutingStatus>)
        : {},
    checkedSymptomsByIssue:
      obj.checkedSymptomsByIssue && typeof obj.checkedSymptomsByIssue === 'object'
        ? (obj.checkedSymptomsByIssue as Record<string, string[]>)
        : {},
    customObservations: Array.isArray(obj.customObservations)
      ? obj.customObservations.filter(
          (item): item is FieldObservation =>
            Boolean(item) &&
            typeof item === 'object' &&
            typeof (item as FieldObservation).id === 'string' &&
            typeof (item as FieldObservation).date === 'string' &&
            typeof (item as FieldObservation).note === 'string',
        )
      : [],
  };
}

function createInitialEditsMap(): Record<FarmId, FarmUserEdits> {
  return {
    [FARM_IDS.LAKSHMI]: createEmptyFarmEdits(),
    [FARM_IDS.RAVI]: createEmptyFarmEdits(),
  };
}

function hasAnyEdits(edits: FarmUserEdits): boolean {
  const hasSoilEdits = Boolean(
    edits.soilInputOverrides && Object.keys(edits.soilInputOverrides).length > 0,
  );
  return Boolean(
    edits.cropStageIdOverride !== undefined ||
      edits.sowingDateOverride !== undefined ||
      edits.areaAcresOverride !== undefined ||
      edits.irrigationMethodIdOverride !== undefined ||
      hasSoilEdits ||
      (edits.farmerNote && edits.farmerNote.trim().length > 0) ||
      edits.completedTaskIds.length > 0 ||
      (edits.customFertilizerNote && edits.customFertilizerNote.trim().length > 0) ||
      (edits.fieldConditionOverride && edits.fieldConditionOverride.trim().length > 0) ||
      edits.irrigationLog.length > 0 ||
      edits.targetPriceOverride !== undefined ||
      edits.plannedSaleQuintals !== undefined ||
      (edits.marketNote && edits.marketNote.trim().length > 0) ||
      Object.keys(edits.issueStatusOverrides).length > 0 ||
      Object.values(edits.checkedSymptomsByIssue).some((list) => list.length > 0) ||
      edits.customObservations.length > 0,
  );
}

interface FarmStateContextValue {
  farms: readonly FarmProfile[];
  activeFarmId: FarmId;
  activeFarm: FarmProfile;
  language: Language;
  editsByFarm: Record<FarmId, FarmUserEdits>;
  activeEdits: FarmUserEdits;
  hasActiveFarmEdits: boolean;
  isHydrated: boolean;
  storageError: boolean;
  resetVersion: number;
  setActiveFarmId: (id: FarmId) => void;
  setLanguage: (lang: Language) => void;
  updateActiveFarmEdits: (updater: (prev: FarmUserEdits) => FarmUserEdits) => void;
  toggleFertilizerTaskComplete: (taskId: string) => void;
  addIrrigationLog: (entry: Omit<IrrigationLogEntry, 'id'>) => void;
  removeIrrigationLog: (entryId: string) => void;
  setIssueStatus: (issueId: string, status: ScoutingStatus) => void;
  toggleSymptomChecked: (issueId: string, symptomId: string) => void;
  addFieldObservation: (observation: Omit<FieldObservation, 'id'>) => void;
  removeFieldObservation: (observationId: string) => void;
  resetActiveFarmEdits: () => void;
}

const FarmStateContext = createContext<FarmStateContextValue | null>(null);

export function FarmStateProvider({ children }: { children: React.ReactNode }) {
  const [activeFarmId, setActiveFarmIdState] = useState<FarmId>(DEFAULT_FARM_ID);
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);
  const [editsByFarm, setEditsByFarm] = useState<Record<FarmId, FarmUserEdits>>(
    createInitialEditsMap,
  );
  const [isHydrated, setIsHydrated] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);

  // Hydrate selected profile, language, and farm-specific edits strictly AFTER mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedDemoState>;
        if (isValidFarmId(parsed.activeFarmId)) {
          setActiveFarmIdState(parsed.activeFarmId);
        }
        if (isValidLanguage(parsed.language)) {
          setLanguageState(parsed.language);
        }
        if (parsed.editsByFarm && typeof parsed.editsByFarm === 'object') {
          setEditsByFarm({
            [FARM_IDS.LAKSHMI]: sanitizeEdits(parsed.editsByFarm[FARM_IDS.LAKSHMI]),
            [FARM_IDS.RAVI]: sanitizeEdits(parsed.editsByFarm[FARM_IDS.RAVI]),
          });
        }
      }
      setStorageError(false);
    } catch {
      setStorageError(true);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Persist to browser storage after mount whenever state changes
  useEffect(() => {
    if (!isHydrated) return;
    const payload: PersistedDemoState = {
      version: 3,
      activeFarmId,
      language,
      editsByFarm,
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [activeFarmId, language, editsByFarm, isHydrated]);

  // Keep document lang attribute synced for screen readers & typography
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  const setActiveFarmId = useCallback((id: FarmId) => {
    setActiveFarmIdState(id);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const updateActiveFarmEdits = useCallback(
    (updater: (prev: FarmUserEdits) => FarmUserEdits) => {
      setEditsByFarm((prevMap) => ({
        ...prevMap,
        [activeFarmId]: updater(prevMap[activeFarmId]),
      }));
    },
    [activeFarmId],
  );

  const toggleFertilizerTaskComplete = useCallback(
    (taskId: string) => {
      updateActiveFarmEdits((prev) => {
        const exists = prev.completedTaskIds.includes(taskId);
        return {
          ...prev,
          completedTaskIds: exists
            ? prev.completedTaskIds.filter((id) => id !== taskId)
            : [...prev.completedTaskIds, taskId],
        };
      });
    },
    [updateActiveFarmEdits],
  );

  const addIrrigationLog = useCallback(
    (entry: Omit<IrrigationLogEntry, 'id'>) => {
      updateActiveFarmEdits((prev) => ({
        ...prev,
        irrigationLog: [
          {
            ...entry,
            id: `irr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          },
          ...prev.irrigationLog,
        ],
      }));
    },
    [updateActiveFarmEdits],
  );

  const removeIrrigationLog = useCallback(
    (entryId: string) => {
      updateActiveFarmEdits((prev) => ({
        ...prev,
        irrigationLog: prev.irrigationLog.filter((item) => item.id !== entryId),
      }));
    },
    [updateActiveFarmEdits],
  );

  const setIssueStatus = useCallback(
    (issueId: string, status: ScoutingStatus) => {
      updateActiveFarmEdits((prev) => ({
        ...prev,
        issueStatusOverrides: {
          ...prev.issueStatusOverrides,
          [issueId]: status,
        },
      }));
    },
    [updateActiveFarmEdits],
  );

  const toggleSymptomChecked = useCallback(
    (issueId: string, symptomId: string) => {
      updateActiveFarmEdits((prev) => {
        const current = prev.checkedSymptomsByIssue[issueId] ?? [];
        const exists = current.includes(symptomId);
        return {
          ...prev,
          checkedSymptomsByIssue: {
            ...prev.checkedSymptomsByIssue,
            [issueId]: exists ? current.filter((id) => id !== symptomId) : [...current, symptomId],
          },
        };
      });
    },
    [updateActiveFarmEdits],
  );

  const addFieldObservation = useCallback(
    (observation: Omit<FieldObservation, 'id'>) => {
      updateActiveFarmEdits((prev) => ({
        ...prev,
        customObservations: [
          {
            ...observation,
            id: `obs-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          },
          ...prev.customObservations,
        ],
      }));
    },
    [updateActiveFarmEdits],
  );

  const removeFieldObservation = useCallback(
    (observationId: string) => {
      updateActiveFarmEdits((prev) => ({
        ...prev,
        customObservations: prev.customObservations.filter((item) => item.id !== observationId),
      }));
    },
    [updateActiveFarmEdits],
  );

  const resetActiveFarmEdits = useCallback(() => {
    setEditsByFarm((prevMap) => ({
      ...prevMap,
      [activeFarmId]: createEmptyFarmEdits(),
    }));
    setResetVersion((v) => v + 1);
  }, [activeFarmId]);

  const activeFarm = useMemo(() => getFarmById(activeFarmId), [activeFarmId]);
  const activeEdits = editsByFarm[activeFarmId];
  const hasActiveFarmEdits = useMemo(() => hasAnyEdits(activeEdits), [activeEdits]);

  const value = useMemo<FarmStateContextValue>(
    () => ({
      farms: DEMO_FARMS,
      activeFarmId,
      activeFarm,
      language,
      editsByFarm,
      activeEdits,
      hasActiveFarmEdits,
      isHydrated,
      storageError,
      resetVersion,
      setActiveFarmId,
      setLanguage,
      updateActiveFarmEdits,
      toggleFertilizerTaskComplete,
      addIrrigationLog,
      removeIrrigationLog,
      setIssueStatus,
      toggleSymptomChecked,
      addFieldObservation,
      removeFieldObservation,
      resetActiveFarmEdits,
    }),
    [
      activeFarmId,
      activeFarm,
      language,
      activeEdits,
      hasActiveFarmEdits,
      isHydrated,
      storageError,
      resetVersion,
      setActiveFarmId,
      setLanguage,
      updateActiveFarmEdits,
      toggleFertilizerTaskComplete,
      addIrrigationLog,
      removeIrrigationLog,
      setIssueStatus,
      toggleSymptomChecked,
      addFieldObservation,
      removeFieldObservation,
      resetActiveFarmEdits,
    ],
  );

  return <FarmStateContext.Provider value={value}>{children}</FarmStateContext.Provider>;
}

export function useFarmState(): FarmStateContextValue {
  const ctx = useContext(FarmStateContext);
  if (!ctx) {
    throw new Error('useFarmState must be used inside FarmStateProvider');
  }
  return ctx;
}
