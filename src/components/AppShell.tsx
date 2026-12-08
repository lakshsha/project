'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AlertTriangle, Home, IndianRupee, Sprout, Stethoscope, RotateCcw } from 'lucide-react';
import { useFarmState } from '@/context/FarmStateContext';
import { FARM_IDS, UI_COPY, pickText, type LocalizedText } from '@/data/demo';

interface NavItem {
  href: '/' | '/markets' | '/farm' | '/crop-doctor';
  label: LocalizedText;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: '/', label: UI_COPY.nav.home, icon: Home },
  { href: '/markets', label: UI_COPY.nav.markets, icon: IndianRupee },
  { href: '/farm', label: UI_COPY.nav.farm, icon: Sprout },
  { href: '/crop-doctor', label: UI_COPY.nav.cropDoctor, icon: Stethoscope },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    activeFarmId,
    activeFarm,
    language,
    hasActiveFarmEdits,
    storageError,
    setActiveFarmId,
    resetActiveFarmEdits,
  } = useFarmState();

  const otherFarmId =
    activeFarmId === FARM_IDS.LAKSHMI ? FARM_IDS.RAVI : FARM_IDS.LAKSHMI;
  const switchBtnLabel =
    activeFarmId === FARM_IDS.LAKSHMI
      ? pickText(UI_COPY.switchToRavi, language)
      : pickText(UI_COPY.switchToLakshmi, language);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9f6] text-[#162019]">
      {/* Skip to content link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#1b5e3b] focus:text-white focus:px-4 focus:py-2.5 focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        {pickText(UI_COPY.skipToMain, language)}
      </a>

      {/* Top Navigation Bar: strict 3-zone contract on desktop, non-sticky on mobile to respect 15% mobile sticky cap */}
      <header className="relative md:sticky md:top-0 z-30 bg-white border-b border-[#dce2d8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <Link
            href="/"
            className="font-display text-xl font-bold tracking-tight text-[#162019] hover:text-[#1b5e3b] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {pickText(UI_COPY.brandName, language)}
          </Link>

          {/* Zone 2: Four clean labeled single-line navigation links on tablet/desktop */}
          <nav
            aria-label={pickText(UI_COPY.primaryNavAria, language)}
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] inline-flex items-center text-[15px] font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'border-[#1b5e3b] text-[#1b5e3b] font-semibold'
                      : 'border-transparent text-[#425045] hover:text-[#162019] hover:border-[#b7c4b8]'
                  }`}
                >
                  {pickText(item.label, language)}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single primary contextual action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setActiveFarmId(otherFarmId)}
              className="min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-[#1b5e3b] hover:bg-[#144a2e] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {switchBtnLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Honest Demo Notice Strip (non-sticky, unboxed hairline surface) */}
      <div className="bg-[#f1f4ee] border-b border-[#dce2d8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-[#425045]">
          <p className="leading-snug">
            <span className="font-semibold text-[#162019]">
              {pickText(UI_COPY.demoBannerPrefix, language)}
            </span>
            <span className="mx-2 text-[#8a998c]" aria-hidden="true">
              ·
            </span>
            <span>{pickText(UI_COPY.demoBannerDetail, language)}</span>
          </p>

          {hasActiveFarmEdits && (
            <button
              type="button"
              onClick={resetActiveFarmEdits}
              className="self-start sm:self-auto min-h-[36px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#1b5e3b] hover:text-[#144a2e] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{pickText(UI_COPY.topControls.resetDemo, language)}</span>
            </button>
          )}
        </div>
      </div>

      {/* Localized Storage Error Notice (only shown if browser storage is blocked/unavailable) */}
      {storageError && (
        <div
          role="alert"
          className="bg-[#fef2f2] border-b border-[#fecaca] text-[#991b1b]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 text-sm font-medium flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{pickText(UI_COPY.errors.storageUnavailable, language)}</span>
          </div>
        </div>
      )}

      {/* Main Content Area (extra bottom padding on mobile so fixed tab bar never covers content) */}
      <main
        id="main-content"
        className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-12"
      >
        {children}
      </main>

      {/* Quiet Footer (Desktop/Tablet + bottom of scroll on mobile) */}
      <footer className="hidden md:block border-t border-[#dce2d8] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-sm text-[#5c6b5f]">
          <p>
            {pickText(UI_COPY.brandName, language)} ·{' '}
            {pickText(activeFarm.farmerName, language)} ({pickText(activeFarm.district, language)}) ·{' '}
            {pickText(UI_COPY.footerDemoDate, language)}
          </p>
          <p>{pickText(UI_COPY.footerDisclaimer, language)}</p>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Navigation Bar (4 labeled navigation items, 64px height <= 15% cap, >=48px touch hitboxes) */}
      <nav
        aria-label={pickText(UI_COPY.mobileNavAria, language)}
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#dce2d8]"
      >
        <div className="grid grid-cols-4 h-16 max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] px-1 text-center transition-colors ${
                  isActive
                    ? 'text-[#1b5e3b] font-semibold'
                    : 'text-[#425045] hover:text-[#162019]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-3 right-3 h-0.5 bg-[#1b5e3b]"
                  />
                )}
                <Icon className="w-5 h-5 shrink-0" aria-hidden={true} />
                <span className="text-[12px] leading-tight truncate max-w-full">
                  {pickText(item.label, language)}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
