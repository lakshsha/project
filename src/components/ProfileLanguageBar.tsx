'use client';

import React from 'react';
import { Globe, Check } from 'lucide-react';
import { useFarmState } from '@/context/FarmStateContext';
import { LANGUAGE_OPTIONS, UI_COPY, formatNumber, pickText } from '@/data/demo';

interface ProfileLanguageBarProps {
  compact?: boolean;
}

export function ProfileLanguageBar({ compact = false }: ProfileLanguageBarProps) {
  const { farms, activeFarmId, language, setActiveFarmId, setLanguage } = useFarmState();

  return (
    <section
      aria-label={pickText(UI_COPY.topControls.sectionAria, language)}
      className={`bg-white border border-[#dce2d8] rounded-xl ${
        compact ? 'p-4' : 'p-4 sm:p-5'
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        {/* Active Farm Profile Switcher */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[#425045] mb-2">
            {pickText(UI_COPY.topControls.activeProfileLabel, language)}
          </p>
          <div
            role="group"
            aria-label={pickText(UI_COPY.topControls.activeProfileLabel, language)}
            className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
          >
            {farms.map((farm) => {
              const isSelected = farm.id === activeFarmId;
              return (
                <button
                  key={farm.id}
                  type="button"
                  onClick={() => setActiveFarmId(farm.id)}
                  aria-pressed={isSelected}
                  className={`min-h-[52px] w-full text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#1b5e3b] text-white border-[#1b5e3b]'
                      : 'bg-[#f8f9f6] text-[#162019] border-[#dce2d8] hover:border-[#9eb1a1] hover:bg-[#f1f4ee]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[15px] font-semibold leading-snug truncate">
                      {pickText(farm.farmerName, language)} · {pickText(farm.cropName, language)}
                    </div>
                    <div
                      className={`text-sm leading-snug truncate ${
                        isSelected ? 'text-[#d9eee1]' : 'text-[#425045]'
                      }`}
                    >
                      {pickText(farm.district, language)} ·{' '}
                      <span className="font-data">{formatNumber(farm.areaAcres, language)}</span>{' '}
                      {pickText(UI_COPY.units.acres, language)} ·{' '}
                      {pickText(farm.irrigation.methodShort, language)}
                    </div>
                  </div>
                  {isSelected && <Check className="w-5 h-5 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Language Switcher — displays Kannada, Hindi, and English in their own scripts */}
        <div className="lg:w-auto shrink-0">
          <p className="text-sm font-semibold text-[#425045] mb-2 inline-flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-[#425045]" aria-hidden="true" />
            <span>{pickText(UI_COPY.topControls.languageLabel, language)}</span>
          </p>
          <div
            role="group"
            aria-label={pickText(UI_COPY.topControls.languageLabel, language)}
            className="grid grid-cols-3 gap-1.5 p-1 bg-[#f1f4ee] border border-[#dce2d8] rounded-lg"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const active = language === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  lang={option.code}
                  onClick={() => setLanguage(option.code)}
                  aria-pressed={active}
                  className={`min-h-[44px] px-3 sm:px-4 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-[#162019] border border-[#dce2d8]'
                      : 'text-[#425045] hover:text-[#162019] border border-transparent'
                  }`}
                >
                  {option.nativeLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
