import type { Language } from './types';

/**
 * Fixed demo anchor date: 4 December 2026 in India Standard Time (UTC+05:30).
 * All sample reports, Days After Sowing (DAS), due countdowns, and freshness labels
 * are computed deterministically against this date so SSR and browser hydration match.
 */
export const DEMO_TIMEZONE = 'Asia/Kolkata';
export const DEMO_DATE_ISO = '2026-12-04';
export const DEMO_NOW_ISO = '2026-12-04T09:30:00+05:30';

export const LOCALE_BY_LANGUAGE: Record<Language, string> = {
  kn: 'kn-IN',
  hi: 'hi-IN',
  en: 'en-IN',
};

const MS_PER_DAY = 86_400_000;

function toIstDayTimestamp(isoDate: string): number {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) {
    return Date.parse(`${DEMO_DATE_ISO}T00:00:00+05:30`);
  }
  return Date.parse(`${match[1]}-${match[2]}-${match[3]}T00:00:00+05:30`);
}

const DEMO_DAY_TS = toIstDayTimestamp(DEMO_DATE_ISO);

/**
 * Positive => target date is in the past relative to 4 Dec 2026 IST.
 * Zero => target date is 4 Dec 2026 IST.
 * Negative => target date is in the future relative to 4 Dec 2026 IST.
 */
export function daysAgoFromDemoDate(isoDate: string): number {
  const targetTs = toIstDayTimestamp(isoDate);
  return Math.round((DEMO_DAY_TS - targetTs) / MS_PER_DAY);
}

export function daysUntilFromDemoDate(isoDate: string): number {
  return -daysAgoFromDemoDate(isoDate);
}

const MONTHS_SHORT: Record<Language, readonly string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  kn: ['ಜನ', 'ಫೆಬ್ರ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿ', 'ಮೇ', 'ಜೂನ್', 'ಜುಲೈ', 'ಆಗ', 'ಸೆಪ್ಟೆಂ', 'ಅಕ್ಟೋ', 'ನವೆಂ', 'ಡಿಸೆಂ'],
  hi: ['जन', 'फ़र', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुला', 'अग', 'सितं', 'अक्टू', 'नवं', 'दिसं'],
};

const MONTHS_FULL: Record<Language, readonly string[]> = {
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  kn: [
    'ಜನವರಿ',
    'ಫೆಬ್ರವರಿ',
    'ಮಾರ್ಚ್',
    'ಏಪ್ರಿಲ್',
    'ಮೇ',
    'ಜೂನ್',
    'ಜುಲೈ',
    'ಆಗಸ್ಟ್',
    'ಸೆಪ್ಟೆಂಬರ್',
    'ಅಕ್ಟೋಬರ್',
    'ನವೆಂಬರ್',
    'ಡಿಸೆಂಬರ್',
  ],
  hi: [
    'जनवरी',
    'फ़रवरी',
    'मार्च',
    'अप्रैल',
    'मई',
    'जून',
    'जुलाई',
    'अगस्त',
    'सितंबर',
    'अक्टूबर',
    'नवंबर',
    'दिसंबर',
  ],
};

export function formatNumber(
  value: number,
  lang: Language,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(LOCALE_BY_LANGUAGE[lang], {
    numberingSystem: 'latn',
    ...options,
  }).format(value);
}

