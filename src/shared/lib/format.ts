// 여러 기능에서 함께 쓰는 표시용 변환

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English',
  ja: 'Japanese',
  zh: 'Chinese',
  ko: 'Korean',
};

const COUNTRY_NAMES: Record<string, string> = {
  KR: 'Korea',
  JP: 'Japan',
  TW: 'Taiwan',
  HK: 'Hong Kong',
  SG: 'Singapore',
};

export function formatCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return String(count);
}

export function languageName(code: string): string {
  return LANGUAGE_NAMES[code] ?? code;
}

export function countryName(code: string): string {
  return COUNTRY_NAMES[code] ?? code;
}
