'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { useFarmState } from '@/context/FarmStateContext';
import { UI_COPY, pickText } from '@/data/demo';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { language } = useFarmState();

  return (
    <section
      role="alert"
      className="bg-white border border-[#dce2d8] rounded-xl p-6 sm:p-8 max-w-xl mx-auto text-center space-y-4"
    >
      <div className="w-12 h-12 rounded-full bg-[#fef2f2] text-[#b91c1c] flex items-center justify-center mx-auto">
        <AlertTriangle className="w-6 h-6" aria-hidden="true" />
      </div>
      <h1 className="text-2xl font-bold text-[#162019]">
        {pickText(UI_COPY.errors.unexpectedErrorTitle, language)}
      </h1>
      <p className="text-[15px] text-[#425045]">
        {pickText(UI_COPY.errors.unexpectedErrorBody, language)}
      </p>
      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1b5e3b] hover:bg-[#144a2e] text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{pickText(UI_COPY.errors.tryAgainBtn, language)}</span>
        </button>
        <Link
          href="/"
          className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#f8f9f6] hover:bg-[#edf1ea] border border-[#dce2d8] text-[#162019] font-semibold text-[15px] inline-flex items-center justify-center transition-colors"
        >
          {pickText(UI_COPY.errors.backToHomeBtn, language)}
        </Link>
      </div>
    </section>
  );
}
