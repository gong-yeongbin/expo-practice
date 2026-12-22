import { INITIAL_PROFILE } from '@/features/profile/mock-data';
import {
  getCompletionItems,
  getCompletionPercent,
  isSameProfile,
  normalizeHandle,
} from '@/features/profile/utils';

test('체크리스트 비중의 합은 100', () => {
  const total = getCompletionItems(INITIAL_PROFILE).reduce((sum, item) => sum + item.weight, 0);
  expect(total).toBe(100);
});

test('빈 프로필은 0%, 모두 채우면 100%', () => {
  expect(getCompletionPercent(INITIAL_PROFILE)).toBe(0);
  expect(
    getCompletionPercent({
      nationality: 'KR',
      residentCountry: 'KR',
      languages: ['ko'],
      socials: { instagram: 'me', tiktok: '' },
      photos: ['file:///a.jpg'],
      highlights: ['https://example.com/v'],
      intro: 'Hi',
      collabExperiences: ['Skincare'],
    }),
  ).toBe(100);
});

test('Basic info 는 국적·거주국·언어를 모두 채워야 30% 를 얻는다', () => {
  const partial = { ...INITIAL_PROFILE, nationality: 'KR', residentCountry: 'KR' };
  expect(getCompletionPercent(partial)).toBe(0);
  expect(getCompletionPercent({ ...partial, languages: ['en'] })).toBe(30);
});

test('공백만 있는 값은 채운 것으로 보지 않는다', () => {
  expect(
    getCompletionPercent({
      ...INITIAL_PROFILE,
      intro: '   ',
      socials: { instagram: '  ', tiktok: '' },
    }),
  ).toBe(0);
});

test('isSameProfile 은 값으로 비교한다', () => {
  expect(isSameProfile(INITIAL_PROFILE, { ...INITIAL_PROFILE, languages: [] })).toBe(true);
  expect(isSameProfile(INITIAL_PROFILE, { ...INITIAL_PROFILE, intro: 'x' })).toBe(false);
});

test('normalizeHandle 은 앞의 @ 와 공백을 뗀다', () => {
  expect(normalizeHandle('  @@my.handle ')).toBe('my.handle');
  expect(normalizeHandle('plain')).toBe('plain');
});
