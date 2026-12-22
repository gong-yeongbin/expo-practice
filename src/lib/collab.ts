import type { Collab } from '@/types/collab';

const DAY_MS = 24 * 60 * 60 * 1000;

// 마감까지 이 일수 이하로 남으면 "N days left" 로 보여준다.
const DEADLINE_SOON_DAYS = 7;

// 게시된 지 이 일수 이내면 New 필터에 포함한다.
const NEW_WITHIN_DAYS = 14;

export const COLLAB_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'clinics', label: 'Clinics' },
  { key: 'beauty-service', label: 'Beauty Service' },
  { key: 'beauty-brands', label: 'Beauty Brands' },
  { key: 'food-beverages', label: 'Food & Beverages' },
  { key: 'travel-attractions', label: 'Travel & Attractions' },
  { key: 'apps-services', label: 'Apps & Services' },
  { key: 'others', label: 'Others' },
  { key: 'events', label: 'Events' },
  { key: 'past', label: 'Past' },
] as const;

export type CollabFilterKey = (typeof COLLAB_FILTERS)[number]['key'];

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

function isOpen(collab: Collab) {
  return collab.tracking_status === 'Application Open';
}

// 날짜 문자열(YYYY-MM-DD)의 그날 끝까지를 마감으로 본다.
function daysUntil(date: string, now: Date) {
  const end = new Date(`${date}T23:59:59`);
  return Math.ceil((end.getTime() - now.getTime()) / DAY_MS);
}

export function filterCollabs(collabs: Collab[], filter: CollabFilterKey, now: Date): Collab[] {
  if (filter === 'past') {
    return collabs.filter((collab) => !isOpen(collab));
  }

  const open = collabs.filter(isOpen);
  if (filter === 'all') {
    return open;
  }
  if (filter === 'new') {
    return open.filter(
      (collab) =>
        now.getTime() - new Date(collab.publishedAt).getTime() <= NEW_WITHIN_DAYS * DAY_MS,
    );
  }
  return open.filter((collab) => collab.collaboration_category.slug === filter);
}

export function getStatusLabel(collab: Collab, now: Date): string {
  if (!isOpen(collab)) {
    return 'Closed';
  }
  const days = daysUntil(collab.submission_deadline, now);
  if (days <= 0) {
    return 'Closed';
  }
  if (days <= DEADLINE_SOON_DAYS) {
    return `${days} days left`;
  }
  return 'Open';
}

// 카드에 붙는 태그: 언어, 국가(여러 개면 "첫 국가 +N"), 보상 유형
export function getCollabTags(collab: Collab): string[] {
  const { spoken_languages, location_countries } = collab.acceptance_criteria;
  const tags: string[] = [];

  if (spoken_languages.length > 0) {
    tags.push(LANGUAGE_NAMES[spoken_languages[0]] ?? spoken_languages[0]);
  }
  if (location_countries.length > 0) {
    const first = COUNTRY_NAMES[location_countries[0]] ?? location_countries[0];
    const rest = location_countries.length - 1;
    tags.push(rest > 0 ? `${first} +${rest}` : first);
  }
  tags.push(...collab.offered_rewards_type);

  return tags;
}

export function formatCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return String(count);
}