export function formatCurrency(amount: number, lang: Language): string {
  return new Intl.NumberFormat(LOCALE_BY_LANGUAGE[lang], {
    style: 'currency',
    currency: 'INR',
    numberingSystem: 'latn',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatSignedCurrency(delta: number, lang: Language): string {
  const formatted = formatCurrency(Math.abs(delta), lang);
  if (delta > 0) return `+${formatted}`;
  if (delta < 0) return `-${formatted}`;
  return formatted;
}

export function formatIstDate(
  isoDate: string,
  lang: Language,
  style: 'short' | 'long' = 'short',
): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (monthIdx < 0 || monthIdx > 11) return isoDate;

  const monthName = style === 'long' ? MONTHS_FULL[lang][monthIdx] : MONTHS_SHORT[lang][monthIdx];
  return `${day} ${monthName} ${year}`;
}

export function formatShortDayMonth(isoDate: string, lang: Language): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (monthIdx < 0 || monthIdx > 11) return isoDate;

  return `${day} ${MONTHS_SHORT[lang][monthIdx]}`;
}

export function formatFreshnessLabel(isoDate: string, lang: Language): string {
  const days = daysAgoFromDemoDate(isoDate);
  if (lang === 'kn') {
    if (days === 0) return 'ಇಂದು ನವೀಕರಿಸಲಾಗಿದೆ';
    if (days === 1) return '1 ದಿನದ ಹಿಂದೆ';
    if (days > 1) return `${formatNumber(days, lang)} ದಿನಗಳ ಹಿಂದೆ`;
    const future = Math.abs(days);
    return future === 1 ? 'ನಾಳೆ ನಿಗದಿತ' : `${formatNumber(future, lang)} ದಿನಗಳಲ್ಲಿ`;
  }

  if (lang === 'hi') {
    if (days === 0) return 'आज अपडेट किया गया';
    if (days === 1) return '1 दिन पहले';
    if (days > 1) return `${formatNumber(days, lang)} दिन पहले`;
    const future = Math.abs(days);
    return future === 1 ? 'कल निर्धारित' : `${formatNumber(future, lang)} दिनों में`;
  }

  if (days === 0) return 'Updated today';
  if (days === 1) return '1 day ago';
  if (days > 1) return `${formatNumber(days, lang)} days ago`;
  const future = Math.abs(days);
  return future === 1 ? 'In 1 day' : `In ${formatNumber(future, lang)} days`;
}

export function formatDueCountdown(isoDate: string, lang: Language): string {
  const until = daysUntilFromDemoDate(isoDate);
  if (lang === 'kn') {
    if (until === 0) return 'ಇಂದು ಮಾಡಬೇಕಾಗಿದೆ';
    if (until === 1) return 'ನಾಳೆ (1 ದಿನ ಬಾಕಿ)';
    if (until > 1) return `${formatNumber(until, lang)} ದಿನಗಳಲ್ಲಿ ನಿಗದಿತ`;
    const overdue = Math.abs(until);
    return `${formatNumber(overdue, lang)} ದಿನ ವಿಳಂಬವಾಗಿದೆ`;
  }

  if (lang === 'hi') {
    if (until === 0) return 'आज करना है';
    if (until === 1) return 'कल (1 दिन शेष)';
    if (until > 1) return `${formatNumber(until, lang)} दिनों में निर्धारित`;
    const overdue = Math.abs(until);
    return overdue === 1 ? '1 दिन विलंबित' : `${formatNumber(overdue, lang)} दिन विलंबित`;
  }

  if (until === 0) return 'Due today';
  if (until === 1) return 'Due tomorrow (in 1 day)';
  if (until > 1) return `Due in ${formatNumber(until, lang)} days`;
  const overdue = Math.abs(until);
  return overdue === 1 ? 'Overdue by 1 day' : `Overdue by ${formatNumber(overdue, lang)} days`;
}

const DEMO_NOW_TS = Date.parse(DEMO_NOW_ISO);
const MS_PER_MINUTE = 60_000;
const MS_PER_HOUR = 3_600_000;

/**
 * Readings older than 6 hours relative to DEMO_NOW_ISO (4 Dec 2026, 09:30 IST) are marked stale.
 * Missing value or missing timestamp is marked unavailable.
 * Note: A numeric value of 0 (e.g. 0% tank full) is valid and NEVER unavailable.
 */
export const SENSOR_STALE_HOURS = 6;

export function getSensorFreshness(
  value: number | null | undefined,
  timestampIso: string | null | undefined,
): 'fresh' | 'stale' | 'unavailable' {
  if (value === null || value === undefined || !Number.isFinite(value) || !timestampIso) {
    return 'unavailable';
  }
  const readingTs = Date.parse(timestampIso);
  if (!Number.isFinite(readingTs)) return 'unavailable';
  const ageHours = (DEMO_NOW_TS - readingTs) / MS_PER_HOUR;
  if (ageHours > SENSOR_STALE_HOURS) return 'stale';
  return 'fresh';
}

export function formatIstTimestamp(isoTimestamp: string, lang: Language): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(isoTimestamp.trim());
  if (!match) return isoTimestamp;
  const datePart = `${match[1]}-${match[2]}-${match[3]}`;
  const hour24 = Number(match[4]);
  const minute = match[5];
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const isPm = hour24 >= 12;

  const period =
    lang === 'kn'
      ? isPm
        ? 'ಅಪರಾಹ್ನ'
        : 'ಪೂರ್ವಾಹ್ನ'
      : lang === 'hi'
        ? isPm
          ? 'अपराह्न'
          : 'पूर्वाह्न'
        : isPm
          ? 'PM'
          : 'AM';

  return `${formatIstDate(datePart, lang)}, ${hour12}:${minute} ${period} IST`;
}

export function formatSensorAge(isoTimestamp: string | null | undefined, lang: Language): string {
  if (!isoTimestamp) {
    if (lang === 'kn') return 'ಸಮಯ ಲಭ್ಯವಿಲ್ಲ';
    if (lang === 'hi') return 'समय उपलब्ध नहीं';
    return 'No reading time';
  }
  const readingTs = Date.parse(isoTimestamp);
  if (!Number.isFinite(readingTs)) return isoTimestamp;

  const diffMs = Math.max(0, DEMO_NOW_TS - readingTs);
  const diffMins = Math.round(diffMs / MS_PER_MINUTE);

  if (diffMins < 60) {
    if (lang === 'kn') return `${formatNumber(diffMins, lang)} ನಿಮಿಷದ ಹಿಂದೆ`;
    if (lang === 'hi') return `${formatNumber(diffMins, lang)} मिनट पहले`;
    return `${formatNumber(diffMins, lang)} min ago`;
  }

  const diffHours = Math.round(diffMs / MS_PER_HOUR);
  if (lang === 'kn') return `${formatNumber(diffHours, lang)} ಗಂಟೆಗಳ ಹಿಂದೆ`;
  if (lang === 'hi') return `${formatNumber(diffHours, lang)} घंटे पहले`;
  return diffHours === 1 ? '1 hr ago' : `${formatNumber(diffHours, lang)} hrs ago`;
}

