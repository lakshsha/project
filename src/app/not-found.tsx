'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useFarmState } from '@/context/FarmStateContext';
import { UI_COPY, pickText } from '@/data/demo';

export default function NotFoundPage() {
  const { language } = useFarmState();

  return (
    <section className="bg-white border border-[#dce2d8] rounded-xl p-6 sm:p-8 max-w-xl mx-auto text-center space-y-4">
      <h1 className="text-2xl font-bold text-[#162019]">
        {pickText(UI_COPY.errors.pageNotFoundTitle, language)}
      </h1>
      <p className="text-[15px] text-[#425045]">
        {pickText(UI_COPY.errors.pageNotFoundBody, language)}
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1b5e3b] hover:bg-[#144a2e] text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{pickText(UI_COPY.errors.backToHomeBtn, language)}</span>
        </Link>
      </div>
    </section>
  );
}
