import type { CreatorProfile } from '@/features/profile/types';

export const MAX_PHOTOS = 6;
export const INTRO_MAX_LENGTH = 500;

type CompletionItem = {
  key: string;
  label: string;
  weight: number;
  done: boolean;
};

// PWA 의 포트폴리오 완성률 체크리스트와 같은 항목·비중 (합계 100)
export function getCompletionItems(profile: CreatorProfile): CompletionItem[] {
  return [
    {
      key: 'basic',
      label: 'Basic info filled',
      weight: 30,
      done:
        profile.nationality !== null &&
        profile.residentCountry !== null &&
        profile.languages.length > 0,
    },
    {
      key: 'social',
      label: 'Connect a social account',
      weight: 20,
      done: profile.socials.instagram.trim() !== '' || profile.socials.tiktok.trim() !== '',
    },
    { key: 'photos', label: 'Add your photos', weight: 20, done: profile.photos.length > 0 },
    { key: 'highlights', label: 'Add highlights', weight: 15, done: profile.highlights.length > 0 },
    { key: 'intro', label: 'Write your intro', weight: 10, done: profile.intro.trim() !== '' },
    {
      key: 'experience',
      label: 'Collab experience',
      weight: 5,
      done: profile.collabExperiences.length > 0,
    },
  ];
}

export function getCompletionPercent(profile: CreatorProfile): number {
  return getCompletionItems(profile).reduce((sum, item) => sum + (item.done ? item.weight : 0), 0);
}

export function isSameProfile(a: CreatorProfile, b: CreatorProfile): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

// "@name" 처럼 입력해도 저장할 때는 @ 를 뗀다.
export function normalizeHandle(handle: string): string {
  return handle.trim().replace(/^@+/, '');
}
