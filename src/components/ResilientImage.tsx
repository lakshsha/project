'use client';

import React, { useState } from 'react';
import { Sprout } from 'lucide-react';
import { useFarmState } from '@/context/FarmStateContext';
import { UI_COPY, pickText } from '@/data/demo';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({ src, alt, fallbackTitle, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const { language } = useFarmState();

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[#E9EFEA] text-[#1B5E3B] p-6 text-center ${className}`}
      >
        <Sprout className="w-8 h-8" aria-hidden="true" />
        <span className="text-sm font-medium text-[#162019]">{fallbackTitle}</span>
        <span className="text-xs text-[#5c6b5f]">
          {pickText(UI_COPY.errors.imageUnavailable, language)}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
